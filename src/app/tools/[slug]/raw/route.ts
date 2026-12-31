import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

// Sandboxed tools cannot use browser storage, so give them a temporary one in memory.
const SHIM = `<script>try{window.localStorage.length}catch(e){var m=new Map();Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:function(k){return m.has(k)?m.get(k):null},setItem:function(k,v){m.set(k,String(v))},removeItem:function(k){m.delete(k)},clear:function(){m.clear()}}})}</script>`;

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = await db.tool.findFirst({ where: { slug, published: true }, select: { html: true } });
  if (!tool?.html) return new Response("Not found", { status: 404 });

  const page = /<head[^>]*>/i.test(tool.html)
    ? tool.html.replace(/<head[^>]*>/i, (head) => head + SHIM)
    : SHIM + tool.html;
  const bytes = new TextEncoder().encode(page);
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
