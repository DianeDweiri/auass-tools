import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const tools = await db.tool.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    select: { slug: true, title: true, summary: true, category: true, imageUrl: true },
  });
  return Response.json(tools);
}
