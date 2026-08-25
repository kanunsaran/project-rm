// ================================================================
// หมวดหมู่ที่ครูเพิ่มเองตอนโพสต์ — เก็บใน localStorage ไปก่อน (ยังไม่มีตาราง/route
// ฝั่ง backend รองรับหมวดหมู่แบบกำหนดเอง) รวมกับ CATEGORY_LIST มาตรฐานตอนใช้งานจริง
// ================================================================
import { CATEGORY_LIST } from "../learning/newsFeedMockData.js";

const STORAGE_KEY = "rm_feed_custom_categories";

// สีสำหรับหมวดหมู่ที่เพิ่มเอง — ตั้งใจไม่ใช้ pink/amber/emerald/purple/sky/red ซ้ำกับหมวดหมู่มาตรฐาน
const CUSTOM_COLOR_PALETTE = [
  { badge: "bg-teal-50 text-teal-700 border-teal-200", dot: "bg-teal-500" },
  { badge: "bg-orange-50 text-orange-700 border-orange-200", dot: "bg-orange-500" },
  { badge: "bg-indigo-50 text-indigo-700 border-indigo-200", dot: "bg-indigo-500" },
  { badge: "bg-lime-50 text-lime-700 border-lime-200", dot: "bg-lime-500" },
  { badge: "bg-cyan-50 text-cyan-700 border-cyan-200", dot: "bg-cyan-500" },
  { badge: "bg-violet-50 text-violet-700 border-violet-200", dot: "bg-violet-500" },
  { badge: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200", dot: "bg-fuchsia-500" },
  { badge: "bg-yellow-50 text-yellow-700 border-yellow-200", dot: "bg-yellow-500" },
];

function readCustomMap() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function writeCustomMap(map) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

const slugify = (label) => {
  const base = label
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9ก-๙]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return `custom_${base || Date.now()}`;
};

// รวมหมวดหมู่มาตรฐาน + ที่ครูเพิ่มเอง → ใช้เป็น source เดียวทั้งตัวกรองด้านบนและป้ายหมวดหมู่บนโพสต์/รูปภาพ
export function getAllCategories() {
  const custom = readCustomMap();
  return [...CATEGORY_LIST, ...Object.entries(custom).map(([key, meta]) => ({ key, ...meta }))];
}

// object map key -> {label, badge, dot} ไว้ lookup หมวดหมู่ของโพสต์เดียว (รองรับหมวดหมู่ custom ด้วย)
export function getCategoryMetaMap() {
  return Object.fromEntries(getAllCategories().map((c) => [c.key, c]));
}

// ตัวเลือกสำหรับตัวกรองด้านบน (มี "ทั้งหมด" นำหน้า) — label ตรงกับป้ายหมวดหมู่บนโพสต์เสมอเพราะดึงจาก source เดียวกัน
export function getFilterOptions() {
  return [{ key: "all", label: "ทั้งหมด" }, ...getAllCategories().map(({ key, label }) => ({ key, label }))];
}

// เพิ่มหมวดหมู่ใหม่จากฝั่งครู คืนค่า key ของหมวดหมู่ (ใช้ชื่อเดิมถ้ามีอยู่แล้วไม่ว่าจะเป็น built-in หรือ custom)
export function addCustomCategory(label) {
  const trimmed = (label || "").trim();
  if (!trimmed) return null;

  const existing = getAllCategories().find((c) => c.label === trimmed);
  if (existing) return existing.key;

  const custom = readCustomMap();
  let key = slugify(trimmed);
  while (custom[key] || CATEGORY_LIST.some((c) => c.key === key)) {
    key = `${key}_${Math.floor(Math.random() * 1000)}`;
  }

  const usedCount = Object.keys(custom).length;
  const color = CUSTOM_COLOR_PALETTE[usedCount % CUSTOM_COLOR_PALETTE.length];

  custom[key] = { label: trimmed, badge: color.badge, dot: color.dot };
  writeCustomMap(custom);
  return key;
}
