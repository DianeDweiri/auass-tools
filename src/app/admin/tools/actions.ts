"use server";

import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

const IMAGES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};

async function removeImage(url?: string | null) {
  if (url) await db.image.deleteMany({ where: { name: url.split("/").pop()! } });
}

export async function uploadPart(key: string, index: number, form: FormData) {
  await requireAdmin();
  const part = form.get("part") as Blob;
  if (!/^[a-f0-9-]{36}$/.test(key) || index < 0 || index > 16 || part.size > 2_000_000) throw new Error("bad part");
  if (index === 0) await db.image.deleteMany({ where: { name: { startsWith: "chunk-" } } });
  await db.image.create({ data: { name: `chunk-${key}-${String(index).padStart(2, "0")}`, data: new Uint8Array(await part.arrayBuffer()) } });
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
  const key = text("htmlKey");
  if (type === "HTML") {
    if (/^[a-f0-9-]{36}$/.test(key)) {
      const where = { name: { startsWith: `chunk-${key}-` } };
      const parts = await db.image.findMany({ where, orderBy: { name: "asc" } });
      const whole = Buffer.concat(parts.map((p) => Buffer.from(p.data)));
      await db.image.deleteMany({ where });
      if (whole.length > 32_505_856) return "ملف HTML أكبر من 31MB";
      if (whole.length) html = whole.toString("utf8");
    }
    if (!html) return "ارفع ملف HTML";
  }

  const image = form.get("image") as File | null;
  if (image?.size) {
    if (!IMAGES[image.type]) return "الصورة يجب أن تكون PNG أو JPG أو WEBP";
    if (image.size > 1_000_000) return "الصورة أكبر من 1MB";
  }

  if (await db.tool.findFirst({ where: { slug, NOT: { id: id ?? "" } }, select: { id: true } })) {
    return "الرابط المختصر مستخدم لأداة أخرى";
  }

  let imageUrl = old?.imageUrl ?? null;
  if (image?.size) {
    const name = `${randomUUID()}.${IMAGES[image.type]}`;
    await db.image.create({ data: { name, data: new Uint8Array(await image.arrayBuffer()) } });
    imageUrl = `/uploads/${name}`;
  }

  const data = {
    title, summary, category, slug, type, imageUrl,
    details: text("details"),
    url: type === "LINK" ? url : null,
    html: type === "HTML" ? html : null,
    published: form.get("published") === "on",
  };

  if (id) await db.tool.update({ where: { id }, data, select: { id: true } });
  else await db.tool.create({ data, select: { id: true } });

  if (image?.size) await removeImage(old?.imageUrl);
  revalidatePath("/", "layout");
  redirect("/admin");
}

export async function togglePublish(id: string) {
  await requireAdmin();
  const tool = await db.tool.findUnique({ where: { id }, select: { published: true } });
  if (tool) await db.tool.update({ where: { id }, data: { published: !tool.published }, select: { id: true } });
  revalidatePath("/", "layout");
}

export async function deleteTool(id: string) {
  await requireAdmin();
  const tool = await db.tool.delete({ where: { id }, select: { imageUrl: true } });
  await removeImage(tool.imageUrl);
  revalidatePath("/", "layout");
}
