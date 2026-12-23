"use client";

export default function FullscreenButton() {
  return (
    <button type="button" className="btn-ghost" style={{ marginBottom: 12, cursor: "pointer" }}
      onClick={() => document.querySelector("iframe")?.requestFullscreen?.()}>
      ⛶ ملء الشاشة
    </button>
  );
}
