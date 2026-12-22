"use client";

export default function DeleteButton({ action }: { action: () => Promise<void> }) {
  return (
    <form action={action} onSubmit={(e) => { if (!confirm("حذف هذه الأداة نهائياً؟")) e.preventDefault(); }}>
      <button className="text-red-600">حذف</button>
    </form>
  );
}
