const PAGE = "<!doctype html>\n<html lang=\"th\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"theme-color\" content=\"#10243a\">\n<title>MemberTest | สมัครสมาชิก</title>\n<style>\n:root{font-family:ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",sans-serif;color:#182536;background:#f3f6fa;font-synthesis:none}\n*{box-sizing:border-box}body{margin:0}button,input{font:inherit}button{cursor:pointer}\n.top{background:#10243a;color:#fff;padding:20px max(22px,calc((100% - 980px)/2));display:flex;justify-content:space-between;align-items:center}\n.brand{font-weight:800;letter-spacing:.02em}.tag{font-size:12px;color:#bfd0e3}\nmain{width:min(980px,calc(100% - 32px));margin:38px auto 70px}\n.hero{margin-bottom:26px}.eyebrow{color:#47749c;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}\nh1{font-size:clamp(28px,5vw,40px);line-height:1.15;margin:8px 0 10px;color:#10243a}\n.lead{color:#526174;line-height:1.75;max-width:720px;margin:0}\n.card{background:#fff;border:1px solid #e0e7ef;border-radius:18px;padding:clamp(20px,4vw,32px);box-shadow:0 14px 40px #10243a0a}\n.tabs{display:flex;gap:8px;border-bottom:1px solid #e5ebf2;margin:-2px 0 22px;padding-bottom:14px}\n.tab{border:1px solid #d7e0e9;background:#fff;color:#42546a;border-radius:10px;padding:9px 16px;font-weight:700}\n.tab.active{background:#10243a;color:#fff;border-color:#10243a}\n.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}\n.field{display:flex;flex-direction:column;gap:7px}.field.full{grid-column:1/-1}\nlabel{font-size:13px;font-weight:700;color:#33485e}\ninput[type=email],input[type=text],input[type=password]{width:100%;border:1px solid #cfd9e4;border-radius:10px;padding:12px 13px;background:#fff;color:#172b40;outline:none}\ninput:focus{border-color:#3978ad;box-shadow:0 0 0 3px #3978ad1a}\n.check{display:flex;gap:10px;align-items:flex-start;color:#59697a;font-size:13px;line-height:1.55}.check input{margin-top:3px}\n.primary,.secondary,.danger{border:0;border-radius:10px;padding:12px 17px;font-weight:800}\n.primary{background:#1769a6;color:#fff}.primary:hover{background:#0e588f}.secondary{background:#eaf1f7;color:#244663}.danger{background:#fff0ef;color:#9e3933}\nbutton:disabled{opacity:.55;cursor:not-allowed}\n.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}\n.notice{border-radius:12px;padding:13px 15px;font-size:13px;line-height:1.6;margin:16px 0;background:#eef5fb;color:#36516a}\n.notice.warn{background:#fff7e7;color:#75531b}\n.error{color:#a33d36;background:#fff0ef;border-radius:10px;padding:11px 13px;font-size:13px;margin-top:14px;display:none}\n.workspace{display:none}.memberbar{display:flex;justify-content:space-between;gap:12px;align-items:center;padding-bottom:18px;border-bottom:1px solid #e8edf2}\n.member-name{font-size:18px;font-weight:800;color:#122b42}.member-email{color:#63758a;font-size:13px;margin-top:3px}\n.section{margin-top:22px}.section h2{font-size:18px;margin:0 0 9px;color:#16334c}.muted{color:#64758a;font-size:13px;line-height:1.65}\n.pills{display:flex;gap:7px;flex-wrap:wrap;margin-top:14px}.pill{background:#f0f4f8;border:1px solid #dfe7ef;color:#405870;border-radius:99px;padding:7px 10px;font-size:12px}\n.status{padding:14px;border-radius:12px;background:#f4f7fa;margin-top:14px}.status strong{display:block;color:#183b59;margin-bottom:4px}\n.data{margin-top:15px;border:1px solid #e4eaf0;border-radius:12px;overflow:hidden}.data-row{display:grid;grid-template-columns:minmax(150px, .8fr) 1.2fr;gap:14px;padding:11px 14px;border-bottom:1px solid #edf1f5;font-size:13px}.data-row:last-child{border-bottom:0}.data-label{font-weight:700;color:#52677b}.data-value{color:#1e3449;overflow-wrap:anywhere}\n.footer{margin:18px auto 0;text-align:center;color:#7a8796;font-size:11px;line-height:1.6;max-width:760px}\n@media(max-width:620px){.grid{grid-template-columns:1fr}.field.full{grid-column:auto}.memberbar{align-items:flex-start;flex-direction:column}.data-row{grid-template-columns:1fr;gap:4px}.top{padding:17px 18px}main{margin-top:25px}}\n</style>\n</head>\n<body>\n<header class=\"top\"><div class=\"brand\">MEMBERTEST</div><div class=\"tag\">MEMBERSHIP PORTAL</div></header>\n<main>\n<section class=\"hero\">\n<div class=\"eyebrow\">สมัครสมาชิกอย่างปลอดภัย</div>\n<h1>เริ่มต้นสมาชิกของคุณ</h1>\n<p class=\"lead\">สมัครบัญชี MemberTest แล้วเชื่อมต่อ IDCHOICE เพื่อส่งคำขอข้อมูลตามขอบเขตที่กำหนด คุณจะเป็นผู้ตรวจสอบและกดยินยอมใน IDCHOICE ก่อนที่ระบบจะรับข้อมูลทุกครั้ง</p>\n</section>\n<section class=\"card\" id=\"authCard\">\n<div class=\"tabs\">\n<button class=\"tab active\" id=\"registerTab\" type=\"button\">สมัครสมาชิก</button>\n<button class=\"tab\" id=\"loginTab\" type=\"button\">เข้าสู่ระบบ</button>\n</div>\n<form id=\"registerForm\">\n<div class=\"grid\">\n<div class=\"field full\"><label for=\"regName\">ชื่อที่ใช้แสดง</label><input id=\"regName\" name=\"name\" type=\"text\" autocomplete=\"name\" maxlength=\"100\" required placeholder=\"ชื่อ-นามสกุล\"></div>\n<div class=\"field full\"><label for=\"regEmail\">อีเมลบัญชี IDCHOICE</label><input id=\"regEmail\" name=\"email\" type=\"email\" autocomplete=\"email\" maxlength=\"254\" required placeholder=\"name@example.com\"></div>\n<div class=\"field\"><label for=\"regPassword\">รหัสผ่าน (อย่างน้อย 12 ตัวอักษร)</label><input id=\"regPassword\" name=\"password\" type=\"password\" autocomplete=\"new-password\" minlength=\"12\" required></div>\n<div class=\"field\"><label for=\"regConfirm\">ยืนยันรหัสผ่าน</label><input id=\"regConfirm\" name=\"confirmPassword\" type=\"password\" autocomplete=\"new-password\" minlength=\"12\" required></div>\n<div class=\"field full\"><label class=\"check\"><input id=\"privacyConsent\" type=\"checkbox\" required><span>ฉันยินยอมให้ MemberTest ใช้ข้อมูลบัญชีและข้อมูลที่ได้รับจาก IDCHOICE เพื่อดำเนินการสมัครสมาชิกตามวัตถุประสงค์ที่ระบุไว้ และได้อ่าน <a href=\"#privacy\">ประกาศความเป็นส่วนตัว</a></span></label></div>\n</div>\n<div class=\"notice\">กรุณาใช้อีเมลเดียวกับบัญชี IDCHOICE ของคุณ การส่งคำขอข้อมูลและการอนุญาตให้เข้าถึงข้อมูลเป็นคนละขั้นตอนกัน</div>\n<button class=\"primary\" id=\"registerButton\" type=\"submit\">สร้างบัญชีสมาชิก</button>\n</form>\n<form id=\"loginForm\" hidden>\n<div class=\"grid\">\n<div class=\"field full\"><label for=\"loginEmail\">อีเมล</label><input id=\"loginEmail\" type=\"email\" autocomplete=\"username\" required></div>\n<div class=\"field full\"><label for=\"loginPassword\">รหัสผ่าน</label><input id=\"loginPassword\" type=\"password\" autocomplete=\"current-password\" required></div>\n</div>\n<button class=\"primary\" type=\"submit\" style=\"margin-top:18px\">เข้าสู่ระบบ</button>\n</form>\n<a class=\"secondary\" id=\"idchoiceLoginButton\" href=\"/auth/idchoice\" style=\"display:inline-block;text-decoration:none;margin-top:16px\">เข้าสู่ระบบ / ยืนยันตัวตนด้วย IDCHOICE</a>\n<div class=\"error\" id=\"authError\" role=\"alert\"></div>\n</section>\n<section class=\"card workspace\" id=\"workspace\">\n<div class=\"memberbar\">\n<div><div class=\"member-name\" id=\"memberName\"></div><div class=\"member-email\" id=\"memberEmail\"></div></div>\n<button class=\"secondary\" id=\"logoutButton\" type=\"button\">ออกจากระบบ</button>\n</div>\n<div class=\"section\">\n<h2>เชื่อมต่อข้อมูลจาก IDCHOICE</h2>\n<p class=\"muted\">เมื่อเริ่มคำขอ IDCHOICE จะแจ้งเตือนบัญชีของคุณ คุณอาจต้องกรอกข้อมูลใน IDCHOICE ให้ครบก่อน แล้วกลับมากดตรวจสอบสถานะ เมื่อคุณอนุญาตแล้ว MemberTest จึงจะอ่านข้อมูลที่ร้องขอได้</p>\n<div class=\"pills\">\n<span class=\"pill\">อีเมล</span><span class=\"pill\">เบอร์โทรศัพท์</span><span class=\"pill\">ที่อยู่ 6 รายการ</span><span class=\"pill\">ประวัติการศึกษา 2 รายการ</span><span class=\"pill\">รายได้ 2 รายการ</span>\n</div>\n<div class=\"notice warn\">ข้อมูลรายได้เป็นข้อมูลส่วนบุคคลที่มีความละเอียดอ่อน โปรดตรวจสอบชื่อแอป วัตถุประสงค์ และรายการข้อมูลบนหน้า IDCHOICE ก่อนกดยินยอม</div>\n<div class=\"actions\">\n<a class=\"secondary\" id=\"verifyIdchoiceButton\" href=\"/auth/idchoice\" style=\"text-decoration:none\">ยืนยันตัวตนผ่าน IDCHOICE</a>\n<button class=\"primary\" id=\"requestButton\" type=\"button\">ส่งคำขอข้อมูล IDCHOICE</button>\n<button class=\"secondary\" id=\"refreshButton\" type=\"button\" hidden>ตรวจสอบสถานะอีกครั้ง</button>\n</div>\n<div class=\"error\" id=\"workspaceError\" role=\"alert\"></div>\n<div class=\"status\" id=\"requestStatus\" hidden><strong id=\"statusTitle\"></strong><span class=\"muted\" id=\"statusDetail\"></span></div>\n<div class=\"data\" id=\"dataPanel\" hidden></div>\n</div>\n</section>\n<p class=\"footer\">MemberTest จะร้องขอเฉพาะฟิลด์ที่กำหนด และเก็บข้อมูลที่ได้รับในรูปแบบเข้ารหัส การอนุญาตใน IDCHOICE สามารถปฏิเสธหรือเพิกถอนได้ การเพิกถอนจะหยุดการดึงข้อมูลในอนาคต แต่ไม่สามารถเรียกคืนสำเนาที่พาร์ทเนอร์ได้รับไปก่อนหน้านี้</p>\n</main><details id=\"privacy\" style=\"background:#fff;border:1px solid #dfe7ef;border-radius:14px;padding:18px;margin-top:18px;color:#526174;font-size:13px;line-height:1.7\"><summary style=\"font-weight:800;cursor:pointer;color:#183b59\">ประกาศความเป็นส่วนตัว (ฉบับเตรียมใช้งาน)</summary><p><strong>ผู้ควบคุมข้อมูล:</strong> [ระบุชื่อบุคคลหรือนิติบุคคลผู้ให้บริการ MemberTest] • <strong>ติดต่อ:</strong> [ระบุอีเมล/ช่องทางติดต่อ]</p><p><strong>วัตถุประสงค์:</strong> สร้างบัญชีสมาชิก ดำเนินการสมัครสมาชิก ตรวจสอบข้อมูลติดต่อ ประวัติการศึกษา และข้อมูลรายได้เท่าที่ผู้สมัครอนุญาตใน IDCHOICE</p><p><strong>ข้อมูลที่ใช้:</strong> อีเมล เบอร์โทรศัพท์ ที่อยู่ปัจจุบัน จังหวัด อำเภอ ตำบล รหัสไปรษณีย์ ประเทศ ประวัติการศึกษาก่อนหน้า หลักสูตรที่เคยอบรม รายได้ต่อเดือน และรายได้เสริม รวมถึงชื่อ อีเมล และรหัสผ่านที่จัดเก็บเป็นค่าแฮชเพื่อดูแลบัญชี MemberTest</p><p><strong>การเปิดเผยและการจัดเก็บ:</strong> คำขอถูกส่งไปยัง IDCHOICE เพื่อให้เจ้าของบัญชีพิจารณายินยอม ข้อมูลที่ได้รับจะถูกเข้ารหัสก่อนจัดเก็บใน Cloudflare D1 ของ MemberTest และใช้โดยผู้ดูแลระบบตามวัตถุประสงค์ที่แจ้ง</p><p><strong>การปฏิเสธหรือเพิกถอน:</strong> คุณปฏิเสธหรือเพิกถอนความยินยอมได้จาก IDCHOICE เมื่อระบบตรวจพบสถานะเพิกถอน จะลบข้อมูลที่เข้ารหัสของคำขอนั้นออกจากฐานข้อมูลของ MemberTest การเพิกถอนไม่อาจเรียกคืนสำเนาที่พาร์ทเนอร์นำไปใช้ก่อนหน้าได้</p><p><strong>ระยะเวลาเก็บรักษาและสิทธิของเจ้าของข้อมูล:</strong> ผู้ให้บริการต้องกำหนดระยะเวลาเก็บรักษา ช่องทางใช้สิทธิ ขอเข้าถึง แก้ไข ลบ หรือร้องเรียน พร้อมข้อมูลติดต่อให้ครบถ้วนก่อนเปิดใช้งานจริง</p><p style=\"background:#fff7e7;padding:10px;border-radius:8px;color:#75531b\"><strong>ข้อควรทราบ:</strong> ประกาศนี้ยังเป็นฉบับเตรียมใช้งาน ต้องแทนที่ข้อความในวงเล็บและกำหนดระยะเวลาเก็บรักษา/ช่องทางใช้สิทธิให้ครบก่อนเปิดรับสมาชิกจริง</p></details>\n<script>\nconst $ = (id) => document.getElementById(id);\nlet currentRequestId = null;\nfunction showError(target, message) { target.textContent = message || \"ไม่สามารถทำรายการได้\"; target.style.display = \"block\"; }\nfunction clearError(target) { target.textContent = \"\"; target.style.display = \"none\"; }\nasync function callApi(path, body) {\n  const response = await fetch(path, {method: body ? \"POST\" : \"GET\", credentials: \"same-origin\", headers: body ? {\"Content-Type\":\"application/json\"} : {}, body: body ? JSON.stringify(body) : undefined});\n  const payload = await response.json().catch(() => ({}));\n  if (!response.ok) throw new Error(payload.message || \"ไม่สามารถทำรายการได้\");\n  return payload;\n}\nfunction setTab(tab) {\n  const registering = tab === \"register\";\n  $(\"registerTab\").classList.toggle(\"active\", registering);\n  $(\"loginTab\").classList.toggle(\"active\", !registering);\n  $(\"registerForm\").hidden = !registering;\n  $(\"loginForm\").hidden = registering;\n  clearError($(\"authError\"));\n}\n$(\"registerTab\").addEventListener(\"click\", () => setTab(\"register\"));\n$(\"loginTab\").addEventListener(\"click\", () => setTab(\"login\"));\n$(\"registerForm\").addEventListener(\"submit\", async (event) => {\n  event.preventDefault(); clearError($(\"authError\"));\n  const password = $(\"regPassword\").value;\n  if (password !== $(\"regConfirm\").value) return showError($(\"authError\"), \"รหัสผ่านทั้งสองช่องไม่ตรงกัน\");\n  $(\"registerButton\").disabled = true;\n  try {\n    await callApi(\"/api/auth/register\", {name:$(\"regName\").value, email:$(\"regEmail\").value, password, acceptedPrivacy:$(\"privacyConsent\").checked});\n    await loadMember();\n  } catch (error) { showError($(\"authError\"), error.message); }\n  finally { $(\"registerButton\").disabled = false; }\n});\n$(\"loginForm\").addEventListener(\"submit\", async (event) => {\n  event.preventDefault(); clearError($(\"authError\"));\n  try {\n    await callApi(\"/api/auth/login\", {email:$(\"loginEmail\").value, password:$(\"loginPassword\").value});\n    await loadMember();\n  } catch (error) { showError($(\"authError\"), error.message); }\n});\n$(\"logoutButton\").addEventListener(\"click\", async () => {\n  try { await callApi(\"/api/auth/logout\", {}); }\n  finally { $(\"workspace\").style.display = \"none\"; $(\"authCard\").style.display = \"block\"; currentRequestId = null; }\n});\n$(\"requestButton\").addEventListener(\"click\", async () => {\n  clearError($(\"workspaceError\")); $(\"requestButton\").disabled = true;\n  try {\n    const result = await callApi(\"/api/idchoice/requests\", {});\n    currentRequestId = result.request.id;\n    await refreshRequest();\n  } catch (error) { showError($(\"workspaceError\"), error.message); }\n  finally { $(\"requestButton\").disabled = false; }\n});\n$(\"refreshButton\").addEventListener(\"click\", refreshRequest);\nasync function refreshRequest() {\n  if (!currentRequestId) return;\n  clearError($(\"workspaceError\")); $(\"refreshButton\").disabled = true;\n  try {\n    const result = await callApi(\"/api/idchoice/requests/\" + encodeURIComponent(currentRequestId));\n    renderRequest(result.request);\n  } catch (error) { showError($(\"workspaceError\"), error.message); }\n  finally { $(\"refreshButton\").disabled = false; }\n}\nfunction renderRequest(request) {\n  currentRequestId = request.id;\n  $(\"requestStatus\").hidden = false;\n  $(\"statusTitle\").textContent = request.statusLabel;\n  $(\"statusDetail\").textContent = request.statusDetail || \"\";\n  $(\"refreshButton\").hidden = [\"granted\",\"rejected\",\"revoked\",\"expired\"].includes(request.status);\n  $(\"requestButton\").hidden = ![\"rejected\",\"revoked\",\"expired\"].includes(request.status);\n  const data = $(\"dataPanel\"); data.replaceChildren(); data.hidden = !request.fields || !request.fields.length;\n  (request.fields || []).forEach((field) => {\n    const row = document.createElement(\"div\"); row.className = \"data-row\";\n    const label = document.createElement(\"div\"); label.className = \"data-label\"; label.textContent = field.label || field.field_key;\n    const value = document.createElement(\"div\"); value.className = \"data-value\";\n    value.textContent = typeof field.value === \"object\" ? JSON.stringify(field.value) : String(field.value ?? \"-\");\n    row.append(label, value); data.append(row);\n  });\n}\nasync function loadMember() {\n  const me = await callApi(\"/api/me\");\n  $(\"authCard\").style.display = \"none\"; $(\"workspace\").style.display = \"block\";\n  $(\"memberName\").textContent = me.member.display_name;\n  $(\"memberEmail\").textContent = me.member.email;\n  $(\"verifyIdchoiceButton\").hidden = Number(me.member.email_verified) === 1;\n  currentRequestId = me.latestRequest ? me.latestRequest.id : null;\n  if (me.latestRequest) await refreshRequest();\n  else {\n    $(\"requestStatus\").hidden = true; $(\"dataPanel\").hidden = true;\n    $(\"requestButton\").hidden = false; $(\"refreshButton\").hidden = true;\n  }\n}\n(async () => {\n  try { await loadMember(); }\n  catch (_) { $(\"authCard\").style.display = \"block\"; $(\"workspace\").style.display = \"none\"; }\n})();\n</script>\n</body>\n</html>";
const IDCHOICE_BASE = "https://idchoice.mywebapp.website";
const PURPOSE = "ใช้ประกอบการสมัครสมาชิก MemberTest และตรวจสอบข้อมูลติดต่อ ประวัติการศึกษา และรายได้เฉพาะรายการที่ผู้สมัครอนุญาต";
export const IDCHOICE_FIELDS = [
  {category_key:"contact",field_key:"email"},
  {category_key:"contact",field_key:"phone"},
  {category_key:"contact",field_key:"current_address"},
  {category_key:"contact",field_key:"province"},
  {category_key:"contact",field_key:"district"},
  {category_key:"contact",field_key:"subdistrict"},
  {category_key:"contact",field_key:"postal_code"},
  {category_key:"contact",field_key:"country"},
  {category_key:"education",field_key:"previous_education"},
  {category_key:"education",field_key:"training_courses"},
  {category_key:"financial",field_key:"monthly_income"},
  {category_key:"financial",field_key:"additional_income"}
];
const encoder = new TextEncoder();
let tokenCache = null;

