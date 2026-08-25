// ⚠️ "คาบสอนวันนี้" ในแดชบอร์ดครู ยังไม่มีตารางรองรับใน backend เลย (ไม่มี timetable/schedule endpoint) เก็บไว้ใน localStorage ไปก่อน
// ครูกดปุ่ม "เพิ่มคาบสอน" เองทีละคาบ (วัน+คาบ+ห้อง) แทนการดึงตารางสอนจริงจากฐานข้อมูล ดูสเปกที่ขอ backend เพิ่มท้ายไฟล์

const STORAGE_KEY = "teaching_schedule_v1";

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

const newId = () => `sched-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

// day: 0=จันทร์ ... 4=ศุกร์ (ตรงกับ (date.getDay()+6)%7 ที่ใช้คำนวณ "วันนี้")
export const WEEKDAY_OPTIONS = [
  { value: 0, label: "วันจันทร์" },
  { value: 1, label: "วันอังคาร" },
  { value: 2, label: "วันพุธ" },
  { value: 3, label: "วันพฤหัสบดี" },
  { value: 4, label: "วันศุกร์" },
];

export const PERIOD_OPTIONS = [
  { period: 1, time: "08:30-09:20" },
  { period: 2, time: "09:20-10:10" },
  { period: 3, time: "10:10-11:00" },
  { period: 4, time: "11:00-11:50" },
  { period: 5, time: "12:40-13:30" },
  { period: 6, time: "13:30-14:20" },
  { period: 7, time: "14:20-15:10" },
  { period: 8, time: "15:10-16:00" },
];

function readAll() {
  return readJSON(STORAGE_KEY, []);
}

// คาบสอนของครูคนนี้เท่านั้น (แยกตาม user จริง กันเห็นของครูคนอื่นปนกัน)
export function getTeachingSchedule(teacherId) {
  return readAll().filter((s) => String(s.teacherId) === String(teacherId));
}

export function addTeachingPeriod(teacherId, { day, period, classroom, subject = "แนะแนว" }) {
  const list = readAll();
  const entry = { id: newId(), teacherId: String(teacherId), day, period, classroom, subject };
  list.push(entry);
  writeJSON(STORAGE_KEY, list);
  return entry;
}

export function removeTeachingPeriod(id) {
  writeJSON(STORAGE_KEY, readAll().filter((s) => s.id !== id));
}

/*
===== สเปกที่ต้องการจาก backend (ยังไม่มีเลย) =====

1. ตารางใหม่ `teaching_schedule`
   schedule_id PK, teacher_user_id FK -> users.user_id, grade_idgrade FK -> grades.idgrade,
   weekday TINYINT(0=จันทร์..4=ศุกร์), period TINYINT(1-8), subject VARCHAR, created_at

2. Endpoints ที่ต้องการ
   GET    /teaching-schedule?teacher_user_id=          — ตารางสอนของครูคนนั้น
   POST   /teaching-schedule                            — เพิ่มคาบสอน
   DELETE /teaching-schedule/:id                         — ลบคาบสอน

หมายเหตุ: เวลาแต่ละคาบ (08:30-09:20 ฯลฯ) เป็นค่าคงที่ระดับโรงเรียน ไม่ต้องเก็บต่อแถว อ้างจาก period number พอ
*/
