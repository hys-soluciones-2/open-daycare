import Link from "next/link";
import type { Child } from "@/app/_data/types";

interface ChildCardProps {
  child: Child;
}

function ChevronIcon() {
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
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function CardBadge({ child }: ChildCardProps) {
  if (child.allergyTag) {
    return (
      <span className="flex-none rounded-full bg-[#FBD8CC] px-[9px] py-[5px] text-[11px] leading-[normal] font-extrabold text-[#D9684A]">
        {child.allergyTag}
      </span>
    );
  }

  if (child.needsParentLink) {
    return (
      <span className="flex-none rounded-full bg-[#F9D2DE] px-[9px] py-[5px] text-[11px] leading-[normal] font-extrabold text-[#C56486]">
        VINCULAR
      </span>
    );
  }

  return (
    <span className="flex-none text-[#CBB89F]">
      <ChevronIcon />
    </span>
  );
}

export default function ChildCard({ child }: ChildCardProps) {
  return (
    <Link
      href={`/kids/${child.id}`}
      className="flex min-w-0 items-center gap-[14px] rounded-[18px] border border-line bg-surface p-4 shadow-[0_4px_14px_-12px_rgba(120,90,60,.5)] transition duration-150 hover:-translate-y-[2px] hover:border-[#F2A78E]"
    >
      <span
        className="flex h-12 w-12 flex-none items-center justify-center rounded-full font-display text-[19px] font-semibold"
        style={{
          background: child.avatarColor,
          color: child.avatarTextColor,
        }}
      >
        {child.initial}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-display text-[16px] leading-[normal] font-semibold text-ink">
          {child.name}
        </span>
        <span className="block truncate text-[13px] leading-[normal] text-muted">
          {child.age} · {child.parentsSummary}
        </span>
      </span>
      <CardBadge child={child} />
    </Link>
  );
}
