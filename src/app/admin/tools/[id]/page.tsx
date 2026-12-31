import { T } from "../../lang";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { saveTool } from "../actions";
import ToolForm from "../ToolForm";

export default async function EditTool({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const tool = await db.tool.findUnique({ where: { id }, omit: { html: true } });
  if (!tool) notFound();

  return (
    <main dir="rtl" className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold"><T ar="تعديل الأداة" en="Edit tool" /></h1>
      <ToolForm tool={{ ...tool, html: tool.type === "HTML" ? "1" : null }} save={saveTool.bind(null, tool.id)} />
    </main>
  );
}
