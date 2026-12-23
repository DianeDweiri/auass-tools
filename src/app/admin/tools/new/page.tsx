import { T } from "../../lang";
import { requireAdmin } from "@/lib/auth";
import { saveTool } from "../actions";
import ToolForm from "../ToolForm";

export default async function NewTool() {
  await requireAdmin();
  return (
    <main dir="rtl" className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold"><T ar="أداة جديدة" en="New tool" /></h1>
      <ToolForm save={saveTool.bind(null, null)} />
    </main>
  );
}
