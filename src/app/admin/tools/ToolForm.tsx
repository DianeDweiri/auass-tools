"use client";

import { T, L, Err } from "../lang";

import { startTransition, useActionState } from "react";
import { uploadPart } from "./actions";
import type { Tool } from "@prisma/client";

type Props = {
  tool?: Tool;
  save: (state: string, form: FormData) => Promise<string>;
};

const field = "mt-1 w-full rounded border p-2";

export default function ToolForm({ tool, save }: Props) {
  const [error, action, pending] = useActionState(save, "");

  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const button = e.currentTarget.querySelector<HTMLButtonElement>("button:not([type])");
        const file = data.get("htmlFile") as File | null;
        data.delete("htmlFile");
        if (file?.size) {
          if (file.size > 32_505_856) return alert(L("ملف HTML أكبر من 31MB", "HTML file is larger than 31MB"));
          const key = crypto.randomUUID();
          const size = 2_000_000;
          const parts = Math.ceil(file.size / size);
          if (button) button.disabled = true;
          try {
            for (let i = 0; i < parts; i++) {
              const part = new FormData();
              part.set("part", file.slice(i * size, (i + 1) * size));
              await uploadPart(key, i, part);
            }
          } catch {
            return alert(L("فشل رفع الملف، حاول مرة أخرى", "Upload failed, try again"));
          } finally {
            if (button) button.disabled = false;
          }
          data.set("htmlKey", key);
        }
        let size = 0;
        data.forEach((v) => { if (v instanceof File) size += v.size; });
        if (size > 4_000_000) return alert(L("مجموع حجم الملفات أكبر من 4MB", "Files are larger than 4MB in total"));
        startTransition(() => action(data));
      }}
    >
      <input type="hidden" name="type" value="HTML" />
      <label className="block"><T ar="ملف الأداة (HTML)" en="Tool file (HTML)" /> {tool?.html && <T ar="(اتركه فارغاً للإبقاء على الحالي)" en="(leave empty to keep the current file)" />}
        <input type="file" name="htmlFile" accept=".html,text/html" required={!tool?.html} className={field} />
      </label>
      <label className="block"><T ar="العنوان" en="Title" />
        <input name="title" required defaultValue={tool?.title} className={field} />
      </label>
      <label className="block"><T ar="الرابط المختصر (بالإنجليزية)" en="Short link (English)" />
        <input name="slug" dir="ltr" placeholder="moon-phases" defaultValue={tool?.slug} className={field} />
      </label>
      <label className="block"><T ar="التصنيف" en="Category" />
        <input name="category" required defaultValue={tool?.category} className={field} />
      </label>
      <label className="block"><T ar="وصف قصير" en="Short description" />
        <textarea name="summary" required rows={2} defaultValue={tool?.summary} className={field} />
      </label>
      <label className="block"><T ar="التفاصيل" en="Details" />
        <textarea name="details" rows={6} defaultValue={tool?.details} className={field} />
      </label>
      <label className="block"><T ar="صورة" en="Image" />
        <input type="file" name="image" accept="image/png,image/jpeg,image/webp" className={field} />
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="published" defaultChecked={tool?.published} />
        <T ar="منشورة" en="Published" />
      </label>
      {error && <p role="alert" className="text-red-600"><Err text={error} /></p>}
      <button disabled={pending} className="rounded btn-solid px-6 py-2 text-white disabled:opacity-50">
        {pending ? <T ar="جارٍ الحفظ..." en="Saving..." /> : <T ar="حفظ" en="Save" />}
      </button>
    </form>
  );
}
