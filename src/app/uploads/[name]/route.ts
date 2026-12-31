import { db } from "@/lib/db";

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!/^[a-f0-9-]+\.(png|jpg|webp)$/.test(name)) return new Response(null, { status: 404 });

  try {
    const file = await db.image.findUnique({ where: { name } });
    if (!file) return new Response(null, { status: 404 });
    const ext = name.split(".")[1];
    return new Response(new Uint8Array(file.data), {
      headers: { "Content-Type": `image/${ext === "jpg" ? "jpeg" : ext}`, "Cache-Control": "public, max-age=31536000, immutable" },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
