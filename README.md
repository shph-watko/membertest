# MemberTest

เว็บแอปสมัครสมาชิกบน Cloudflare Workers พร้อมการขอข้อมูลจาก IDCHOICE ผ่าน Partner API แบบ server-to-server

## สถานะ

- GitHub repository: `shph-watko/membertest`
- Worker เป้าหมาย: `membertest`
- D1: `membertest` — ผูกกับ Worker ด้วย Binding `DB` แล้ว
- Migration `0001_initial.sql`: รันสำเร็จ สร้างตาราง `mt_members`, `mt_identity_requests`, `mt_sessions` โดยไม่แก้ไขตารางเดิม
- Worker: อัปโหลดรุ่นใหม่แล้ว แต่ `workers.dev` ยังปิดอยู่เพื่อรอการตั้งค่า IDCHOICE และตรวจทาน Privacy Notice
- Entry point: `src/worker.js`
- Schema: `migrations/0001_initial.sql` (สร้างตาราง `mt_members`, `mt_sessions`, `mt_identity_requests`)

## ความสามารถในรุ่นแรก

1. สมัครบัญชีด้วยชื่อ อีเมล และรหัสผ่าน
2. เข้าสู่ระบบและสร้าง Session แบบ opaque token ใน HttpOnly, Secure, SameSite cookie
3. เก็บรหัสผ่านด้วย PBKDF2-HMAC-SHA-256 (310,000 iterations) และ salt แบบสุ่ม
4. ส่งคำขอ IDCHOICE ผ่าน Cloudflare Worker เท่านั้น
5. ตรวจสอบสถานะคำขอและดึงข้อมูลเมื่อ IDCHOICE เปลี่ยนเป็น `granted`
6. เข้ารหัสข้อมูลที่ได้ด้วย AES-GCM ก่อนเก็บใน D1
7. ลบ ciphertext ของคำขอเมื่อสถานะเป็น `revoked`, `rejected` หรือ `expired`

## ฟิลด์ที่ร้องขอ

| Scope | category_key | field_key |
|---|---|---|
| `idc:contact.email.read` | `contact` | `email` |
| `idc:contact.phone.read` | `contact` | `phone` |
| `idc:contact.address.read` | `contact` | `current_address` |
| `idc:contact.address.read` | `contact` | `province` |
| `idc:contact.address.read` | `contact` | `district` |
| `idc:contact.address.read` | `contact` | `subdistrict` |
| `idc:contact.address.read` | `contact` | `postal_code` |
| `idc:contact.address.read` | `contact` | `country` |
| `idc:education.history.read` | `education` | `previous_education` |
| `idc:education.history.read` | `education` | `training_courses` |
| `idc:financial.income.read` | `financial` | `monthly_income` |
| `idc:financial.income.read` | `financial` | `additional_income` |

รวม 12 ฟิลด์จาก 5 Scopes ตาม Field Catalog ที่ให้มา

## การตั้งค่า Cloudflare

### 1. D1

ใช้ D1 `membertest` ที่เตรียมไว้และผูกเข้ากับ Worker `membertest` ด้วย Binding name:

- Binding: `DB` → database `membertest`
- Database: `membertest`

จากนั้นรัน SQL ใน `migrations/0001_initial.sql` กับฐานข้อมูลนั้น

**อย่าผูกกับ `idchoice-db` หรือฐานข้อมูลของโปรเจกต์อื่น** ฐานข้อมูลดังกล่าวไม่ได้เป็นของ MemberTest

### 2. Worker Secrets

ตั้งค่า Secrets ต่อไปนี้ใน Worker `membertest`:

- `IDCHOICE_CLIENT_ID`: Client ID จาก Partner Developer Portal
- `IDCHOICE_CLIENT_SECRET`: Client Secret จาก Partner Developer Portal (ห้ามใส่ใน GitHub หรือ Browser)
- `MEMBER_DATA_ENCRYPTION_KEY`: คีย์ลับสำหรับเข้ารหัสข้อมูลที่ได้รับจาก IDCHOICE แนะนำให้สร้างค่า random ที่ยาวอย่างน้อย 32 bytes

