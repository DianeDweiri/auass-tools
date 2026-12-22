import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, verifySession } from "./session";

export async function requireAdmin() {
  const store = await cookies();
  if (!(await verifySession(store.get(COOKIE)?.value))) redirect("/admin/login");
}
