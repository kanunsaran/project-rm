// ⚠️ "บันทึกส่วนตัวของครู" (โน้ตต่อนักเรียนที่นักเรียนมองไม่เห็น) ยังไม่มีตารางรองรับใน backend เก็บไว้ใน localStorage ไปก่อน
// ดูสเปกที่ขอ backend เพิ่มท้ายไฟล์

const STORAGE_KEY = "teacher_notes_v1"; // { [student_user_id]: [{ id, text, createdAt }] }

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

export function getTeacherNotes(studentUserId) {
  const map = readJSON(STORAGE_KEY, {});
  return map[String(studentUserId)] || [];
}

export function addTeacherNote(studentUserId, text) {
  const map = readJSON(STORAGE_KEY, {});
  const key = String(studentUserId);
  const list = map[key] || [];
  const note = { id: `local-${Date.now()}`, text, createdAt: new Date().toISOString() };
  map[key] = [note, ...list];
  writeJSON(STORAGE_KEY, map);
  return map[key];
}

export function deleteTeacherNote(studentUserId, noteId) {
  const map = readJSON(STORAGE_KEY, {});
  const key = String(studentUserId);
  map[key] = (map[key] || []).filter((n) => n.id !== noteId);
  writeJSON(STORAGE_KEY, map);
  return map[key];
}

/*
================= สเปกที่ขอให้ backend เพิ่ม (บันทึกส่วนตัวของครูต่อนักเรียน) =================
ตารางใหม่ `teacher_student_notes`
  note_id PK, teacher_user_id FK -> users.user_id, student_user_id FK -> users.user_id,
  note_text TEXT, created_at, updated_at

Endpoints: GET/POST /teacher-notes?student_user_id=, DELETE /teacher-notes/:id
หมายเหตุ: เป็นบันทึกที่นักเรียนต้องมองไม่เห็นเด็ดขาด (สิทธิ์อ่านเฉพาะครู)
*/