ตัวอย่างสร้างคีย์บนเครื่องของผู้ดูแล:

```bash
openssl rand -base64 32
```

โค้ดจะ derive AES-GCM key ด้วย SHA-256 จากค่าของ Secret นี้ ห้ามเปลี่ยน Secret โดยไม่วางแผนย้าย/ถอดรหัสข้อมูลเดิม เพราะ ciphertext เดิมจะถอดรหัสไม่ได้

### 3. IDCHOICE Partner Portal

ก่อนใช้งานจริงต้อง:
1. ได้รับอนุมัติ Partner
2. ลงทะเบียนแอปและ Redirect URI ตามการตั้งค่าของ Partner Portal (แม้ flow API รุ่นนี้จะส่งคำขอด้วย user email)
3. ขออนุมัติทั้ง 5 Scopes ที่แสดงในตาราง
4. สร้าง Client Secret และใส่เป็น Worker Secret

IDCHOICE Base URL ที่อ้างอิงจากเอกสาร: `https://idchoice.mywebapp.website`

### 4. เปิด URL ของ Worker

`workers.dev` ของ Worker `membertest` ยังถูกปิดไว้จนกว่าจะตั้ง `IDCHOICE_CLIENT_ID`, `IDCHOICE_CLIENT_SECRET` และตรวจทาน Privacy Notice/ข้อกำหนดความปลอดภัยก่อนเปิดให้เข้าถึงสาธารณะ

## การทดสอบ

ใช้ Node.js 20 ขึ้นไป:

```bash
npm test
npm run check
```

## API ใน Worker

| Method | Path | รายละเอียด |
|---|---|---|
| GET | `/` | หน้าเว็บสมัครสมาชิก |
| GET | `/api/health` | Health check |
| POST | `/api/auth/register` | สมัครบัญชี MemberTest |
| POST | `/api/auth/login` | เข้าสู่ระบบ |
| POST | `/api/auth/logout` | ออกจากระบบ |
| GET | `/api/me` | ข้อมูลบัญชีและคำขอล่าสุด |
| POST | `/api/idchoice/requests` | สร้างคำขอ IDCHOICE |
| GET | `/api/idchoice/requests/:id` | ตรวจสถานะและรับข้อมูลเมื่ออนุญาต |

## ข้อควรทำก่อนเปิดใช้งานจริง

- ประกาศความเป็นส่วนตัวในหน้าเว็บเป็นฉบับเตรียมใช้งาน ต้องกรอกชื่อผู้ควบคุมข้อมูล ช่องทางติดต่อ ระยะเวลาเก็บรักษา และช่องทางใช้สิทธิให้ครบ
- กำหนดขั้นตอนยืนยันอีเมลก่อนเปิดรับสมัครจริง เพื่อป้องกันการผูกบัญชี MemberTest กับอีเมล IDCHOICE ของบุคคลอื่น
- กำหนดระยะเวลาเก็บรักษาและงานลบข้อมูลตามนโยบายของผู้ควบคุมข้อมูล
- เพิ่มกลไกเปลี่ยน/รีเซ็ตรหัสผ่าน และการจัดการบัญชี
- ตรวจสอบสิทธิ Scope ทั้งหมดใน Partner Portal และทดสอบกับบัญชี IDCHOICE ทดสอบก่อนเปิดใช้จริง
- เพิ่ม rate limiting / bot protection และทดสอบสถานะ revoked จาก IDCHOICE
- ตรวจสอบนโยบายความปลอดภัยและการคุ้มครองข้อมูลส่วนบุคคลที่เกี่ยวข้องก่อน production

รุ่นนี้เป็น MVP สำหรับการทดสอบ flow และยังไม่ควรเปิดรับข้อมูลจริงจนกว่าจะทำรายการข้างต้นครบ