function json(status, payload, extraHeaders) {
  return new Response(JSON.stringify(payload), {status, headers:Object.assign({
    "Content-Type":"application/json; charset=utf-8",
    "Cache-Control":"no-store",
    "X-Content-Type-Options":"nosniff",
    "Referrer-Policy":"no-referrer"
  }, extraHeaders || {})});
}
function securityHeaders() {
  return {
    "Content-Type":"text/html; charset=utf-8",
    "Cache-Control":"no-store",
    "X-Content-Type-Options":"nosniff",
    "Referrer-Policy":"no-referrer",
    "X-Frame-Options":"DENY",
    "Permissions-Policy":"camera=(), microphone=(), geolocation=()",
    "Content-Security-Policy":"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
    "Strict-Transport-Security":"max-age=31536000; includeSubDomains"
  };
}
function cookieHeader(token, maxAge, request) {
  const secure = !request || new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return "mt_session=" + token + "; HttpOnly" + secure + "; SameSite=Lax; Path=/; Max-Age=" + maxAge;
}
function readCookie(request, name) {
  const raw = request.headers.get("Cookie") || "";
  const pair = raw.split(";").map(x => x.trim()).find(x => x.startsWith(name + "="));
  return pair ? pair.slice(name.length + 1) : "";
}
function base64url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function fromBase64url(value) {
  const padded = value.replace(/-/g,"+").replace(/_/g,"/") + "===".slice((value.length + 3) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, c => c.charCodeAt(0));
}
async function sha256(value) {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return new Uint8Array(digest);
}
async function hashPassword(password, salt) {
  const material = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({name:"PBKDF2", salt, iterations:310000, hash:"SHA-256"}, material, 256);
  return new Uint8Array(bits);
}
function equalBytes(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i=0;i<a.length;i++) diff |= a[i] ^ b[i];
  return diff === 0;
}
async function readJson(request) {
  const size = Number(request.headers.get("Content-Length") || "0");
  if (size > 16384) throw new Error("ข้อมูลที่ส่งมีขนาดใหญ่เกินไป");
  return await request.json();
}
function sameOrigin(request) {
  const origin = request.headers.get("Origin");
  return !origin || new URL(origin).origin === new URL(request.url).origin;
}
function requireDb(env) {
  if (!env.DB) throw new Error("ยังไม่ได้ผูกฐานข้อมูล D1 เข้ากับ Worker");
  return env.DB;
}
async function createSession(db, memberId) {
  const random = crypto.getRandomValues(new Uint8Array(32));
  const token = base64url(random);
  const tokenHash = base64url(await sha256(token));
  const now = new Date();
  const expires = new Date(now.getTime() + 30*24*60*60*1000).toISOString();
  await db.prepare("INSERT INTO mt_sessions (token_hash,member_id,created_at,expires_at) VALUES (?,?,?,?)")
    .bind(tokenHash, memberId, now.toISOString(), expires).run();
  return token;
}
async function currentMember(request, env) {
  const token = readCookie(request, "mt_session");
  if (!token) return null;
  const tokenHash = base64url(await sha256(token));
  const row = await requireDb(env).prepare(
    "SELECT m.id,m.email,m.display_name,m.membership_status,m.idchoice_sub,m.email_verified FROM mt_sessions s JOIN mt_members m ON m.id=s.member_id WHERE s.token_hash=? AND s.expires_at>?"
  ).bind(tokenHash, new Date().toISOString()).first();
  return row ? {member:row,tokenHash} : null;
}
async function requireMember(request, env) {
  const session = await currentMember(request, env);
  if (!session) return null;
  return session;
}
async function parsePartnerResponse(response) {
  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload || payload.ok === false) {
    const message = payload && typeof payload.message === "string" ? payload.message : "IDCHOICE ไม่สามารถดำเนินการได้";
    const error = new Error(message);
    error.status = response.status || 502;
    throw error;
  }
  return payload;
}
async function partnerToken(env) {
  if (!env.IDCHOICE_CLIENT_ID || !env.IDCHOICE_CLIENT_SECRET) {
    const error = new Error("ยังไม่ได้ตั้งค่า IDCHOICE_CLIENT_ID และ IDCHOICE_CLIENT_SECRET ใน Worker Secrets");
    error.status = 503; throw error;
  }
  if (tokenCache && tokenCache.expiresAt > Date.now() + 60000) return tokenCache.value;
  const response = await fetch(IDCHOICE_BASE + "/api/oauth/token", {
    method:"POST",
    headers:{"Content-Type":"application/json","Accept":"application/json"},
    body:JSON.stringify({grant_type:"client_credentials",client_id:env.IDCHOICE_CLIENT_ID,client_secret:env.IDCHOICE_CLIENT_SECRET})
  });
  const payload = await parsePartnerResponse(response);
  if (!payload.access_token || !payload.expires_in) {
    const error = new Error("รูปแบบ Access Token จาก IDCHOICE ไม่ถูกต้อง"); error.status = 502; throw error;
  }
  tokenCache = {value:payload.access_token,expiresAt:Date.now()+Number(payload.expires_in)*1000};
  return tokenCache.value;
}
async function partnerFetch(env, path, options) {
  const token = await partnerToken(env);
  const response = await fetch(IDCHOICE_BASE + path, Object.assign({}, options || {}, {
    headers:Object.assign({"Authorization":"Bearer "+token,"Accept":"application/json"}, options && options.headers || {})
  }));
  return await parsePartnerResponse(response);
}
async function encryptionKey(secret) {
  if (!secret) {
    const error = new Error("ยังไม่ได้ตั้งค่า MEMBER_DATA_ENCRYPTION_KEY ใน Worker Secrets");
    error.status = 503; throw error;
  }
  const raw = await sha256(secret);
  return await crypto.subtle.importKey("raw", raw, {name:"AES-GCM"}, false, ["encrypt","decrypt"]);
}
async function encryptJson(value, secret) {
  const key = await encryptionKey(secret);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plain = encoder.encode(JSON.stringify(value));
  const cipher = await crypto.subtle.encrypt({name:"AES-GCM",iv},key,plain);
  return base64url(iv) + "." + base64url(new Uint8Array(cipher));
}
async function decryptJson(value, secret) {
  const key = await encryptionKey(secret);
  const parts = value.split(".");
  if (parts.length !== 2) throw new Error("ข้อมูลที่จัดเก็บมีรูปแบบไม่ถูกต้อง");
  const plain = await crypto.subtle.decrypt({name:"AES-GCM",iv:fromBase64url(parts[0])},key,fromBase64url(parts[1]));
  return JSON.parse(new TextDecoder().decode(plain));
}
function statusCopy(status) {
  const map = {
    waiting_for_profile:["รอกรอกข้อมูลใน IDCHOICE","กรุณาเข้าสู่ระบบ IDCHOICE กรอกข้อมูลที่ยังไม่ครบ แล้วกลับมาตรวจสอบสถานะ"],
    awaiting_consent:["รอการยินยอมจากคุณ","เปิด IDCHOICE ตรวจสอบชื่อแอป วัตถุประสงค์ และข้อมูลที่ร้องขอ จากนั้นกดยินยอมหรือปฏิเสธ"],
    granted:["อนุญาตแล้ว","ได้รับข้อมูลตามรายการที่คุณอนุญาตเรียบร้อยแล้ว"],
    rejected:["คุณปฏิเสธคำขอ","ไม่มีการอ่านหรือบันทึกข้อมูลจากคำขอนี้"],
    revoked:["คุณเพิกถอนสิทธิ์แล้ว","ระบบหยุดการดึงข้อมูล และลบข้อมูลที่จัดเก็บจากคำขอนี้ออกจากฐานข้อมูล"],
    expired:["คำขอหมดอายุ","คำขอ IDCHOICE มีอายุ 24 ชั่วโมง คุณสามารถส่งคำขอใหม่ได้"]
  };
  return map[status] || ["กำลังตรวจสอบสถานะ","กรุณาลองตรวจสอบอีกครั้ง"];
}
async function handleRegister(request, env) {
  if (!sameOrigin(request)) return json(403,{message:"คำขอไม่ถูกต้อง"});
  const body = await readJson(request);
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  if (name.length < 2 || name.length > 100) return json(400,{message:"กรุณาระบุชื่อ 2–100 ตัวอักษร"});
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return json(400,{message:"รูปแบบอีเมลไม่ถูกต้อง"});
  if (password.length < 12 || password.length > 128) return json(400,{message:"รหัสผ่านต้องมีความยาว 12–128 ตัวอักษร"});
  if (body.acceptedPrivacy !== true) return json(400,{message:"กรุณายอมรับประกาศความเป็นส่วนตัว"});
  const db = requireDb(env);
  const exists = await db.prepare("SELECT id FROM mt_members WHERE email=?").bind(email).first();
  if (exists) return json(409,{message:"อีเมลนี้มีบัญชีแล้ว กรุณาเข้าสู่ระบบ"});
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const passwordHash = await hashPassword(password, salt);
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  await db.prepare("INSERT INTO mt_members (id,email,display_name,password_salt,password_hash,membership_status,accepted_privacy_at,privacy_version,created_at,updated_at) VALUES (?,?,?,?,?,'registered',?,?,?,?)")
    .bind(id,email,name,base64url(salt),base64url(passwordHash),now,'2026-12-29',now,now).run();
  await db.prepare("DELETE FROM mt_sessions WHERE expires_at<=?").bind(now).run();
  const token = await createSession(db,id);
  return json(201,{ok:true,member:{id,email,display_name:name}},{ "Set-Cookie":cookieHeader(token,30*24*60*60,request) });
}
async function handleLogin(request, env) {
  if (!sameOrigin(request)) return json(403,{message:"คำขอไม่ถูกต้อง"});
  const body = await readJson(request);
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const db = requireDb(env);
  const member = await db.prepare("SELECT id,email,display_name,password_salt,password_hash FROM mt_members WHERE email=?").bind(email).first();
  if (!member || !password || password.length > 128) return json(401,{message:"อีเมลหรือรหัสผ่านไม่ถูกต้อง"});
  const computed = await hashPassword(password,fromBase64url(member.password_salt));
  if (!equalBytes(computed,fromBase64url(member.password_hash))) return json(401,{message:"อีเมลหรือรหัสผ่านไม่ถูกต้อง"});
  const token = await createSession(db,member.id);
  return json(200,{ok:true,member:{id:member.id,email:member.email,display_name:member.display_name}},{ "Set-Cookie":cookieHeader(token,30*24*60*60,request) });
}
async function handleMe(request, env) {
  const session = await requireMember(request,env);
  if (!session) return json(401,{message:"กรุณาเข้าสู่ระบบ"});
  const db = requireDb(env);
  const latest = await db.prepare("SELECT id,status,missing_fields_count,requested_at,expires_at FROM mt_identity_requests WHERE member_id=? ORDER BY requested_at DESC LIMIT 1")
    .bind(session.member.id).first();
  return json(200,{member:session.member,latestRequest:latest || null});
}
async function handleLogout(request, env) {
  if (!sameOrigin(request)) return json(403,{message:"คำขอไม่ถูกต้อง"});
  const session = await currentMember(request,env);
  if (session) await requireDb(env).prepare("DELETE FROM mt_sessions WHERE token_hash=?").bind(session.tokenHash).run();
  return json(200,{ok:true},{ "Set-Cookie":cookieHeader("",0,request) });
}
async function handleCreateIdentityRequest(request, env) {
  if (!sameOrigin(request)) return json(403,{message:"คำขอไม่ถูกต้อง"});
  const session = await requireMember(request,env);
  if (!session) return json(401,{message:"กรุณาเข้าสู่ระบบ"});
  if (!session.member.idchoice_sub || Number(session.member.email_verified) !== 1) {
    return json(403,{message:"กรุณายืนยันตัวตนด้วยบัญชี IDCHOICE และอีเมลที่ยืนยันแล้วก่อนส่งคำขอข้อมูล"});
  }
  const db = requireDb(env);
  const active = await db.prepare("SELECT id,status FROM mt_identity_requests WHERE member_id=? ORDER BY requested_at DESC LIMIT 1")
    .bind(session.member.id).first();
  if (active && !["rejected","revoked","expired"].includes(active.status)) {
    return json(409,{message:"มีคำขอ IDCHOICE ที่ยังดำเนินการอยู่หรือได้รับอนุญาตแล้ว"});
  }
  const payload = await partnerFetch(env,"/api/v1/data-requests",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({user_email:session.member.email,purpose:PURPOSE,fields:IDCHOICE_FIELDS})
  });
  if (!payload.request_id || !payload.status) return json(502,{message:"IDCHOICE ส่งข้อมูลคำขอกลับมาไม่ครบ"});
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const expires = new Date(Date.now()+24*60*60*1000).toISOString();
  await db.prepare("INSERT INTO mt_identity_requests (id,member_id,idchoice_request_id,status,missing_fields_count,purpose,requested_at,expires_at,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?)")
    .bind(id,session.member.id,payload.request_id,payload.status,Number(payload.missing_fields_count || 0),PURPOSE,now,expires,now,now).run();
  await db.prepare("UPDATE mt_members SET membership_status='identity_pending',updated_at=? WHERE id=?").bind(now,session.member.id).run();
  const labels = statusCopy(payload.status);
  return json(201,{ok:true,request:{id,status:payload.status,statusLabel:labels[0],statusDetail:labels[1]}});
}
async function handleRefreshIdentityRequest(request, env, localId) {
  const session = await requireMember(request,env);
  if (!session) return json(401,{message:"กรุณาเข้าสู่ระบบ"});
  const db = requireDb(env);
  const saved = await db.prepare("SELECT * FROM mt_identity_requests WHERE id=? AND member_id=?").bind(localId,session.member.id).first();
  if (!saved) return json(404,{message:"ไม่พบคำขอ"});
  if (new Date(saved.expires_at).getTime() <= Date.now() && !["granted","rejected","revoked"].includes(saved.status)) {
    await db.prepare("UPDATE mt_identity_requests SET status='expired',encrypted_fields=NULL,updated_at=? WHERE id=?").bind(new Date().toISOString(),saved.id).run();
    const labels = statusCopy("expired");
    return json(200,{request:{id:saved.id,status:"expired",statusLabel:labels[0],statusDetail:labels[1],fields:[]}});
  }
  let status = saved.status;
  let consentId = saved.consent_id;
  let missingFieldsCount = Number(saved.missing_fields_count || 0);
  let encrypted = saved.encrypted_fields;
  try {
    const remote = await partnerFetch(env,"/api/v1/data-requests/"+encodeURIComponent(saved.idchoice_request_id));
    status = remote.status || status;
    consentId = remote.consent_id || consentId;
    if (Number.isFinite(Number(remote.missing_fields_count))) missingFieldsCount = Number(remote.missing_fields_count);
  } catch (error) {
    if (error.status === 404) status = "expired";
    else throw error;
  }
  const now = new Date().toISOString();
  if (status === "revoked" || status === "rejected" || status === "expired") encrypted = null;
  if (status === "granted" && !encrypted) {
    const data = await partnerFetch(env,"/api/v1/data-requests/"+encodeURIComponent(saved.idchoice_request_id)+"/data");
    if (!env.MEMBER_DATA_ENCRYPTION_KEY) {
      const error = new Error("กรุณาตั้งค่า MEMBER_DATA_ENCRYPTION_KEY ก่อนเปิดใช้งานการรับข้อมูล"); error.status = 503; throw error;
    }
    encrypted = await encryptJson(data.fields || [],env.MEMBER_DATA_ENCRYPTION_KEY);
    consentId = data.consent_id || consentId;
  }
  await db.prepare("UPDATE mt_identity_requests SET status=?,consent_id=?,missing_fields_count=?,encrypted_fields=?,data_received_at=CASE WHEN ?='granted' AND encrypted_fields IS NULL THEN ? ELSE data_received_at END,last_checked_at=?,updated_at=? WHERE id=?")
    .bind(status,consentId,missingFieldsCount,encrypted,status,now,now,now,saved.id).run();
  const memberStatus = status === "granted" ? "active" : status === "revoked" || status === "rejected" ? "registered" : "identity_pending";
  await db.prepare("UPDATE mt_members SET membership_status=?,updated_at=? WHERE id=?").bind(memberStatus,now,session.member.id).run();
  const labels = statusCopy(status);
  let fields = [];
  if (encrypted && status === "granted") fields = await decryptJson(encrypted,env.MEMBER_DATA_ENCRYPTION_KEY);
  return json(200,{request:{id:saved.id,status,statusLabel:labels[0],statusDetail:labels[1],missingFieldsCount:Number(saved.missing_fields_count || 0),fields}});
}

