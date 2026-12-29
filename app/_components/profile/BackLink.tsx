import Link from "next/link";

function ChevronLeftIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

export default function BackLink() {
  return (
    <Link
      href="/kids"
      className="mb-5 flex items-center gap-[7px] text-[14px] leading-[normal] font-bold text-muted-strong"
    >
      <ChevronLeftIcon />
      Volver a Niños
    </Link>
  );
}
