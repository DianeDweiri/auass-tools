"use server";

import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, signSession } from "@/lib/session";

const hash = (s: string) => createHash("sha256").update(s).digest();

export async function login(_: string, formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const expected = process.env.ADMIN_PASSWORD;
  const username = String(formData.get("username") ?? "").trim();
  const user = process.env.ADMIN_USERNAME;

  if (!expected || !user || !timingSafeEqual(hash(username), hash(user)) || !timingSafeEqual(hash(password), hash(expected))) {
    return "اسم المستخدم أو كلمة المرور غير صحيحة";
  }

  const store = await cookies();
  store.set(COOKIE, await signSession(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
  redirect("/admin");
}

export async function logout() {
  const store = await cookies();
  store.delete(COOKIE);
  redirect("/admin/login");
}
