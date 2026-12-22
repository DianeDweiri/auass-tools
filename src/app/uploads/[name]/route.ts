import { readFile } from "fs/promises";
import path from "path";

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!/^[a-f0-9-]+\.(png|jpg|webp)$/.test(name)) return new Response(null, { status: 404 });

  try {
    const file = await readFile(path.join(process.cwd(), "uploads", name));
    const ext = name.split(".")[1];
    return new Response(new Uint8Array(file), {
      headers: { "Content-Type": `image/${ext === "jpg" ? "jpeg" : ext}` },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
