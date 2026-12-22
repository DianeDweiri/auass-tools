"use client";

import Link from "next/link";
import { useState } from "react";

type Item = { slug: string; title: string; summary: string; category: string; imageUrl: string | null };

export default function ToolGrid({ tools }: { tools: Item[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = [...new Set(tools.map((t) => t.category))];
  const q = query.trim().toLowerCase();
  const shown = tools.filter(
    (t) => (!category || t.category === category) && `${t.title} ${t.summary}`.toLowerCase().includes(q)
  );

  return (
    <>
      <div className="my-6 flex flex-wrap gap-3">
        <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="ابحث عن أداة"
          placeholder="ابحث عن أداة" className="min-w-60 flex-1 rounded-full border px-5 py-2" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="التصنيف"
          className="rounded-full border px-5 py-2">
          <option value="">كل التصنيفات</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {shown.length === 0 && <p>{tools.length ? "لا توجد نتائج. جرّب كلمة أخرى." : "ستُضاف الأدوات قريباً."}</p>}
      <div className="grid-tools">
        {shown.map((t) => (
          <Link key={t.slug} href={`/tools/${t.slug}`} className="card">
            {t.imageUrl && <img src={t.imageUrl} alt="" className="cover" />}
            <div className="p-5">
              <h3 className="text-xl font-bold">{t.title}</h3>
              <p className="my-2">{t.summary}</p>
              <span className="text-sm text-[var(--accent)]">{t.category}</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
