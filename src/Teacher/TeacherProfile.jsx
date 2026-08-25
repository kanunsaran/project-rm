import { useMemo, useState } from "react";
import SidebarNav from "../nav.jsx";
import Header from "../Header.jsx";
import { FaEdit, FaCamera, FaChevronRight, FaCheck } from "react-icons/fa";

export default function TeacherProfilePage() {
  const initialTeacher = useMemo(
    () => ({
      name: "คุณครูสุพรรณี ใจดี",
      role: "ครูประจำชั้น ม.6/5",
      school: "โรงเรียนขอนแก่นวิทยายน",
      email: "supannee@school.ac.th",
      phone: "08x-xxx-xxxx",
      department: "กลุ่มสาระการเรียนรู้ภาษาไทย",
      subjects: "ภาษาไทย, การสื่อสาร",
      level: "มัธยมศึกษาปีที่ 6",
      year: "2568",
      avatar: "https://i.pravatar.cc/220?img=47",
    }),
    []
  );

  const [teacher, setTeacher] = useState(initialTeacher);
  const [editing, setEditing] = useState(false);

  // ✅ Password modal state
  const [pwOpen, setPwOpen] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [pw, setPw] = useState({
    current: "",
    next: "",
    confirm: "",
  });

  const toggleEdit = () => setEditing((v) => !v);

  const onChange = (key, value) => {
    setTeacher((prev) => ({ ...prev, [key]: value }));
  };

  const closePw = () => {
    setPwOpen(false);
    setShowPw(false);
    setPw({ current: "", next: "", confirm: "" });
  };

  const canSavePw =
    pw.current.trim() &&
    pw.next.trim() &&
    pw.confirm.trim() &&
    pw.next === pw.confirm &&
    pw.next.length >= 8;

  const onSavePw = () => {
    // 🔗 ต่อ API เปลี่ยนรหัสผ่านตรงนี้ได้เลย
    // console.log("change password", pw);

    closePw();
  };

  return (
    <div className="min-h-screen w-full bg-white flex text-[14px] text-gray-800">
      <Header />
      <SidebarNav />

      <main className="flex-1 min-w-0 w-full bg-white pt-16">
        {/* Top bar */}
        <div className="sticky top-16 z-10 bg-white border-b border-gray-200">
          <div className="w-full px-8 py-5 flex items-center justify-between">
            <div>
              <div className="page-title">
                โปรไฟล์
              </div>
              <div className="page-subtitle">
                ข้อมูลบัญชีและข้อมูลการสอน
              </div>
            </div>

            {/* Edit / Done */}
            <button
              type="button"
              onClick={toggleEdit}
              className="h-9 px-4 rounded-full text-sm font-medium
                         bg-gray-100 text-gray-700
                         hover:bg-gray-200 transition"
            >
              {editing ? (
                <>
                  <FaCheck className="inline mr-2 text-[13px]" />
                  เสร็จสิ้น
                </>
              ) : (
                <>
                  <FaEdit className="inline mr-2 text-[13px]" />
                  แก้ไข
                </>
              )}
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="w-full px-8 py-8 max-w-[980px]">
          {/* Header */}
          <div className="flex items-center gap-6 mb-10">
            <div className="relative shrink-0">
              <img
                src={teacher.avatar}
                alt="avatar"
                className="w-24 h-24 rounded-full object-cover border border-gray-200"
              />

              {editing && (
                <button
                  type="button"
                  className="absolute -right-2 -bottom-2 h-11 w-11 rounded-full
                             bg-white border border-gray-300 shadow
                             hover:bg-gray-50 transition
                             flex items-center justify-center"
                  title="อัปโหลดรูปโปรไฟล์"
                  onClick={() => console.log("upload avatar")}
                >
                  <FaCamera className="text-gray-700 text-[20px]" />
                </button>
              )}
            </div>

            <div className="min-w-0">
              <div className="text-[18px] font-medium text-gray-900 truncate">
                {teacher.name}
              </div>
              <div className="text-[13px] text-gray-500 mt-1">
                {teacher.role} • {teacher.school}
              </div>
            </div>
          </div>

          {/* Sections */}
          <SettingsSection title="ข้อมูลส่วนตัว">
            <EditableRow
              label="ชื่อ–นามสกุล"
              value={teacher.name}
              editing={editing}
              onChange={(v) => onChange("name", v)}
            />
            <EditableRow
              label="อีเมล"
              value={teacher.email}
              editing={editing}
              onChange={(v) => onChange("email", v)}
            />
            <EditableRow
              label="เบอร์โทรศัพท์"
              value={teacher.phone}
              editing={editing}
              onChange={(v) => onChange("phone", v)}
              isLast
            />
          </SettingsSection>

          <SettingsSection title="ข้อมูลการสอน">
            <EditableRow
              label="กลุ่มสาระ"
              value={teacher.department}
              editing={editing}
              onChange={(v) => onChange("department", v)}
            />
            <EditableRow
              label="รายวิชาที่สอน"
              value={teacher.subjects}
              editing={editing}
              onChange={(v) => onChange("subjects", v)}
            />
            <EditableRow
              label="ระดับชั้น"
              value={teacher.level}
              editing={editing}
              onChange={(v) => onChange("level", v)}
            />
            <EditableRow
              label="ปีการศึกษา"
              value={teacher.year}
              editing={editing}
              onChange={(v) => onChange("year", v)}
              isLast
            />
          </SettingsSection>

          <SettingsSection title="การตั้งค่าบัญชี">
            <ActionRow
              label="เปลี่ยนรหัสผ่าน"
              onClick={() => setPwOpen(true)}
            />
            <ActionRow label="ออกจากระบบ" danger isLast onClick={() => console.log("logout")} />
          </SettingsSection>
        </div>
      </main>

      {/* ✅ Apple-like Change Password Modal */}
      {pwOpen && (
        <PasswordModal
          show={showPw}
          onToggleShow={() => setShowPw((v) => !v)}
          pw={pw}
          setPw={setPw}
          onClose={closePw}
          onSave={onSavePw}
          canSave={canSavePw}
        />
      )}
    </div>
  );
}

