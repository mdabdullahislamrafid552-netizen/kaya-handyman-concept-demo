import React from "react";

interface StarburstEyebrowProps {
  text: string;
  light?: boolean;
}

export function StarburstEyebrow({ text, light = false }: StarburstEyebrowProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] ${
        light ? "text-white/85" : "text-[#686866]"
      }`}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M8 1V4M8 12V15M1 8H4M12 8H15M3.05 3.05L5.17 5.17M10.83 10.83L12.95 12.95M12.95 3.05L10.83 5.17M5.17 10.83L3.05 12.95"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span>{text}</span>
    </div>
  );
}
