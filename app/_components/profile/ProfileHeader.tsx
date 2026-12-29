import Link from "next/link";
import type { Child } from "@/app/_data/types";

interface ProfileHeaderProps {
  child: Child;
}

export default function ProfileHeader({ child }: ProfileHeaderProps) {
  return (
    <div className="flex items-center gap-[18px]">
      <span
        className="flex h-[84px] w-[84px] flex-none items-center justify-center rounded-full font-display text-[34px] leading-[normal] font-semibold"
        style={{
          background: child.avatarColor,
          color: child.avatarTextColor,
        }}
      >
        {child.initial}
      </span>
      <div className="min-w-0 flex-1">
        <h1 className="m-0 font-display text-[28px] leading-[normal] font-semibold text-ink">
          {child.name}
        </h1>
        <p className="mt-[3px] mb-0 text-[15px] leading-[normal] text-muted-strong">
          {child.age} · Sala {child.room}
        </p>
      </div>
      <Link
        href="/kids/new"
        className="flex-none rounded-[12px] border-[1.5px] border-line bg-surface px-4 py-[9px] text-[14px] leading-[normal] font-bold text-[#6E6359]"
      >
        Editar
      </Link>
    </div>
  );
}