const OIDC_ISSUER = "https://idchoice.mywebapp.website";
const OIDC_BINDING_COOKIE = "mt_oauth_bind";
const OIDC_TRANSACTION_TTL_MS = 10 * 60 * 1000;
function randomB64Url(size = 32) {
  return base64url(crypto.getRandomValues(new Uint8Array(size)));
}
function safeEqualText(a,b) {
  return equalBytes(encoder.encode(String(a || "")),encoder.encode(String(b || "")));
}
function oauthBindingCookie(value,maxAge,request) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return OIDC_BINDING_COOKIE + "=" + value + "; HttpOnly" + secure + "; SameSite=Lax; Path=/; Max-Age=" + maxAge;
}
function clearOauthBindingCookie(request) {
  return oauthBindingCookie("",0,request);
}
function decodeJwtPart(value) {
  return JSON.parse(new TextDecoder().decode(fromBase64url(value)));
}
function formEncode(value) {
  return new URLSearchParams({v:String(value)}).toString().slice(2);
}
async function oidcDiscovery() {
  const response = await fetch(OIDC_ISSUER + "/.well-known/openid-configuration",{headers:{"Accept":"application/json"}});
  if (!response.ok) throw new Error("ไม่สามารถเชื่อมต่อบริการเข้าสู่ระบบ IDCHOICE ได้");
  const metadata = await response.json();
  if (metadata.issuer !== OIDC_ISSUER) throw new Error("Issuer ของ IDCHOICE ไม่ถูกต้อง");
  for (const key of ["authorization_endpoint","token_endpoint","userinfo_endpoint","jwks_uri"]) {
    const endpoint = new URL(metadata[key]);
    if (endpoint.protocol !== "https:" || endpoint.origin !== OIDC_ISSUER) throw new Error("Endpoint ของ IDCHOICE ไม่อยู่ในโดเมนที่เชื่อถือได้");
  }
  return metadata;
}
async function beginIdchoiceLogin(request,env) {
  if (!env.IDCHOICE_CLIENT_ID || !env.IDCHOICE_CLIENT_SECRET) {
    return new Response("ผู้ดูแลระบบยังไม่ได้ตั้งค่า IDCHOICE_CLIENT_ID และ IDCHOICE_CLIENT_SECRET ใน Worker Secrets",{status:503,headers:securityHeaders()});
  }
  const metadata = await oidcDiscovery();
  const redirectUri = new URL(request.url).origin + "/auth/idchoice/callback";
  const state = randomB64Url();
  const nonce = randomB64Url();
  const verifier = randomB64Url();
  const browserBinding = randomB64Url();
  const challenge = base64url(await sha256(verifier));
  const now = Date.now();
  const db = requireDb(env);
  await db.prepare("DELETE FROM mt_oauth_transactions WHERE expires_at<=? OR consumed_at IS NOT NULL").bind(now).run();
  await db.prepare("INSERT INTO mt_oauth_transactions (state_hash,nonce,code_verifier,browser_binding_hash,created_at,expires_at,consumed_at) VALUES (?,?,?,?,?,?,NULL)")
    .bind(base64url(await sha256(state)),nonce,verifier,base64url(await sha256(browserBinding)),now,now+OIDC_TRANSACTION_TTL_MS).run();
  const authorizationUrl = new URL(metadata.authorization_endpoint);
  authorizationUrl.search = new URLSearchParams({
    response_type:"code",client_id:env.IDCHOICE_CLIENT_ID,redirect_uri:redirectUri,
    scope:"openid profile email",state,nonce,code_challenge:challenge,code_challenge_method:"S256"
  }).toString();
  return new Response(null,{status:302,headers:{
    "Location":authorizationUrl.toString(),"Cache-Control":"no-store","Referrer-Policy":"no-referrer",
    "Set-Cookie":oauthBindingCookie(browserBinding,600,request)
  }});
}
async function verifyIdToken(idToken,metadata,env,expectedNonce) {
  const parts=String(idToken || "").split(".");
  if(parts.length!==3) throw new Error("ID Token จาก IDCHOICE มีรูปแบบไม่ถูกต้อง");
  const header=decodeJwtPart(parts[0]);
  const claims=decodeJwtPart(parts[1]);
  if(header.alg!=="RS256" || !header.kid) throw new Error("อัลกอริทึม ID Token ไม่ถูกต้อง");
  const response=await fetch(metadata.jwks_uri,{headers:{"Accept":"application/json"}});
  if(!response.ok) throw new Error("ไม่สามารถตรวจสอบกุญแจของ IDCHOICE ได้");
  const jwks=await response.json();
  const jwk=(jwks.keys || []).find(key=>key.kid===header.kid && key.kty==="RSA" && (!key.alg || key.alg==="RS256") && (!key.use || key.use==="sig"));
  if(!jwk) throw new Error("ไม่พบกุญแจสำหรับตรวจสอบ ID Token");
  const key=await crypto.subtle.importKey("jwk",jwk,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["verify"]);
  const signatureValid=await crypto.subtle.verify({name:"RSASSA-PKCS1-v1_5"},key,fromBase64url(parts[2]),encoder.encode(parts[0]+"."+parts[1]));
  if(!signatureValid) throw new Error("ลายเซ็น ID Token ไม่ถูกต้อง");
  const now=Math.floor(Date.now()/1000);
  const audience=Array.isArray(claims.aud)?claims.aud:[claims.aud];
  if(claims.iss!==OIDC_ISSUER) throw new Error("Issuer ใน ID Token ไม่ถูกต้อง");
  if(!audience.includes(env.IDCHOICE_CLIENT_ID)) throw new Error("Audience ใน ID Token ไม่ตรงกับแอป");
  if(audience.length>1 && claims.azp!==env.IDCHOICE_CLIENT_ID) throw new Error("Authorized party ใน ID Token ไม่ถูกต้อง");
  if(claims.azp && claims.azp!==env.IDCHOICE_CLIENT_ID) throw new Error("Authorized party ใน ID Token ไม่ถูกต้อง");
  if(!claims.sub || !safeEqualText(claims.nonce,expectedNonce)) throw new Error("Nonce หรือ Subject ใน ID Token ไม่ถูกต้อง");
  if(!Number.isFinite(Number(claims.exp)) || Number(claims.exp)<=now) throw new Error("ID Token หมดอายุแล้ว");
  if(!Number.isFinite(Number(claims.iat)) || Number(claims.iat)>now+60 || Number(claims.iat)<now-3600) throw new Error("เวลาใน ID Token ไม่ถูกต้อง");
  if(claims.nbf!==undefined && Number(claims.nbf)>now+60) throw new Error("ID Token ยังไม่เริ่มใช้งาน");
  return claims;
}
async function finishIdchoiceLogin(request,env) {
  const callbackUrl=new URL(request.url);
  const clearCookie=clearOauthBindingCookie(request);
  const fail=(status,message)=>new Response(message,{status,headers:Object.assign(securityHeaders(),{"Set-Cookie":clearCookie})});
  if(callbackUrl.searchParams.has("error")) return fail(401,"การเข้าสู่ระบบ IDCHOICE ถูกยกเลิกหรือไม่ได้รับอนุญาต");
  const code=callbackUrl.searchParams.get("code") || "";
  const state=callbackUrl.searchParams.get("state") || "";
  const issuer=callbackUrl.searchParams.get("iss") || "";
  const browserBinding=readCookie(request,OIDC_BINDING_COOKIE);
  if(!code || !state || issuer!==OIDC_ISSUER || !browserBinding) return fail(400,"ข้อมูลตอบกลับจาก IDCHOICE ไม่ครบหรือไม่ถูกต้อง");
  const db=requireDb(env);
  const now=Date.now();
  const tx=await db.prepare("UPDATE mt_oauth_transactions SET consumed_at=? WHERE state_hash=? AND browser_binding_hash=? AND consumed_at IS NULL AND expires_at>? RETURNING nonce,code_verifier")
    .bind(now,base64url(await sha256(state)),base64url(await sha256(browserBinding)),now).first();
  if(!tx) return fail(400,"คำขอยืนยันตัวตนหมดอายุหรือไม่ถูกต้อง กรุณาเริ่มใหม่");
  const metadata=await oidcDiscovery();
  const redirectUri=callbackUrl.origin+"/auth/idchoice/callback";
  const authorization=btoa(formEncode(env.IDCHOICE_CLIENT_ID)+":"+formEncode(env.IDCHOICE_CLIENT_SECRET));
  const tokenResponse=await fetch(metadata.token_endpoint,{
    method:"POST",
    headers:{"Authorization":"Basic "+authorization,"Content-Type":"application/x-www-form-urlencoded","Accept":"application/json"},
    body:new URLSearchParams({grant_type:"authorization_code",code,redirect_uri:redirectUri,code_verifier:tx.code_verifier})
  });
  const tokens=await tokenResponse.json().catch(()=>null);
  if(!tokenResponse.ok || !tokens || !tokens.access_token || !tokens.id_token) return fail(401,"ไม่สามารถแลก Authorization Code จาก IDCHOICE ได้");
  const claims=await verifyIdToken(tokens.id_token,metadata,env,tx.nonce);
  const infoResponse=await fetch(metadata.userinfo_endpoint,{headers:{"Authorization":"Bearer "+tokens.access_token,"Accept":"application/json"}});
  const info=await infoResponse.json().catch(()=>null);
  if(!infoResponse.ok || !info || info.sub!==claims.sub) return fail(401,"ไม่สามารถยืนยันข้อมูลบัญชีจาก IDCHOICE ได้");
  if(info.email_verified!==true || typeof info.email!=="string" || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(info.email)) return fail(403,"กรุณายืนยันอีเมลในบัญชี IDCHOICE ก่อนเชื่อมต่อ");
  const email=info.email.trim().toLowerCase();
  const bySubject=await db.prepare("SELECT id,email,idchoice_sub FROM mt_members WHERE idchoice_sub=?").bind(claims.sub).first();
  const byEmail=await db.prepare("SELECT id,email,idchoice_sub FROM mt_members WHERE lower(email)=?").bind(email).first();
  if(bySubject && byEmail && bySubject.id!==byEmail.id) return fail(409,"อีเมลนี้เชื่อมกับบัญชี MemberTest อื่นอยู่แล้ว กรุณาติดต่อผู้ดูแลระบบ");
  const member=bySubject || byEmail;
  if(!member) return fail(404,"กรุณาสมัครบัญชี MemberTest และยอมรับประกาศความเป็นส่วนตัวก่อนเชื่อมต่อ IDCHOICE");
  if(member.idchoice_sub && member.idchoice_sub!==claims.sub) return fail(409,"บัญชี MemberTest นี้เชื่อมต่อกับบัญชี IDCHOICE อื่นอยู่แล้ว");
  const nowIso=new Date().toISOString();
  try {
    await db.prepare("UPDATE mt_members SET email=?,idchoice_sub=?,email_verified=1,updated_at=? WHERE id=?").bind(email,claims.sub,nowIso,member.id).run();
  } catch(_) {
    return fail(409,"ไม่สามารถเชื่อมต่ออีเมลนี้กับบัญชีสมาชิกได้");
  }
  const sessionToken=await createSession(db,member.id);
  const headers=new Headers({"Location":"/","Cache-Control":"no-store","Referrer-Policy":"no-referrer"});
  headers.append("Set-Cookie",cookieHeader(sessionToken,30*24*60*60,request));
  headers.append("Set-Cookie",clearCookie);
  return new Response(null,{status:302,headers});
}

