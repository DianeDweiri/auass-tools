"use client";

import { T, L } from "../lang";

export default function DeleteButton({ action }: { action: () => Promise<void> }) {
  return (
    <form action={action} onSubmit={(e) => { if (!confirm(L("حذف هذه الأداة نهائياً؟", "Delete this tool permanently?"))) e.preventDefault(); }}>
      <button className="text-red-600"><T ar="حذف" en="Delete" /></button>
    </form>
  );
}
