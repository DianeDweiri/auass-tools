"use server";

import { randomUUID } from "crypto";
import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

const DIR = path.join(process.cwd(), "uploads");
const IMAGES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};

async function removeImage(url?: string | null) {
  if (url) await unlink(path.join(DIR, path.basename(url))).catch(() => {});
}

export async function saveTool(id: string | null, _: string, form: FormData) {
  await requireAdmin();
  const text = (k: string) => String(form.get(k) ?? "").trim();

  const title = text("title");
  const summary = text("summary");
  const category = text("category");
  const type = text("type") === "HTML" ? "HTML" : "LINK";
  const slug = text("slug").toLowerCase() || `tool-${randomUUID().slice(0, 8)}`;

  if (!title || !summary || !category) return "العنوان والوصف والتصنيف مطلوبة";
  if (!/^[a-z0-9-]+$/.test(slug)) return "الرابط المختصر: حروف إنجليزية وأرقام وشرطات فقط";

  const old = id ? await db.tool.findUnique({ where: { id } }) : null;
  if (id && !old) return "الأداة غير موجودة";

  const url = text("url");
  if (type === "LINK" && !/^https?:\/\//i.test(url)) return "أدخل رابطاً يبدأ بـ https://";

  let html = old?.html ?? null;
  const htmlFile = form.get("htmlFile") as File | null;
  if (type === "HTML") {
    if (htmlFile?.size) {
      if (htmlFile.size > 1_000_000) return "ملف HTML أكبر من 1MB";
      html = await htmlFile.text();
    }
    if (!html) return "ارفع ملف HTML";
  }

  const image = form.get("image") as File | null;
  if (image?.size) {
    if (!IMAGES[image.type]) return "الصورة يجب أن تكون PNG أو JPG أو WEBP";
    if (image.size > 1_500_000) return "الصورة أكبر من 1.5MB";
  }

  if (await db.tool.findFirst({ where: { slug, NOT: { id: id ?? "" } } })) {
    return "الرابط المختصر مستخدم لأداة أخرى";
  }

  let imageUrl = old?.imageUrl ?? null;
  if (image?.size) {
    const name = `${randomUUID()}.${IMAGES[image.type]}`;
    await mkdir(DIR, { recursive: true });
    await writeFile(path.join(DIR, name), Buffer.from(await image.arrayBuffer()));
    imageUrl = `/uploads/${name}`;
  }

  const data = {
    title, summary, category, slug, type, imageUrl,
    details: text("details"),
    url: type === "LINK" ? url : null,
    html: type === "HTML" ? html : null,
    published: form.get("published") === "on",
  };

  if (id) await db.tool.update({ where: { id }, data });
  else await db.tool.create({ data });

  if (image?.size) await removeImage(old?.imageUrl);
  revalidatePath("/", "layout");
  redirect("/admin");
}

export async function togglePublish(id: string) {
  await requireAdmin();
  const tool = await db.tool.findUnique({ where: { id } });
  if (tool) await db.tool.update({ where: { id }, data: { published: !tool.published } });
  revalidatePath("/", "layout");
}

export async function deleteTool(id: string) {
  await requireAdmin();
  const tool = await db.tool.delete({ where: { id } });
  await removeImage(tool.imageUrl);
  revalidatePath("/", "layout");
}
