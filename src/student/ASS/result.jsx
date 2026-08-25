import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import SidebarNav from "../../navstudent.jsx";
import Header from "../../Header";
import { FaChevronRight } from "react-icons/fa";
import { getAssessmentAdvice } from "../../utils/assessmentAdviceStore.js";

// ⚠️ ยังไม่มีระบบ login จริง ใช้ user_id placeholder เดียวกับหน้านักเรียนอื่น รอทำ auth จริงค่อยเปลี่ยน
const CURRENT_STUDENT_ID = "1";

const formatAdviceDate = (d) =>
  new Date(d).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

const STEPS = [
  { key: "home", label: "หน้าหลัก", path: "/" },
  { key: "intro", label: "แบบทดสอบความถนัด", path: "/aptitudeIntro" },
  { key: "test", label: "ทำแบบทดสอบ", path: "/aptitudetest" },
  { key: "result", label: "ผลลัพธ์", path: "/result" },
];

function Breadcrumb({ step }) {
  const navigate = useNavigate();
  const currentIndex = STEPS.findIndex((s) => s.key === step);

  return (
    <nav className="flex items-center flex-wrap gap-1.5 text-[12px]">
      {STEPS.map((s, i) => {
        const isCurrent = i === currentIndex;
        const isPast = i < currentIndex;
        return (
          <span key={s.key} className="flex items-center gap-1.5">
            {i > 0 && <FaChevronRight className="text-[8px] text-gray-300" />}
            {isPast ? (
              <button
                type="button"
                onClick={() => navigate(s.path)}
                className="text-gray-500 hover:text-pink-600 transition"
              >
                {s.label}
              </button>
            ) : isCurrent ? (
              <span className="text-pink-600 font-semibold">{s.label}</span>
            ) : (
              <span className="text-gray-300">{s.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

const resultsData = [
  { code: "R", skill: "Realistic", score: 12, description: "ชอบงานลงมือทำ", detail: "ชอบงานที่ใช้มือหรือเครื่องมือจริง เห็นผลลัพธ์ชัดเจน เช่น งานช่าง ภาคสนาม หรือสร้างของจริง" },
  { code: "I", skill: "Investigative", score: 18, description: "ชอบคิดวิเคราะห์", detail: "ชอบตั้งคำถาม ทดลอง และค้นหาคำตอบอย่างมีเหตุผล เหมาะกับงานวิทยาศาสตร์ เทคโนโลยี หรือวิจัย" },
  { code: "A", skill: "Artistic", score: 15, description: "ชอบสร้างสรรค์", detail: "รักอิสระทางความคิด ชอบแสดงออกและใช้จินตนาการ เช่น ศิลปะ ดนตรี หรือออกแบบ" },
  { code: "S", skill: "Social", score: 20, description: "ชอบช่วยเหลือผู้อื่น", detail: "มีมนุษยสัมพันธ์ดี ชอบทำงานกับคนอื่น ให้คำแนะนำหรือช่วยเหลือ เหมาะกับการสอนและดูแลผู้อื่น" },
  { code: "E", skill: "Enterprising", score: 17, description: "ชอบเป็นผู้นำ", detail: "มั่นใจ กล้าแสดงออก ชอบโน้มน้าวและตัดสินใจ เหมาะกับงานบริหาร การขาย หรือจัดการโครงการ" },
  { code: "C", skill: "Conventional", score: 10, description: "ชอบความเป็นระเบียบ", detail: "ชอบงานที่มีระบบและขั้นตอนชัดเจน รอบคอบ เหมาะกับงานธุรการ บัญชี หรือจัดการข้อมูล" },
];

const colorMap = {
  R: ["from-red-300", "to-red-500"],
  I: ["from-blue-300", "to-blue-500"],
  A: ["from-yellow-300", "to-yellow-400"],
  S: ["from-green-300", "to-green-400"],
  E: ["from-purple-300", "to-purple-500"],
  C: ["from-gray-300", "to-gray-400"],
};

const BADGE_MAP = {
  R: { emoji: "🔧", title: "นักปฏิบัติ" },
  I: { emoji: "🔬", title: "นักคิดวิเคราะห์" },
  A: { emoji: "🎨", title: "นักสร้างสรรค์" },
  S: { emoji: "🤝", title: "นักช่วยเหลือ" },
  E: { emoji: "🎯", title: "ผู้นำ" },
  C: { emoji: "🗂️", title: "นักจัดระเบียบ" },
};

const CAREER_MAP = {
  R: [{ emoji: "🔧", title: "ช่างเทคนิค" }, { emoji: "🌾", title: "นักเกษตรศาสตร์" }, { emoji: "🏗️", title: "วิศวกรโยธา" }],
  I: [{ emoji: "🧑‍🔬", title: "นักวิจัย" }, { emoji: "🧑‍💻", title: "Data Analyst" }, { emoji: "👨‍⚕️", title: "แพทย์" }],
  A: [{ emoji: "🎨", title: "นักออกแบบ" }, { emoji: "🎵", title: "นักดนตรี" }, { emoji: "✍️", title: "นักเขียน" }],
  S: [{ emoji: "👩‍🏫", title: "ครู" }, { emoji: "👩‍⚕️", title: "พยาบาล" }, { emoji: "🧑‍💼", title: "HR" }],
  E: [{ emoji: "👩‍⚖️", title: "นักกฎหมาย" }, { emoji: "📈", title: "นักการตลาด" }, { emoji: "🧑‍💼", title: "ผู้จัดการ" }],
  C: [{ emoji: "📊", title: "นักบัญชี" }, { emoji: "🗂️", title: "ธุรการ" }, { emoji: "💰", title: "นักการเงิน" }],
};

const FACULTY_MAP = {
  R: [{ name: "คณะวิศวกรรมศาสตร์", universities: ["มหาวิทยาลัยขอนแก่น", "จุฬาลงกรณ์มหาวิทยาลัย"], scoreNote: "เน้น TGAT + TPAT3" }],
  I: [
    { name: "คณะวิทยาศาสตร์", universities: ["มหาวิทยาลัยมหิดล", "มหาวิทยาลัยเชียงใหม่"], scoreNote: "เน้น TGAT + A-Level วิทย์/คณิต" },
    { name: "คณะแพทยศาสตร์", universities: ["มหาวิทยาลัยขอนแก่น", "จุฬาลงกรณ์มหาวิทยาลัย"], scoreNote: "เน้น TPAT1 + A-Level" },
  ],
  A: [{ name: "คณะศิลปกรรมศาสตร์", universities: ["จุฬาลงกรณ์มหาวิทยาลัย", "มหาวิทยาลัยศิลปากร"], scoreNote: "เน้นแฟ้มสะสมผลงาน + สัมภาษณ์" }],
  S: [
    { name: "คณะครุศาสตร์ / ศึกษาศาสตร์", universities: ["มหาวิทยาลัยขอนแก่น", "จุฬาลงกรณ์มหาวิทยาลัย"], scoreNote: "เน้น TGAT + วิชาเฉพาะครู" },
    { name: "คณะพยาบาลศาสตร์", universities: ["มหาวิทยาลัยมหิดล", "มหาวิทยาลัยขอนแก่น"], scoreNote: "เน้น TPAT1 + A-Level วิทย์" },
  ],
  E: [{ name: "คณะบริหารธุรกิจ", universities: ["จุฬาลงกรณ์มหาวิทยาลัย", "มหาวิทยาลัยธรรมศาสตร์"], scoreNote: "เน้น TGAT + A-Level คณิต/อังกฤษ" }],
  C: [{ name: "คณะบัญชี", universities: ["จุฬาลงกรณ์มหาวิทยาลัย", "มหาวิทยาลัยขอนแก่น"], scoreNote: "เน้น TGAT + A-Level คณิต" }],
};

const STREAM_MAP = {
  R: "สายวิทย์-คณิต หรือสายอาชีวะ/ช่างอุตสาหกรรม",
  I: "สายวิทย์-คณิต",
  A: "สายศิลป์-ภาษา หรือศิลป์-ทั่วไป",
  S: "สายศิลป์-ภาษา หรือสายสุขภาพ",
  E: "สายศิลป์-คำนวณ หรือบริหารธุรกิจ",
  C: "สายวิทย์-คณิต หรือสายคอมพิวเตอร์",
};

const DEVELOP_TIPS = {
  R: ["ลงมือฝึกปฏิบัติงานจริงให้บ่อยขึ้น", "เข้าร่วมกิจกรรมเชิงเทคนิค", "ฝึกใช้เครื่องมือ/อุปกรณ์ใหม่ๆ"],
  I: ["ฝึกตั้งคำถามเชิงวิเคราะห์", "อ่านงานวิจัยหรือบทความวิชาการ", "ฝึกแก้โจทย์ที่ซับซ้อนขึ้น"],
  A: ["ลองทำกิจกรรมสร้างสรรค์ใหม่ๆ", "ฝึกนำเสนอไอเดียของตัวเอง", "เปิดรับมุมมองศิลปะที่หลากหลาย"],
  S: ["เข้าร่วมกิจกรรมจิตอาสา", "ฝึกฟังและเข้าใจผู้อื่น", "ลองเป็นผู้ช่วยสอนหรือพี่เลี้ยง"],
  E: ["ฝึกพูดนำเสนอต่อหน้าคนหมู่มาก", "ลองรับบทบาทหัวหน้ากลุ่ม", "ฝึกตัดสินใจภายใต้ความกดดัน"],
  C: ["ฝึกจัดระเบียบข้อมูล", "ทำตารางวางแผนงานประจำวัน", "ฝึกทำงานให้เป็นระบบขั้นตอน"],
};

const ROADMAP = [
  { grade: "ม.4", items: ["ค้นหาความสนใจของตัวเอง", "ลองทำกิจกรรม/ชุมนุมหลากหลายด้าน", "เริ่มทำแบบทดสอบความถนัด"] },
  { grade: "ม.5", items: ["เลือกวิชาเรียนเสริมตามคณะที่สนใจ", "เริ่มทำ Portfolio", "ศึกษาคุณสมบัติของคณะ/มหาวิทยาลัย"] },
  { grade: "ม.6", items: ["เตรียมสอบ TGAT/TPAT/A-Level", "สมัคร TCAS ตามรอบ", "ปรึกษาครูแนะแนวเรื่องแผนสำรอง"] },
];

const RADAR_SIZE = 280;

function RadarChart({ data }) {
  const cx = RADAR_SIZE / 2;
  const cy = RADAR_SIZE / 2;
  const r = 92;
  const n = data.length;
  const angleFor = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const point = (i, frac) => {
    const a = angleFor(i);
    return [cx + r * frac * Math.cos(a), cy + r * frac * Math.sin(a)];
  };

  const rings = [0.25, 0.5, 0.75, 1];
  const dataPoints = data.map((d, i) => point(i, d.score / 20));
  const dataPath = dataPoints.map((p) => p.join(",")).join(" ");

  return (
    <svg viewBox={`0 0 ${RADAR_SIZE} ${RADAR_SIZE}`} className="w-full max-w-[280px] mx-auto">
      {rings.map((frac) => (
        <polygon
          key={frac}
          points={data.map((_, i) => point(i, frac).join(",")).join(" ")}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="1"
        />
      ))}
      {data.map((_, i) => {
        const [x, y] = point(i, 1);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#e5e7eb" strokeWidth="1" />;
      })}
      <polygon points={dataPath} fill="#ec4899" fillOpacity="0.25" stroke="#ec4899" strokeWidth="2" />
      {dataPoints.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill="#ec4899" />
      ))}
      {data.map((d, i) => {
        const [x, y] = point(i, 1.24);
        return (
          <text
            key={d.code}
            x={x}
            y={y}
            fontSize="12"
            fontWeight="700"
            fill="#374151"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {d.code}
          </text>
        );
      })}
    </svg>
  );
}

function SectionHeader({ emoji, title, subtitle }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="h-9 w-9 rounded-xl bg-pink-500/10 text-[17px] flex items-center justify-center shrink-0">
        {emoji}
      </div>
      <div>
        <h2 className="text-[15px] font-semibold text-gray-800">{title}</h2>
        {subtitle && <p className="text-[12px] text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}

function GroupLabel({ children }) {
  return (
    <div className="flex items-center gap-3 px-1">
      <span className="text-[11px] font-semibold tracking-widest text-pink-500 uppercase whitespace-nowrap">
        {children}
      </span>
      <div className="flex-1 h-px bg-gray-200/70" />
    </div>
  );
}

function Check({ children, tone = "pink" }) {
  const toneClass = tone === "emerald" ? "text-emerald-500" : "text-pink-500";
  return (
    <li className="flex items-start gap-2">
      <span className={`mt-0.5 shrink-0 ${toneClass}`}>✓</span>
      <span>{children}</span>
    </li>
  );
}

const CARD = "bg-white/60 border border-white/60 backdrop-blur-xl p-5 rounded-2xl shadow-sm";

export default function ResultPage() {
  const [animatedWidth, setAnimatedWidth] = useState({});
  const [sentToTeacher, setSentToTeacher] = useState(false);
  const navigate = useNavigate();

  const advice = getAssessmentAdvice(CURRENT_STUDENT_ID);

  useEffect(() => {
    resultsData.forEach((r, idx) => {
      setTimeout(() => {
        setAnimatedWidth((prev) => ({ ...prev, [r.code]: (r.score / 20) * 100 }));
      }, idx * 300);
    });
  }, []);

  const sorted = useMemo(() => [...resultsData].sort((a, b) => b.score - a.score), []);
  const top3Codes = useMemo(() => sorted.slice(0, 3).map((d) => d.code), [sorted]);
  const lowest = sorted[sorted.length - 1];
  const headerAbbr = top3Codes.join("");
  const headerDesc = top3Codes
    .map((code) => {
      const r = resultsData.find((d) => d.code === code);
      return `${r.skill}: ${r.detail}`;
    })
    .join(", ");

  const top1 = resultsData.find((d) => d.code === top3Codes[0]);
  const top2 = resultsData.find((d) => d.code === top3Codes[1]);
  const quote = `คุณมีศักยภาพในการเป็น${BADGE_MAP[top1.code].title}ที่${top2 ? BADGE_MAP[top2.code].title.replace("นัก", "") : ""}ได้ดี พร้อมทั้ง${top1.description}และ${top2 ? top2.description : ""}`;

  const recommendedFaculties = useMemo(() => top3Codes.flatMap((c) => FACULTY_MAP[c] || []), [top3Codes]);
  const recommendedCareers = useMemo(() => {
    const seen = new Set();
    return top3Codes
      .flatMap((c) => CAREER_MAP[c] || [])
      .filter((c) => (seen.has(c.title) ? false : (seen.add(c.title), true)));
  }, [top3Codes]);
  const recommendedUniversities = useMemo(() => {
    const seen = new Set();
    return recommendedFaculties.flatMap((f) => f.universities).filter((u) => (seen.has(u) ? false : (seen.add(u), true)));
  }, [recommendedFaculties]);

  return (
    <div className="min-h-screen flex bg-white relative overflow-x-hidden">

      <Header />
      <SidebarNav />

      <div className="flex-1 overflow-x-hidden">
        <main className="w-full max-w-[1200px] mx-auto overflow-x-hidden p-6 pt-16 flex flex-col gap-6 relative z-10">

          {/* background */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-24 -left-24 w-80 h-80 bg-pink-300/40 rounded-full blur-3xl animate-float-slow" />
            <div className="absolute top-1/3 -right-24 w-96 h-96 bg-rose-300/30 rounded-full blur-3xl animate-float-slow" />
            <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-fuchsia-200/30 rounded-full blur-3xl animate-float-slow" />

            <div className="absolute top-20 left-1/4 w-24 h-24 bg-yellow-300/50 rounded-full blur-2xl animate-float-slow" />
            <div className="absolute top-40 right-1/3 w-16 h-16 bg-sky-300/50 rounded-full blur-2xl animate-float-slow" />
            <div className="absolute bottom-32 left-20 w-20 h-20 bg-yellow-200/60 rounded-full blur-2xl animate-float-slow" />
            <div className="absolute bottom-20 right-16 w-28 h-28 bg-sky-200/50 rounded-full blur-3xl animate-float-slow" />
          </div>

          <Breadcrumb step="result" />

          {/* Hero */}
          <div className={`w-full ${CARD} py-6 px-6 md:px-8`}>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">
                  ผลแบบทดสอบความถนัด RIASEC
                </p>
                <p className="text-3xl font-bold text-black mt-1">{headerAbbr}</p>
                <p className="text-[14px] mt-2 text-gray-600 max-w-md leading-6">{headerDesc}</p>
              </div>

              <div className="flex gap-2 flex-wrap md:flex-col md:items-end">
                {top3Codes.map((code) => (
                  <span
                    key={code}
                    className="inline-flex items-center gap-1.5 bg-white/70 rounded-full px-3 py-1.5 text-[12px] font-medium shadow-sm"
                  >
                    <span>{BADGE_MAP[code].emoji}</span>
                    {BADGE_MAP[code].title}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-[13px] mt-5 pt-4 border-t border-gray-200/70 italic text-gray-600 leading-6">
              "{quote}"
            </p>
          </div>

          {/* คำแนะนำจากครู — ครูแนะแนวให้คำแนะนำเกี่ยวกับผลนี้ไว้ที่หน้าผลการประเมินฝั่งครู */}
          <div className={CARD}>
            <SectionHeader emoji="💬" title="คำแนะนำจากครู" />
            {advice.length === 0 ? (
              <p className="text-[13px] text-gray-400">ยังไม่มีคำแนะนำจากครูสำหรับผลการประเมินนี้</p>
            ) : (
              <div className="flex flex-col gap-2.5">
                {advice.map((a) => (
                  <div key={a.id} className="bg-white/70 rounded-xl px-4 py-3">
                    <p className="text-[13px] text-gray-700 whitespace-pre-line leading-relaxed">{a.text}</p>
                    <p className="text-[11px] text-gray-400 mt-1.5">{formatAdviceDate(a.createdAt)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ===== ผลการวิเคราะห์ ===== */}
          <div className="flex flex-col gap-6">
            <GroupLabel>ผลการวิเคราะห์</GroupLabel>

            {/* Score + Radar */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className={`md:w-1/2 ${CARD}`}>
                <SectionHeader emoji="📊" title="คะแนนแต่ละด้าน" />
                <div className="space-y-3">
                  {resultsData.map((r) => {
                    const [from, to] = colorMap[r.code];
                    const percent = Math.round((r.score / 20) * 100);
                    return (
                      <div key={r.code} className="flex items-center gap-3">
                        <div className="w-16 text-[12px]">{r.skill}</div>
                        <div className="flex-1">
                          <div className="flex justify-between text-[12px] mb-1">
                            <span>{r.description}</span>
                            <span className="font-semibold">{r.score}/20 • {percent}%</span>
                          </div>
                          <div className="w-full h-4 rounded-full bg-gray-200/50 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-1000 bg-gradient-to-r ${from} ${to}`}
                              style={{ width: `${animatedWidth[r.code] || 0}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className={`md:w-1/2 ${CARD}`}>
                <SectionHeader emoji="🕸️" title="ภาพรวม RIASEC" subtitle="เปรียบเทียบทั้ง 6 ด้านในภาพเดียว" />
                <RadarChart data={resultsData} />
                <div className="grid grid-cols-3 gap-x-2 gap-y-1.5 mt-3 text-[11px] text-gray-600">
                  {resultsData.map((r) => (
                    <div key={r.code} className="flex items-center gap-1.5">
                      <span className={`h-2 w-2 rounded-full bg-gradient-to-r ${colorMap[r.code][0]} ${colorMap[r.code][1]}`} />
                      {r.code} · {r.skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Strengths + Growth area */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className={`md:w-1/2 ${CARD}`}>
                <SectionHeader emoji="⭐" title="จุดเด่นของคุณ" />
                <div className="grid sm:grid-cols-3 gap-3">
                  {top3Codes.map((code, i) => {
                    const r = resultsData.find((d) => d.code === code);
                    const medal = ["🥇", "🥈", "🥉"][i];
                    return (
                      <div key={code} className="bg-white/70 rounded-xl p-3 text-center">
                        <div className="text-[18px]">{medal}</div>
                        <div className="text-[12px] font-semibold mt-1">{r.skill}</div>
                        <div className="text-[11px] text-gray-500 mt-0.5">{r.score}/20</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className={`md:w-1/2 ${CARD}`}>
                <SectionHeader emoji="🌱" title="ด้านที่ควรพัฒนา" />
                <p className="text-[13px] font-medium">{lowest.skill} — คะแนน {lowest.score}/20</p>
                <p className="text-[12px] text-gray-500 mt-0.5 mb-2">คุณอาจลองฝึก</p>
                <ul className="text-[12px] space-y-1.5">
                  {DEVELOP_TIPS[lowest.code].map((tip, i) => (
                    <Check key={i}>{tip}</Check>
                  ))}
                </ul>
              </div>
            </div>

            {/* Insight */}
            <div className={CARD}>
              <SectionHeader emoji="💡" title="เหตุผลที่แนะนำ" />
              <ul className="text-[13px] space-y-1.5">
                {top3Codes.map((code) => {
                  const r = resultsData.find((d) => d.code === code);
                  return (
                    <Check key={code}>
                      คุณมีคะแนน <span className="font-medium">{r.skill}</span> สูงถึง {r.score}/20 — {r.detail}
                    </Check>
                  );
                })}
              </ul>
            </div>

            {/* Meaning */}
            <div className={CARD}>
              <SectionHeader emoji="📖" title="ความหมายของแต่ละด้าน" />
              <div className="grid sm:grid-cols-2 gap-2">
                {resultsData.map((r) => {
                  let bgColor = "bg-gray-50/60";

                  if (top3Codes.includes(r.code)) {
                    const topIndex = top3Codes.indexOf(r.code);
                    if (topIndex === 0) bgColor = "bg-pink-200/60";
                    else if (topIndex === 1) bgColor = "bg-sky-200/60";
                    else if (topIndex === 2) bgColor = "bg-yellow-200/60";
                  }

                  return (
                    <div key={r.code} className={`p-3 rounded-xl ${bgColor}`}>
                      <p className="font-medium text-[13px]">{r.skill}</p>
                      <p className="text-[12px] mt-0.5">{r.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ===== แนวทางการศึกษาต่อ ===== */}
          <div className="flex flex-col gap-6">
            <GroupLabel>แนวทางการศึกษาต่อ</GroupLabel>

            <div className="flex flex-col md:flex-row gap-6">
              <div className={`md:w-1/2 ${CARD}`}>
                <SectionHeader emoji="🎓" title="คณะที่เหมาะสม" />
                <div className="grid gap-3">
                  {recommendedFaculties.map((f, i) => (
                    <div key={i} className="bg-white/70 rounded-xl p-4">
                      <div className="text-[13px] font-semibold flex items-center gap-1.5">
                        <span className="text-pink-500">✔</span> {f.name}
                      </div>
                      <div className="text-[12px] text-gray-600 mt-1">เช่น {f.universities.join(", ")}</div>
                      <div className="text-[11px] text-gray-500 mt-1">{f.scoreNote}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`md:w-1/2 ${CARD}`}>
                <SectionHeader emoji="💼" title="อาชีพที่เหมาะกับคุณ" />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {recommendedCareers.map((c, i) => (
                    <div key={i} className="bg-white/70 rounded-xl p-3 text-center">
                      <div className="text-[20px]">{c.emoji}</div>
                      <div className="text-[12px] font-medium mt-1">{c.title}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className={`md:w-1/2 ${CARD}`}>
                <SectionHeader emoji="🏫" title="มหาวิทยาลัยที่แนะนำ" />
                <ul className="text-[13px] space-y-1.5">
                  {recommendedUniversities.map((u) => (
                    <Check key={u}>{u}</Check>
                  ))}
                </ul>
              </div>

              <div className={`md:w-1/2 ${CARD}`}>
                <SectionHeader emoji="📚" title="ข้อแนะนำในการเลือกสายการเรียน" />
                <ul className="text-[13px] space-y-1.5">
                  {top3Codes.map((code) => (
                    <Check key={code}>{STREAM_MAP[code]}</Check>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* ===== แผนการเตรียมตัว ===== */}
          <div className="flex flex-col gap-6">
            <GroupLabel>แผนการเตรียมตัว</GroupLabel>

            <div className={CARD}>
              <SectionHeader emoji="🗺️" title="Roadmap การเตรียมตัว" />
              <div className="grid sm:grid-cols-3 gap-4">
                {ROADMAP.map((step) => (
                  <div key={step.grade} className="bg-white/70 rounded-xl p-4">
                    <div className="text-[14px] font-semibold text-pink-600">{step.grade}</div>
                    <ul className="mt-2 space-y-1.5 text-[12px] text-gray-700">
                      {step.items.map((it, i) => (
                        <Check key={i} tone="emerald">{it}</Check>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-[12px] text-gray-500 px-1">
              <p>ผลนี้เป็นแนวทางเบื้องต้น ควรใช้ร่วมกับ:</p>
              <ul className="mt-1.5 space-y-1">
                <Check>ความสนใจส่วนตัว</Check>
                <Check>ความสามารถและผลการเรียน</Check>
                <Check>การปรึกษาครูแนะแนว</Check>
              </ul>
            </div>
          </div>

          {/* buttons */}
          <div className="flex justify-end gap-2 flex-wrap print:hidden pb-2">
            <button
              className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-gray-500 text-[13px] font-medium hover:bg-gray-50 transition"
              onClick={() => window.print()}
            >
              พิมพ์ผล
            </button>
            <button
              className={`px-4 py-2 rounded-xl text-[13px] font-medium transition ${
                sentToTeacher
                  ? "bg-emerald-100 text-emerald-600"
                  : "border border-sky-200 bg-white text-sky-600 hover:bg-sky-50"
              }`}
              onClick={() => setSentToTeacher(true)}
            >
              {sentToTeacher ? "✓ ส่งผลให้ครูแล้ว" : "ส่งผลให้ครู"}
            </button>
            <button
              className="px-5 py-2 rounded-xl bg-pink-500 text-white text-[13px] font-medium shadow-sm hover:bg-pink-600 transition"
              onClick={() => navigate("/aptitudeIntro")}
            >
              บันทึกผล
            </button>
          </div>

        </main>
      </div>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(2px, -4px) scale(1.05); }
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
      `}</style>

    </div>
  );
}