async function route(request, env) {
  const url = new URL(request.url);
  if (request.method === "GET" && url.pathname === "/auth/idchoice") return await beginIdchoiceLogin(request,env);
  if (request.method === "GET" && url.pathname === "/auth/idchoice/callback") return await finishIdchoiceLogin(request,env);
  if (request.method === "GET" && url.pathname === "/") return new Response(PAGE,{status:200,headers:securityHeaders()});
  if (request.method === "GET" && url.pathname === "/api/health") return json(200,{ok:true,service:"membertest"});
  if (url.pathname.startsWith("/api/") && request.method === "POST" && !sameOrigin(request)) return json(403,{message:"คำขอไม่ถูกต้อง"});
  if (request.method === "POST" && url.pathname === "/api/auth/register") return await handleRegister(request,env);
  if (request.method === "POST" && url.pathname === "/api/auth/login") return await handleLogin(request,env);
  if (request.method === "POST" && url.pathname === "/api/auth/logout") return await handleLogout(request,env);
  if (request.method === "GET" && url.pathname === "/api/me") return await handleMe(request,env);
  if (request.method === "POST" && url.pathname === "/api/idchoice/requests") {
    await readJson(request);
    return await handleCreateIdentityRequest(request,env);
  }
  const match = url.pathname.match(/^\/api\/idchoice\/requests\/([0-9a-f-]{36})$/i);
  if (request.method === "GET" && match) return await handleRefreshIdentityRequest(request,env,match[1]);
  return json(404,{message:"ไม่พบหน้าที่ร้องขอ"});
}
export default {
  async fetch(request,env) {
    try {
      return await route(request,env);
    } catch (error) {
      const status = Number(error && error.status) || 500;
      const safeStatus = status >= 400 && status <= 599 ? status : 500;
      const message = safeStatus === 503 ? error.message : safeStatus === 401 || safeStatus === 403 ? error.message : "ไม่สามารถทำรายการได้ กรุณาลองอีกครั้ง";
      const callback = new URL(request.url).pathname === "/auth/idchoice/callback";
      return json(safeStatus,{message},callback ? {"Set-Cookie":clearOauthBindingCookie(request)} : {});
    }
  }
};
