import SidebarNav from "../nav.jsx";
import Header from "../Header.jsx";
import {
    FaSchool,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaGlobe,
    FaFacebook,
    FaBook,
    FaPalette,
} from "react-icons/fa";

export default function About() {
    return (
        <div className="min-h-screen w-full bg-white flex text-[16px] text-gray-800">
            <SidebarNav />

            <div className="flex-1 min-w-0">
                <Header />

                <main className="max-w-6xl mx-auto px-6 md:px-8 pt-24 pb-10">

                    {/* Hero */}
                    <div className="rounded-2xl border border-gray-200 overflow-hidden">
                        <div className="h-1.5 flex">
                            <div className="flex-1 bg-[#FF69B4]" />
                            <div className="flex-1 bg-[#94C8FD]" />
                            <div className="flex-1 bg-[#FFFF00]" />
                        </div>
                        <div className="px-6 py-7 flex items-center gap-5 bg-white">
                            <div className="h-16 w-16 rounded-2xl bg-pink-500 text-white flex items-center justify-center text-[26px] shrink-0">
                                <FaSchool />
                            </div>
                            <div>
                                <h1 className="page-title">
                                    โรงเรียนขอนแก่นวิทยายน
                                </h1>
                                <p className="text-[14.5px] text-gray-500 mt-1">
                                    Khon Kaen Wittayayon School
                                </p>
                                <p className="page-subtitle mt-1">
                                    ข้อมูลทั่วไปและช่องทางการติดต่อของโรงเรียน
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 grid lg:grid-cols-[1.2fr_1fr] gap-8">

                        {/* LEFT */}
                        <div className="space-y-6">

                            {/* About School */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-6">

                                <div className="flex items-center gap-3 mb-5">
                                    <div className="w-12 h-12 rounded-xl bg-pink-50 text-pink-500 flex items-center justify-center text-[18px]">
                                        <FaSchool />
                                    </div>

                                    <h2 className="text-[17px] font-semibold text-gray-900">
                                        เกี่ยวกับโรงเรียน
                                    </h2>
                                </div>

                                <p className="text-[15.5px] text-gray-600 leading-8">
                                    โรงเรียนขอนแก่นวิทยายน เป็นโรงเรียนมัธยมศึกษาขนาดใหญ่พิเศษ
                                    สังกัดสำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน
                                    เปิดสอนในระดับชั้นมัธยมศึกษาปีที่ 1–6
                                    มุ่งพัฒนาผู้เรียนให้มีความรู้ ความสามารถ คุณธรรม
                                    และทักษะที่จำเป็นต่อการศึกษาต่อและการดำรงชีวิต
                                    พร้อมส่งเสริมศักยภาพของผู้เรียนในทุกด้าน
                                </p>

                            </div>

                            {/* Contact */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-6">

                                <h2 className="text-[17px] font-semibold text-gray-900 mb-5">
                                    ข้อมูลการติดต่อ
                                </h2>

                                <div className="space-y-5">

                                    <div className="flex gap-4">

                                        <div className="w-11 h-11 rounded-lg bg-pink-50 text-pink-500 flex items-center justify-center text-[16px] shrink-0">
                                            <FaMapMarkerAlt />
                                        </div>

                                        <div>
                                            <div className="text-[15.5px] font-medium text-gray-900">
                                                ที่อยู่
                                            </div>

                                            <div className="text-[15px] text-gray-500 leading-7">
                                                58 ถนนกลางเมือง
                                                <br />
                                                ตำบลในเมือง อำเภอเมือง
                                                <br />
                                                จังหวัดขอนแก่น 40000
                                            </div>

                                        </div>

                                    </div>

                                    <div className="flex gap-4">

                                        <div className="w-11 h-11 rounded-lg bg-pink-50 text-pink-500 flex items-center justify-center text-[16px] shrink-0">
                                            <FaPhoneAlt />
                                        </div>

                                        <div>
                                            <div className="text-[15.5px] font-medium">
                                                โทรศัพท์
                                            </div>

                                            <div className="text-[15px] text-gray-500 leading-7">
                                                043-237-788
                                                <br />
                                                043-244-730 (English Program)
                                            </div>
                                        </div>

                                    </div>

                                    <div className="flex gap-4">

                                        <div className="w-11 h-11 rounded-lg bg-pink-50 text-pink-500 flex items-center justify-center text-[16px] shrink-0">
                                            <FaEnvelope />
                                        </div>

                                        <div>
                                            <div className="text-[15.5px] font-medium">
                                                อีเมล
                                            </div>

                                            <div className="text-[15px] text-gray-500 leading-7">
                                                sarabun.kkw@kkw.ac.th
                                                <br />
                                                kkwschool01@kkw.ac.th
                                            </div>

                                        </div>

                                    </div>

                                </div>

                                <div className="grid grid-cols-2 gap-3 mt-6">

                                    <a
                                        href="https://main.kkw.ac.th/"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="h-11 rounded-xl bg-pink-500 hover:bg-pink-600 text-white text-[15px] font-medium flex items-center justify-center gap-2 transition"
                                    >
                                        <FaGlobe />
                                        เว็บไซต์
                                    </a>

                                    <a
                                        href="https://www.facebook.com/profile.php?id=61560253896474"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="h-11 rounded-xl border border-gray-200 hover:bg-gray-50 text-[15px] font-medium flex items-center justify-center gap-2 transition"
                                    >
                                        <FaFacebook className="text-blue-600" />
                                        Facebook
                                    </a>

                                </div>

                            </div>

                        </div>

                        {/* RIGHT */}
                        <div className="space-y-6">
                            {/* Google Map */}
                            <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
                                <iframe
                                    title="Khon Kaen Wittayayon School"
                                    src="https://www.google.com/maps?q=Khon+Kaen+Wittayayon+School&output=embed"
                                    className="w-full h-70"
                                    loading="lazy"
                                />
                            </div>

                            {/* Motto */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-6">
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="w-11 h-11 rounded-lg bg-pink-50 text-pink-500 flex items-center justify-center text-[16px] shrink-0">
                                        <FaBook />
                                    </div>

                                    <div>
                                        <h2 className="text-[17px] font-semibold text-gray-900">
                                            คติพจน์โรงเรียน
                                        </h2>

                                        <p className="text-[14.5px] text-gray-400">
                                            Philosophy
                                        </p>
                                    </div>
                                </div>

                                <p className="text-[22px] font-semibold text-pink-500">
                                    สุวิชาโน ภวํโหติ
                                </p>

                                <p className="mt-2 text-[15px] text-gray-500 leading-8">
                                    "ผู้มีความรู้ในทางที่ดี เป็นผู้เจริญ"
                                </p>

                                <div className="mt-5 pt-5 border-t border-gray-100">
                                    <div className="text-[14.5px] text-gray-400 mb-1">
                                        คำขวัญโรงเรียน
                                    </div>
                                    <p className="text-[15px] text-gray-600 leading-8">
                                        "ความรู้ดี มีจรรยา กีฬาเด่น ดนตรีดัง"
                                    </p>
                                </div>
                            </div>

                            {/* School Colors */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-6">

                                <div className="flex items-center gap-3 mb-5">
                                    <div className="w-11 h-11 rounded-lg bg-pink-50 text-pink-500 flex items-center justify-center text-[16px] shrink-0">
                                        <FaPalette />
                                    </div>

                                    <div>
                                        <h2 className="text-[17px] font-semibold text-gray-900">
                                            สีประจำโรงเรียน
                                        </h2>

                                        <p className="text-[14.5px] text-gray-400">
                                            School Colors
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4">

                                    <div className="rounded-xl border border-gray-200 p-4 text-center">
                                        <div className="w-14 h-14 rounded-full bg-[#FF69B4] mx-auto mb-3"></div>
                                        <div className="text-[15px] font-medium">ชมพู</div>
                                    </div>

                                    <div className="rounded-xl border border-gray-200 p-4 text-center">
                                        <div className="w-14 h-14 rounded-full bg-[#94C8FD] mx-auto mb-3"></div>
                                        <div className="text-[15px] font-medium">ฟ้า</div>
                                    </div>

                                    <div className="rounded-xl border border-gray-200 p-4 text-center">
                                        <div className="w-14 h-14 rounded-full bg-[#FFD700] mx-auto mb-3"></div>
                                        <div className="text-[15px] font-medium">เหลือง</div>
                                    </div>

                                </div>

                            </div>

                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
