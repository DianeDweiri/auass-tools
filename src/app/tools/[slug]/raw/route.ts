import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = await db.tool.findFirst({ where: { slug, published: true }, select: { html: true } });
  if (!tool?.html) return new Response("Not found", { status: 404 });

  const bytes = new TextEncoder().encode(tool.html);
  let at = 0;
  const stream = new ReadableStream({
    pull(c) {
      c.enqueue(bytes.subarray(at, (at += 65536)));
      if (at >= bytes.length) c.close();
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "sandbox allow-scripts",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
}
