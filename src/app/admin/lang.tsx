"use client";
import { useEffect, useState } from "react";

const EN: Record<string, string> = {
  "اسم المستخدم أو كلمة المرور غير صحيحة": "Wrong username or password",
  "العنوان والوصف والتصنيف مطلوبة": "Title, description and category are required",
  "الرابط المختصر: حروف إنجليزية وأرقام وشرطات فقط": "Short link: English letters, numbers and hyphens only",
  "الأداة غير موجودة": "Tool not found",
  "أدخل رابطاً يبدأ بـ https://": "Enter a link that starts with https://",
  "ملف HTML أكبر من 3MB": "HTML file is larger than 3MB",
  "ارفع ملف HTML": "Upload an HTML file",
  "ملف HTML أكبر من 31MB": "HTML file is larger than 31MB",
  "الصورة يجب أن تكون PNG أو JPG أو WEBP": "Image must be PNG, JPG or WEBP",
  "الصورة أكبر من 1MB": "Image is larger than 1MB",
  "الرابط المختصر مستخدم لأداة أخرى": "Short link is used by another tool",
};

export function T({ ar, en }: { ar: string; en: string }) {
  return <><span className="l-ar">{ar}</span><span className="l-en" dir="ltr">{en}</span></>;
}
export const Err = ({ text }: { text: string }) => <T ar={text} en={EN[text] ?? text} />;
export const L = (ar: string, en: string) =>
  document.documentElement.dataset.lang === "en" ? en : ar;

export function Shell({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState("ar");
  useEffect(() => { try { setLang(localStorage.getItem("lang") || "ar"); } catch {} }, []);
  useEffect(() => {
    const h = document.documentElement;
    h.lang = lang;
    h.dir = lang === "en" ? "ltr" : "rtl";
    h.dataset.lang = lang;
    return () => { h.lang = "ar"; h.dir = "rtl"; delete h.dataset.lang; };
  }, [lang]);
  const toggle = () => {
    const next = lang === "ar" ? "en" : "ar";
    setLang(next);
    try { localStorage.setItem("lang", next); } catch {}
  };
  return (
    <div className="adm">
      <button type="button" className="lang-btn" onClick={toggle}>{lang === "ar" ? "English" : "العربية"}</button>
      {children}
    </div>
  );
}
