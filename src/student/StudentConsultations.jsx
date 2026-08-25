import { useEffect, useMemo, useRef, useState } from "react";
import Swal from "sweetalert2";
import {
  FaPlus, FaCommentDots, FaCommentAlt, FaPaperPlane, FaBullseye, FaChartBar, FaInfoCircle, FaLock,
  FaListUl, FaBook, FaGraduationCap, FaClipboardList, FaBriefcase, FaHeart, FaEllipsisH,
} from "react-icons/fa";
import SidebarNav from "../navstudent";
import Header from "../Header";
import GradientPopup from "../components/GradientPopup.jsx";
import { getStudent, getEnrollments, getClasses, getTypeResults, getTypes, getGoals } from "../callapi/callapi_user.jsx";
import { gradeLabel } from "../utils/gradeLabel.js";
import { CURRENT_TEACHER } from "../utils/feedShared.js";
import { getConsultations, createConsultation, addMessage, CONSULTATION_CATEGORIES, STATUS_META } from "../utils/consultationStore.js";

// ⚠️ ยังไม่มีระบบ login จริง ใช้ user_id placeholder เดียวกับหน้านักเรียนอื่น (StudentPortfolio.jsx, yc1.jsx) รอทำ auth จริงค่อยเปลี่ยน
const CURRENT_STUDENT_ID = "1";

const CATEGORY_ICONS = {
  "การเรียน": <FaBook size={11} />,
  "การเลือกคณะ": <FaGraduationCap size={11} />,
  "TCAS": <FaClipboardList size={11} />,
  "อาชีพในอนาคต": <FaBriefcase size={11} />,
  "ปัญหาส่วนตัว": <FaHeart size={11} />,
  "อื่นๆ": <FaEllipsisH size={11} />,
};