/* ===== Components ===== */

function SettingsSection({ title, children }) {
  return (
    <section className="mb-10">
      <div className="text-[11px] tracking-wider text-gray-500 mb-3 px-1">
        {title}
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
        {children}
      </div>
    </section>
  );
}

function EditableRow({ label, value, editing, onChange, isLast }) {
  return (
    <>
      <div className="px-5 py-4 flex items-center justify-between gap-6 text-[13px]">
        <div className="text-gray-500">{label}</div>

        {editing ? (
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="text-right text-gray-900 bg-gray-100
                       rounded-lg px-3 py-1.5
                       outline-none focus:ring-2 focus:ring-gray-300"
          />
        ) : (
          <div className="text-gray-900 text-right">{value}</div>
        )}
      </div>
      {!isLast && <div className="h-px bg-gray-100" />}
    </>
  );
}

function ActionRow({ label, danger, isLast, onClick }) {
  return (
    <>
      <button
        type="button"
        onClick={onClick}
        className="w-full px-5 py-4 flex items-center justify-between
                   text-[13px] hover:bg-gray-50 transition"
      >
        <span className={danger ? "text-red-600" : "text-gray-900"}>
          {label}
        </span>
        <FaChevronRight className="text-gray-400 text-[12px]" />
      </button>
      {!isLast && <div className="h-px bg-gray-100" />}
    </>
  );
}

/* ===== ✅ Password Modal (Apple-ish) ===== */

function PasswordModal({ show, onToggleShow, pw, setPw, onClose, onSave, canSave }) {
  const hint =
    !pw.next && !pw.confirm
      ? "อย่างน้อย 8 ตัวอักษร"
      : pw.next.length < 8
      ? "รหัสผ่านใหม่ต้องยาวอย่างน้อย 8 ตัวอักษร"
      : pw.confirm && pw.next !== pw.confirm
      ? "รหัสผ่านใหม่ไม่ตรงกัน"
      : "";

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* card */}
      <div className="relative w-[420px] max-w-[92vw] rounded-3xl bg-white shadow-xl border border-gray-200">
        <div className="px-6 py-6">
          <div className="text-center">
            <div className="text-[17px] font-semibold text-gray-900">
              เปลี่ยนรหัสผ่าน
            </div>
            <div className="text-[13px] text-gray-500 mt-1">
              เพื่อความปลอดภัยของบัญชี
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <PasswordInput
              label="รหัสผ่านปัจจุบัน"
              value={pw.current}
              onChange={(v) => setPw((p) => ({ ...p, current: v }))}
              show={show}
              onToggle={onToggleShow}
            />
            <PasswordInput
              label="รหัสผ่านใหม่"
              value={pw.next}
              onChange={(v) => setPw((p) => ({ ...p, next: v }))}
              show={show}
              onToggle={onToggleShow}
            />
            <PasswordInput
              label="ยืนยันรหัสผ่านใหม่"
              value={pw.confirm}
              onChange={(v) => setPw((p) => ({ ...p, confirm: v }))}
              show={show}
              onToggle={onToggleShow}
            />

            {hint && (
              <div className="text-[12px] text-gray-500 px-1">
                {hint}
              </div>
            )}
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 h-10 rounded-full
                         bg-gray-100 text-gray-700
                         text-[13px] font-medium
                         hover:bg-gray-200 transition"
            >
              ยกเลิก
            </button>

            <button
              onClick={onSave}
              disabled={!canSave}
              className="flex-1 h-10 rounded-full
                         bg-gray-900 text-white
                         text-[13px] font-medium
                         hover:bg-black transition
                         disabled:bg-gray-300 disabled:text-white disabled:cursor-not-allowed"
            >
              บันทึก
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PasswordInput({ label, value, onChange, show, onToggle }) {
  return (
    <div>
      <div className="text-[12px] text-gray-500 mb-1 px-1">{label}</div>

      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-11 rounded-xl border border-gray-300
                     px-4 pr-12 text-[14px]
                     outline-none
                     focus:border-gray-400
                     focus:ring-2 focus:ring-gray-200
                     transition"
        />

        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2
                     text-[12px] text-gray-500
                     hover:text-gray-700 transition"
        >
          {show ? "ซ่อน" : "แสดง"}
        </button>
      </div>
    </div>
  );
}
