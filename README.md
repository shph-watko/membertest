# MemberTest

เว็บแอปสมัครสมาชิกบน Cloudflare Workers และ D1 ที่เชื่อมต่อ IDCHOICE สำหรับการยืนยันอีเมลด้วย OpenID Connect และการขอข้อมูลผู้ใช้ผ่าน Partner Data API

## โครงสร้าง
- GitHub: `shph-watko/membertest`
- Cloudflare Worker: `membertest`
- Cloudflare D1: `membertest` (binding `DB`)
- IDCHOICE Base URL: `https://idchoice.mywebapp.website`
- URL: `https://membertest.hr-phonixcenter.workers.dev`
- Redirect URI: `https://membertest.hr-phonixcenter.workers.dev/auth/idchoice/callback`

## Flow
1. สมัครบัญชี MemberTest และยอมรับประกาศความเป็นส่วนตัว
2. กด **ยืนยันตัวตนผ่าน IDCHOICE**
3. Worker เริ่ม OIDC Authorization Code + PKCE S256; state, nonce และ verifier เก็บฝั่งเซิร์ฟเวอร์
4. ผู้ใช้เข้าสู่ระบบ IDCHOICE และยืนยัน/อนุญาตการเชื่อมต่อ
5. Worker แลก code ด้วย Basic auth, ตรวจ RS256/JWKS, issuer, audience, expiry, nonce, state และ UserInfo subject
6. ผูกบัญชีด้วยอีเมล IDCHOICE ที่ยืนยันแล้ว
7. ผู้ใช้กดส่งคำขอ Partner Data API แยกต่างหาก และอนุญาตใน IDCHOICE ก่อนอ่านข้อมูล

## Scopes ที่ต้องขออนุมัติ
- `idc:contact.email.read`
- `idc:contact.phone.read`
- `idc:contact.address.read`
- `idc:education.history.read`
- `idc:financial.income.read`

มี 12 ฟิลด์ที่ถูกขอ: contact.email, contact.phone, contact.current_address, contact.province, contact.district, contact.subdistrict, contact.postal_code, contact.country, education.previous_education, education.training_courses, financial.monthly_income, financial.additional_income.

ผู้ดูแล IDCHOICE ต้องอนุมัติ Scopes ทั้งหมด และผู้ใช้แต่ละรายต้องกดยินยอม จึงจะดึงข้อมูลได้

## ตั้งค่า IDCHOICE
1. สมัคร Partner และรออนุมัติ
2. ลงทะเบียนแอปเว็บไซต์ด้วย Redirect URI ข้างต้น และรออนุมัติ Redirect URI
3. ขออนุมัติ Scopes ทั้ง 5 รายการด้านบน
4. หลังอนุมัติแล้วสร้าง Client Secret ใน Portal และเก็บไว้เป็น Worker Secret
5. ให้ผู้ดูแล IDCHOICE initialize RS256 OpenID signing key ตามเอกสาร
6. ตั้ง Worker Secrets: `IDCHOICE_CLIENT_ID`, `IDCHOICE_CLIENT_SECRET`, `MEMBER_DATA_ENCRYPTION_KEY`

```sh
npx wrangler secret put IDCHOICE_CLIENT_ID
npx wrangler secret put IDCHOICE_CLIENT_SECRET
npx wrangler secret put MEMBER_DATA_ENCRYPTION_KEY
```

สร้าง encryption key แบบสุ่มอย่างน้อย 32 bytes และเก็บสำรอง ห้าม commit secrets ลง GitHub หรือ browser และห้ามเปลี่ยนคีย์โดยไม่ re-encrypt ข้อมูลเก่า

## Deploy
```sh
npm install
npx wrangler d1 migrations apply membertest --remote
npm run check
npm test
npx wrangler deploy
```

## Routes
- `GET /` — หน้าเว็บสมัครสมาชิก
- `GET /api/health` — health check
- `POST /api/auth/register` — สมัครบัญชี
- `POST /api/auth/login` — เข้าสู่ระบบ
- `POST /api/auth/logout` — ออกจากระบบ
- `GET /api/me` — ข้อมูลสมาชิก/คำขอล่าสุด
- `GET /auth/idchoice` — เริ่ม OIDC
- `GET /auth/idchoice/callback` — ตรวจ callback และผูกบัญชี
- `POST /api/idchoice/requests` — ส่งคำขอข้อมูล (ต้องยืนยัน IDCHOICE แล้ว)
- `GET /api/idchoice/requests/:id` — ตรวจ consent status และอ่านข้อมูลเมื่อ granted

## Security
- Client Secret ใช้ใน Worker เท่านั้น
- OIDC ใช้ state, nonce, PKCE S256, browser binding cookie, RS256/JWKS verification และ claims validation
- Partner Data API เรียกจาก Worker เท่านั้น
- ข้อมูลที่ได้รับเข้ารหัส AES-GCM ก่อนเก็บใน D1
- rejected/revoked/expired จะลบ ciphertext
- การเพิกถอนหยุดการเข้าถึงในอนาคต แต่ไม่สามารถเรียกคืนสำเนาข้อมูลเดิมได้

ประกาศความเป็นส่วนตัวในหน้าเว็บยังต้องกรอกชื่อผู้ควบคุมข้อมูล ช่องทางติดต่อ ระยะเวลาเก็บรักษา และช่องทางใช้สิทธิให้ครบก่อนรับข้อมูลจริง
