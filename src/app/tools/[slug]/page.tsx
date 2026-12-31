import FullscreenButton from "./FullscreenButton";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = await db.tool.findFirst({ where: { slug, published: true }, omit: { html: true } });
  if (!tool) notFound();

  return (
    <main className="wrap py-10">
      <span className="text-[var(--accent)]">{tool.category}</span>
      <h1 className="text-4xl font-bold">{tool.title}</h1>
      <p className="my-4 max-w-2xl text-lg">{tool.summary}</p>
      {tool.type === "LINK" && tool.url && (
        <a href={tool.url} target="_blank" rel="noopener noreferrer" className="btn">افتح الأداة</a>
      )}
      {tool.type === "HTML" && <FullscreenButton />}
      {tool.type === "HTML" && (
        <iframe title={tool.title} src={`/tools/${tool.slug}/raw?v=${tool.updatedAt.getTime()}`} sandbox="allow-scripts" style={{ colorScheme: "light" }}
          className="mt-4 h-[75vh] w-full rounded-lg border bg-white" />
      )}
      {tool.imageUrl && tool.type === "LINK" && (
        <img src={tool.imageUrl} alt="" className="mt-8 w-full max-w-3xl rounded-lg" />
      )}
      {tool.details && <p className="mt-8 max-w-2xl whitespace-pre-line">{tool.details}</p>}
    </main>
  );
}
