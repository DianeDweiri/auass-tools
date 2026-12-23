"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function LoginPage() {
  const [error, action, pending] = useActionState(login, "");

  return (
    <main dir="rtl" className="mx-auto max-w-sm px-4 py-24">
      <h1 className="mb-6 text-2xl font-bold">دخول لوحة الإدارة</h1>
      <form action={action} className="space-y-4">
        <label className="block">
          اسم المستخدم
          <input type="text" name="username" required autoComplete="username"
            className="mt-1 w-full rounded border p-2" />
        </label>
        <label className="block">
          كلمة المرور
          <input type="password" name="password" required
            className="mt-1 w-full rounded border p-2" />
        </label>
        {error && <p role="alert" className="text-red-600">{error}</p>}
        <button disabled={pending}
          className="w-full rounded btn-solid p-2 text-white disabled:opacity-50">
          دخول
        </button>
      </form>
    </main>
  );
}
