import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { logout } from "./actions";
import { deleteTool, togglePublish } from "./tools/actions";
import DeleteButton from "./tools/DeleteButton";

export default async function AdminPage() {
  await requireAdmin();
  const tools = await db.tool.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <main dir="rtl" className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">لوحة الإدارة</h1>
        <form action={logout}><button className="rounded border px-4 py-2">تسجيل الخروج</button></form>
      </div>
      <Link href="/admin/tools/new" className="inline-block rounded btn-solid px-4 py-2 text-white">
        أضف أداة
      </Link>
      {tools.length === 0 && <p className="mt-6">لا توجد أدوات بعد. أضف أول أداة.</p>}
      <ul className="mt-6 divide-y">
        {tools.map((t) => (
          <li key={t.id} className="flex flex-wrap items-center gap-4 py-3">
            <span className="flex-1">{t.title}</span>
            <span>{t.published ? "منشورة" : "مخفية"}</span>
            <form action={togglePublish.bind(null, t.id)}>
              <button>{t.published ? "إخفاء" : "نشر"}</button>
            </form>
            <Link href={`/admin/tools/${t.id}`}>تعديل</Link>
            <DeleteButton action={deleteTool.bind(null, t.id)} />
          </li>
        ))}
      </ul>
    </main>
  );
}
