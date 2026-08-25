import { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaRegCalendarAlt,
  FaChevronDown,
  FaBookOpen,
  FaNewspaper,
  FaTasks,
  FaUserFriends,
  FaChartBar,
  FaClipboardCheck,
  FaUsers,
  FaBullseye,
  FaSignOutAlt,
  FaFolderOpen,
  FaCommentDots,
} from "react-icons/fa";

export default function SidebarNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const groups = useMemo(
    () => ({
      activity: ["/post", "/studentimage", "/about"],
      evaluation: ["/aptitudeIntro", "/aptitudetest", "/result"],
    }),
    []
  );

  const isInGroup = (key) =>
    groups[key]?.some((p) => location.pathname === p || location.pathname.startsWith(p + "/"));

  const [openMenu, setOpenMenu] = useState({
    activity: false,
    evaluation: false,
  });

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const toggleMenu = (key) => {
    setOpenMenu((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    setOpenMenu((prev) => ({
      ...prev,
      activity: prev.activity || isInGroup("activity"),
      evaluation: prev.evaluation || isInGroup("evaluation"),
    }));
  }, [location.pathname]);

  // 🎨 clean smooth
  const menuNormal =
    "flex items-center px-4 py-2.5 rounded-xl transition-colors duration-200";

  const menuWithArrow =
    "flex items-center justify-between px-4 py-2.5 rounded-xl transition-colors duration-200";

  const mainInactive =
    "text-gray-900 hover:text-pink-600 hover:bg-pink-50";

  const mainActive =
    "bg-pink-50 text-pink-700 font-semibold";

  const subBase =
    "flex items-center gap-3 px-3 py-2 rounded-xl text-[15px] transition-colors duration-200";

  const subInactive =
    "text-gray-900 hover:text-pink-600 hover:bg-pink-50";

  const subActive =
    "bg-pink-50 text-pink-700 font-semibold";

  const iconInactive = "text-gray-500";
  const iconActive = "text-pink-500";

  return (
    <>
      <aside className="w-[270px] bg-white border-r border-gray-200 min-h-screen pt-23">
        <nav className="px-3 pb-6 text-[17px] space-y-2">

          {/* Home */}
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${menuNormal} ${isActive ? mainActive : mainInactive}`
            }
          >
            <FaHome className={location.pathname === "/" ? iconActive : iconInactive} />
            <span className="ml-3">หน้าหลัก</span>
          </NavLink>

          {/* ===== กิจกรรม ===== */}
          <div>
            <div
              onClick={() => toggleMenu("activity")}
              className={`${menuWithArrow} ${
                isInGroup("activity") ? mainActive : mainInactive
              }`}
            >
              <div className="flex items-center gap-3">
                <FaRegCalendarAlt className={isInGroup("activity") ? iconActive : iconInactive} />
                <span className="font-medium">กิจกรรม</span>
              </div>

              <FaChevronDown
                className={`text-[13px] transition-transform duration-200 ${
                  openMenu.activity ? "rotate-180" : ""
                } ${isInGroup("activity") ? "text-pink-500" : "text-gray-400"}`}
              />
            </div>

            {openMenu.activity && (
              <div className="ml-4 pl-4 border-l border-gray-100 mt-1 space-y-1">
                <NavLink to="/post" className={({ isActive }) =>
                  `${subBase} ${isActive ? subActive : subInactive}`}>
                  <FaNewspaper className={location.pathname === "/post" ? iconActive : iconInactive} />
                  โพสต์
                </NavLink>

                <NavLink to="/studentimage" className={({ isActive }) =>
                  `${subBase} ${isActive ? subActive : subInactive}`}>
                  <FaTasks className={location.pathname.startsWith("/studentimage") ? iconActive : iconInactive} />
                  รูปภาพ
                </NavLink>

                <NavLink to="/about" className={({ isActive }) =>
                  `${subBase} ${isActive ? subActive : subInactive}`}>
                  <FaUserFriends className={location.pathname === "/about" ? iconActive : iconInactive} />
                  เกี่ยวกับ
                </NavLink>
              </div>
            )}
          </div>

          {/* ===== ห้องเรียนของฉัน ===== */}
          <NavLink
            to="/studentclassroom"
            className={({ isActive }) =>
              `${menuNormal} ${isActive || location.pathname.startsWith("/studentclassroom") ? mainActive : mainInactive}`
            }
          >
            <FaBookOpen className={location.pathname.startsWith("/studentclassroom") ? iconActive : iconInactive} />
            <span className="ml-3">ห้องเรียนของฉัน</span>
          </NavLink>

          {/* ===== แบบประเมิน ===== */}
          <div>
            <div
              onClick={() => toggleMenu("evaluation")}
              className={`${menuWithArrow} ${
                isInGroup("evaluation") ? mainActive : mainInactive
              }`}
            >
              <div className="flex items-center gap-3">
                <FaClipboardCheck className={isInGroup("evaluation") ? iconActive : iconInactive} />
                <span className="font-medium">แบบประเมิน</span>
              </div>

              <FaChevronDown
                className={`text-[13px] transition-transform duration-200 ${
                  openMenu.evaluation ? "rotate-180" : ""
                } ${isInGroup("evaluation") ? "text-pink-500" : "text-gray-400"}`}
              />
            </div>

            {openMenu.evaluation && (
              <div className="ml-4 pl-4 border-l border-gray-100 mt-1 space-y-1">
                <NavLink to="/aptitudeIntro" className={`${subBase} ${isInGroup("evaluation") ? subActive : subInactive}`}>
                  <FaClipboardCheck className={isInGroup("evaluation") ? iconActive : iconInactive} />
                  แบบประเมินทั้งหมด
                </NavLink>
              </div>
            )}
          </div>

          {/* แฟ้มสะสมผลงาน */}
          <NavLink
            to="/StudentPortfolio"
            className={({ isActive }) =>
              `${menuNormal} ${isActive ? mainActive : mainInactive}`
            }
          >
            <FaFolderOpen className={location.pathname === "/StudentPortfolio" ? iconActive : iconInactive} />
            <span className="ml-3">แฟ้มสะสมผลงาน</span>
          </NavLink>

          {/* ชุมนุม */}
          <NavLink
            to="/studentsommunity"
            className={({ isActive }) =>
              `${menuNormal} ${isActive ? mainActive : mainInactive}`
            }
          >
            <FaUsers className={location.pathname === "/studentsommunity" ? iconActive : iconInactive} />
            <span className="ml-3">ชุมนุม (YC)</span>
          </NavLink>

          {/* เป้าหมาย */}
          <NavLink
            to="/studentgoal"
            className={({ isActive }) =>
              `${menuNormal} ${isActive ? mainActive : mainInactive}`
            }
          >
            <FaBullseye className={location.pathname === "/studentgoal" ? iconActive : iconInactive} />
            <span className="ml-3">เป้าหมายของนักเรียน</span>
          </NavLink>

          {/* คำขอปรึกษา */}
          <NavLink
            to="/studentconsultations"
            className={({ isActive }) =>
              `${menuNormal} ${isActive ? mainActive : mainInactive}`
            }
          >
            <FaCommentDots className={location.pathname === "/studentconsultations" ? iconActive : iconInactive} />
            <span className="ml-3">คำขอปรึกษา</span>
          </NavLink>

          {/* Logout */}
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full text-left flex items-center px-4 py-2.5 rounded-xl text-gray-900 hover:text-red-500 hover:bg-red-50 transition-colors duration-200"
          >
            <FaSignOutAlt />
            <span className="ml-3">ออกจากระบบ</span>
          </button>

        </nav>
      </aside>

      {/* ===== Modal ===== */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          
          {/* background blur */}
          <div
            className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity"
            onClick={() => setShowLogoutModal(false)}
          />

          {/* modal box */}
          <div className="relative bg-white rounded-2xl shadow-xl w-[320px] p-5 animate-fadeIn">
            <h2 className="text-[16px] font-semibold text-gray-800">
              ออกจากระบบ
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              คุณต้องการออกจากระบบจริงหรือไม่?
            </p>

            <div className="flex justify-end gap-2 mt-5">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 rounded-lg text-gray-500 hover:bg-gray-100"
              >
                ยกเลิก
              </button>

              <button style={{backgroundColor: "white"}}
                onClick={() => navigate("/login")}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
              >
                ออกจากระบบ
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}