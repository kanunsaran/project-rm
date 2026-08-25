// คำแนะนำของครูเกี่ยวกับผลการประเมินของนักเรียนแต่ละคน — ต่างจาก teacherNoteStore.js ตรงที่ "นักเรียนเห็นได้"
// (ไม่ใช่บันทึกลับ) ยังไม่มีตารางรองรับใน backend เก็บไว้ใน localStorage ไปก่อน ดูสเปกที่ขอ backend ท้ายไฟล์

const STORAGE_KEY = "assessment_advice_v1"; // { [student_user_id]: [{ id, text, createdAt }] }

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getAssessmentAdvice(studentUserId) {
  const map = readJSON(STORAGE_KEY, {});
  return map[String(studentUserId)] || [];
}

export function addAssessmentAdvice(studentUserId, text) {
  const map = readJSON(STORAGE_KEY, {});
  const key = String(studentUserId);
  const list = map[key] || [];
  const advice = { id: `local-${Date.now()}`, text, createdAt: new Date().toISOString() };
  map[key] = [advice, ...list];
  writeJSON(STORAGE_KEY, map);
  return map[key];
}

export function deleteAssessmentAdvice(studentUserId, adviceId) {
  const map = readJSON(STORAGE_KEY, {});
  const key = String(studentUserId);
  map[key] = (map[key] || []).filter((n) => n.id !== adviceId);
  writeJSON(STORAGE_KEY, map);
  return map[key];
}

/*
================= สเปกที่ขอให้ backend เพิ่ม (คำแนะนำของครูต่อผลการประเมินของนักเรียน) =================
ตารางใหม่ `assessment_advice`
  advice_id PK, teacher_user_id FK -> users.user_id, student_user_id FK -> users.user_id,
  advice_text TEXT, created_at, updated_at

Endpoints: GET/POST /assessment-advice?student_user_id=, DELETE /assessment-advice/:id
หมายเหตุ: ตรงข้ามกับ teacher_student_notes — นักเรียนต้องอ่านได้ (สิทธิ์อ่านทั้งครูเจ้าของและนักเรียนคนนั้น)
*/