const formatDate = (d) => new Date(d).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" });
const formatDateTime = (d) => new Date(d).toLocaleString("th-TH", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

export default function StudentConsultationsPage() {
  const [myName, setMyName] = useState("นักเรียน");
  const [gradeId, setGradeId] = useState(null);
  const [classesList, setClassesList] = useState([]);
  const [typeResults, setTypeResults] = useState([]);
  const [types, setTypes] = useState([]);
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  const [items, setItems] = useState([]);
  const [tab, setTab] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [showInfo, setShowInfo] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formCategory, setFormCategory] = useState(CONSULTATION_CATEGORIES[0]);
  const [formMessage, setFormMessage] = useState("");
  const messagesEndRef = useRef(null);

  const refreshLocal = () => setItems(getConsultations().filter((c) => String(c.studentUserId) === String(CURRENT_STUDENT_ID)));

  useEffect(() => {
    refreshLocal();
    const load = async () => {
      setLoading(true);
      try {
        const [studentData, enrollData, gradeData, typeResultData, typeData, goalData] = await Promise.all([
          getStudent().catch(() => []),
          getEnrollments().catch(() => []),
          getClasses().catch(() => []),
          getTypeResults().catch(() => []),
          getTypes().catch(() => []),
          getGoals().catch(() => []),
        ]);
        const me = (studentData || []).find((s) => String(s.user_id) === String(CURRENT_STUDENT_ID));
        setMyName(me?.fullname || "นักเรียน");
        const mine = enrollData.find((e) => String(e.user_user_id) === String(CURRENT_STUDENT_ID));
        setGradeId(mine?.grade_idgrade ?? null);
        setClassesList((gradeData || []).map((c) => ({ ...c, id: c.id ?? c.grade_id ?? c.idgrade })));
        setTypeResults(typeResultData || []);
        setTypes(typeData || []);
        setGoals(goalData || []);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const myGrade = gradeId ? classesList.find((c) => String(c.id) === String(gradeId)) : null;
  const myLatestType = useMemo(
    () => typeResults.filter((r) => String(r.user_user_id) === String(CURRENT_STUDENT_ID)).sort((a, b) => new Date(b.test_date) - new Date(a.test_date))[0],
    [typeResults]
  );
  const myTypeName = myLatestType ? types.find((t) => String(t.type_id) === String(myLatestType.type_type_id))?.type_name : null;
  const myLatestGoal = useMemo(
    () => goals.filter((g) => String(g.user_user_id) === String(CURRENT_STUDENT_ID)).sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0],
    [goals]
  );

  const counts = useMemo(() => ({
    all: items.length,
    pending: items.filter((c) => c.status === "pending").length,
    in_progress: items.filter((c) => c.status === "in_progress").length,
    done: items.filter((c) => c.status === "done").length,
  }), [items]);

  const filtered = useMemo(() => {
    let list = items;
    if (tab !== "all") list = list.filter((c) => c.status === tab);
    return list.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [items, tab]);

  const selected = items.find((c) => c.id === selectedId) || null;
  useEffect(() => {
    if (filtered.length > 0 && !filtered.find((c) => c.id === selectedId)) setSelectedId(filtered[0].id);
    else if (filtered.length === 0) setSelectedId(null);
  }, [filtered, selectedId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [selectedId, selected?.messages?.length]);

  const handleSend = () => {
    if (!selected || !replyText.trim()) return;
    addMessage(selected.id, { sender: "student", text: replyText.trim() });
    setReplyText("");
    refreshLocal();
  };

  const openCreateModal = () => {
    setFormCategory(CONSULTATION_CATEGORIES[0]);
    setFormMessage("");
    setShowCreateModal(true);
  };

  const handleSubmitCreate = () => {
    if (!formMessage.trim()) return;
    const created = createConsultation({
      studentUserId: CURRENT_STUDENT_ID,
      studentName: myName,
      roomLabel: myGrade ? gradeLabel(myGrade) : "-",
      subject: formCategory,
      category: formCategory,
      message: formMessage.trim(),
    });
    refreshLocal();
    setSelectedId(created.id);
    setShowCreateModal(false);
    Swal.fire({ icon: "success", title: "ส่งคำขอปรึกษาแล้ว", timer: 1200, showConfirmButton: false });
  };

  return (
    <div className="min-h-screen bg-white flex text-[14px] text-gray-900">
      <Header />
      <SidebarNav />

      <main className="flex-1 min-w-0 w-full px-6 md:px-8 pt-24 pb-10 bg-white">
        <div className="flex items-start justify-between flex-wrap gap-4 mb-5">
          <div>
            <h1 className="page-title">คำขอคำปรึกษาของฉัน</h1>
            <p className="page-subtitle mt-0.5">คุยกับครูแนะแนวเรื่องการเรียน การเลือกคณะ หรือเรื่องอื่นๆ ที่กังวลใจ</p>
          </div>
          <button
            type="button"
            onClick={openCreateModal}
            className="h-10 px-4 rounded-xl bg-pink-500 hover:bg-pink-600 text-white text-[13px] font-semibold flex items-center gap-2"
          >
            <FaPlus size={11} /> สร้างคำขอใหม่
          </button>
        </div>

        {loading ? (
          <div className="text-center text-gray-400 py-16">กำลังโหลด...</div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-[300px_1fr] gap-5 items-start">
            {/* ===== ซ้าย: รายการคำขอของฉัน ===== */}
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                {[
                  { key: "all", label: "ทั้งหมด" },
                  { key: "in_progress", label: "กำลังดำเนินการ" },
                  { key: "pending", label: "รอดำเนินการ" },
                  { key: "done", label: "เสร็จสิ้น" },
                ].map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setTab(t.key)}
                    className={`h-8 px-3 rounded-full text-[12px] font-medium transition-colors ${
                      tab === t.key ? "bg-pink-500 text-white" : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {t.label} {counts[t.key]}
                  </button>
                ))}
              </div>

              {filtered.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-gray-200 py-14 text-center">
                  <FaCommentDots size={22} className="mx-auto mb-2 text-gray-300" />
                  <div className="text-[13px] text-gray-500">ยังไม่พบคำขอเพิ่มเติม</div>
                  <div className="text-[12px] text-gray-400 mt-1 px-4">หากมีข้อสงสัย สามารถสร้างคำขอใหม่ได้เลย</div>
                </div>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {filtered.map((c) => {
                    const isSelected = selectedId === c.id;
                    return (
                      <button
                        type="button"
                        key={c.id}
                        onClick={() => setSelectedId(c.id)}
                        className={`text-left rounded-2xl border p-3.5 transition ${isSelected ? "border-pink-300 bg-pink-50" : "border-gray-200 bg-white hover:bg-gray-50"}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-[13px] font-semibold text-gray-900 truncate flex items-center gap-1.5">
                            <span className="text-pink-500 shrink-0">{CATEGORY_ICONS[c.subject] || <FaCommentDots size={11} />}</span>
                            {c.subject}
                          </div>
                        </div>
                        <span className={`inline-block mt-1 text-[10.5px] font-medium px-2 py-0.5 rounded-full ${STATUS_META[c.status].cls}`}>{STATUS_META[c.status].label}</span>
                        <div className="text-[11.5px] text-gray-400 mt-1.5">{CURRENT_TEACHER.name}</div>
                        <div className="text-[11px] text-gray-300">{formatDate(c.createdAt)}</div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* ===== ขวา: บทสนทนา ===== */}
            <div className="min-w-0">
              {!selected ? (
                <div className="rounded-2xl border border-dashed border-gray-200 p-16 text-center text-gray-400">เลือกคำขอปรึกษาเพื่อดูบทสนทนา หรือกด "สร้างคำขอใหม่" เพื่อเริ่มปรึกษาครู</div>
              ) : (
                <div className="rounded-2xl border border-gray-200 flex flex-col">
                  <div className="p-4 border-b border-gray-100 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="text-[15px] font-semibold text-gray-900 truncate flex items-center gap-1.5">
                          <span className="text-pink-500 shrink-0">{CATEGORY_ICONS[selected.subject] || <FaCommentDots size={13} />}</span>
                          {selected.subject}
                        </div>
                        <span className={`text-[10.5px] font-medium px-2 py-0.5 rounded-full shrink-0 ${STATUS_META[selected.status].cls}`}>{STATUS_META[selected.status].label}</span>
                      </div>
                      <div className="text-[11.5px] text-gray-400 mt-0.5">ครูที่ปรึกษา: {CURRENT_TEACHER.name}</div>
                      {selected.messages.length > 0 && (
                        <div className="text-[11px] text-gray-400">ตอบกลับล่าสุด {formatDateTime(selected.messages[selected.messages.length - 1].at)}</div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowInfo((v) => !v)}
                      className="h-8 px-2.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 text-[11.5px] font-medium flex items-center gap-1.5 shrink-0 bg-white"
                    >
                      <FaInfoCircle size={11} /> ข้อมูลเพิ่มเติม
                    </button>
                  </div>

                  {showInfo && (
                    <div className="p-4 border-b border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="rounded-xl bg-gray-50 p-3.5">
                        <div className="flex items-center gap-2 text-[11.5px] font-semibold text-gray-700 mb-1"><FaBullseye className="text-pink-400" size={11} /> เป้าหมายของฉัน</div>
                        {myLatestGoal ? (
                          <>
                            <div className="text-[12.5px] text-gray-900">{myLatestGoal.faculty_name}</div>
                            {myLatestGoal.career_field && <div className="text-[11px] text-gray-500 mt-0.5">{myLatestGoal.career_field}</div>}
                          </>
                        ) : (
                          <div className="text-[11.5px] text-gray-400">ยังไม่ได้ตั้งเป้าหมาย</div>
                        )}
                      </div>
                      <div className="rounded-xl bg-gray-50 p-3.5">
                        <div className="flex items-center gap-2 text-[11.5px] font-semibold text-gray-700 mb-1"><FaChartBar className="text-blue-400" size={11} /> ผลประเมินล่าสุด (RIASEC)</div>
                        {myTypeName ? (
                          <div className="text-[12.5px] font-medium text-pink-700">{myTypeName}</div>
                        ) : (
                          <div className="text-[11.5px] text-gray-400">ยังไม่ได้ทำแบบประเมิน</div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="p-4 flex flex-col gap-3 max-h-[520px] overflow-y-auto">
                    <div className="rounded-xl bg-pink-100 text-gray-900 px-3.5 py-2.5 max-w-[80%] ml-auto">
                      <div className="text-[11px] font-medium mb-0.5 opacity-60">ฉัน</div>
                      <div className="text-[13px] whitespace-pre-line">{selected.message}</div>
                      <div className="text-[10.5px] mt-1 text-gray-400">{formatDateTime(selected.createdAt)}</div>
                    </div>
                    {selected.messages.map((m) => (
                      <div key={m.id} className={`max-w-[80%] rounded-xl px-3.5 py-2.5 ${m.sender === "student" ? "bg-pink-100 text-gray-900 ml-auto" : "bg-gray-100 text-gray-800"}`}>
                        <div className="text-[11px] font-medium mb-0.5 opacity-60">{m.sender === "student" ? "ฉัน" : CURRENT_TEACHER.name}</div>
                        <div className="text-[13px] whitespace-pre-line">{m.text}</div>
                        <div className="text-[10.5px] mt-1 text-gray-400">{formatDateTime(m.at)}</div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>

                  <div className="p-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <input
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        placeholder="พิมพ์ข้อความ..."
                        className="flex-1 h-11 rounded-full border border-gray-200 bg-gray-50 px-4 text-[13.5px] outline-none focus:border-pink-400"
                      />
                      <button
                        type="button"
                        onClick={handleSend}
                        disabled={!replyText.trim()}
                        className="w-11 h-11 rounded-full bg-pink-500 hover:bg-pink-600 disabled:opacity-40 text-white flex items-center justify-center shrink-0"
                      >
                        <FaPaperPlane size={14} />
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-gray-400 mt-2.5">
                      <FaLock size={9} /> การสนทนาทั้งหมดเป็นความลับและปลอดภัย
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <GradientPopup
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        icon={<FaCommentDots size={22} />}
        title="สร้างคำขอคำปรึกษาใหม่"
        subtitle={"บอกเราเกี่ยวกับเรื่องที่คุณต้องการคำปรึกษา\nเราจะจับคู่ครูที่เหมาะสมให้กับคุณ"}
        onSubmit={handleSubmitCreate}
        submitLabel="ส่งคำขอ"
        submitIcon={<FaPaperPlane size={12} />}
        submitDisabled={!formMessage.trim()}
        note={
          <>
            <FaLock size={12} className="shrink-0 mt-0.5" />
            <span>ข้อมูลของคุณจะถูกเก็บเป็นความลับ คุณสามารถมั่นใจได้ว่าเราจะดูแลข้อมูลของคุณเป็นอย่างดี</span>
          </>
        }
      >
        <div>
          <label className="flex items-center gap-1.5 text-[13px] font-semibold text-gray-700 mb-1.5">
            <FaListUl className="text-pink-500" size={12} /> เลือกหัวข้อ
          </label>
          <select
            value={formCategory}
            onChange={(e) => setFormCategory(e.target.value)}
            className="w-full h-11 rounded-xl border border-gray-200 bg-white px-3.5 text-[13.5px] outline-none focus:border-pink-400"
          >
            {CONSULTATION_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-[13px] font-semibold text-gray-700 mb-1.5">
            <FaCommentAlt className="text-pink-500" size={12} /> เล่ารายละเอียดให้ครูฟัง
          </label>
          <textarea
            value={formMessage}
            onChange={(e) => setFormMessage(e.target.value.slice(0, 500))}
            maxLength={500}
            rows={4}
            placeholder="เล่าเรื่องที่คุณกังวล หรือสิ่งที่อยากปรึกษาให้ครูแนะแนวเข้าใจ..."
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-pink-400 resize-none"
          />
          <div className="text-right text-[11px] text-gray-400 mt-1">{formMessage.length}/500</div>
        </div>

        <div>
          <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-gray-700 mb-2">
            <FaInfoCircle className="text-pink-500" size={12} /> ตัวอย่างหัวข้อ
          </div>
          <div className="flex flex-wrap gap-2">
            {CONSULTATION_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFormCategory(c)}
                className={`h-8 px-3 rounded-full text-[12px] font-medium flex items-center gap-1.5 border transition-colors ${
                  formCategory === c ? "bg-pink-500 border-pink-500 text-white" : "bg-pink-50 border-pink-100 text-pink-700 hover:bg-pink-100"
                }`}
              >
                {CATEGORY_ICONS[c]} {c}
              </button>
            ))}
          </div>
        </div>
      </GradientPopup>
    </div>
  );
}
