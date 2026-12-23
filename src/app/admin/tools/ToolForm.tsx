"use client";

import { startTransition, useActionState, useState } from "react";
import type { Tool } from "@prisma/client";

type Props = {
  tool?: Tool;
  save: (state: string, form: FormData) => Promise<string>;
};

const field = "mt-1 w-full rounded border p-2";

export default function ToolForm({ tool, save }: Props) {
  const [error, action, pending] = useActionState(save, "");
  const [type, setType] = useState(tool?.type ?? "LINK");

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        let size = 0;
        data.forEach((v) => { if (v instanceof File) size += v.size; });
        if (size > 4_000_000) return alert("مجموع حجم الملفات أكبر من 4MB");
        startTransition(() => action(data));
      }}
    >
      <label className="block">العنوان
        <input name="title" required defaultValue={tool?.title} className={field} />
      </label>
      <label className="block">الرابط المختصر (بالإنجليزية)
        <input name="slug" dir="ltr" placeholder="moon-phases" defaultValue={tool?.slug} className={field} />
      </label>
      <label className="block">التصنيف
        <input name="category" required defaultValue={tool?.category} className={field} />
      </label>
      <label className="block">وصف قصير
        <textarea name="summary" required rows={2} defaultValue={tool?.summary} className={field} />
      </label>
      <label className="block">التفاصيل
        <textarea name="details" rows={6} defaultValue={tool?.details} className={field} />
      </label>
      <label className="block">صورة
        <input type="file" name="image" accept="image/png,image/jpeg,image/webp" className={field} />
      </label>
      <label className="block">نوع الأداة
        <select name="type" value={type} onChange={(e) => setType(e.target.value)} className={field}>
          <option value="LINK">رابط خارجي</option>
          <option value="HTML">ملف HTML</option>
        </select>
      </label>
      {type === "LINK" ? (
        <label className="block">رابط الأداة
          <input name="url" type="url" dir="ltr" defaultValue={tool?.url ?? ""} className={field} />
        </label>
      ) : (
        <label className="block">ملف الأداة {tool?.html && "(اتركه فارغاً للإبقاء على الحالي)"}
          <input type="file" name="htmlFile" accept=".html,text/html" className={field} />
        </label>
      )}
      <label className="flex items-center gap-2">
        <input type="checkbox" name="published" defaultChecked={tool?.published} />
        منشورة
      </label>
      {error && <p role="alert" className="text-red-600">{error}</p>}
      <button disabled={pending} className="rounded btn-solid px-6 py-2 text-white disabled:opacity-50">
        {pending ? "جارٍ الحفظ..." : "حفظ"}
      </button>
    </form>
  );
}
