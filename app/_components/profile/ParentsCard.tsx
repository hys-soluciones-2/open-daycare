import Link from "next/link";
import type { Parent, ParentStatus } from "@/app/_data/types";

interface ParentsCardProps {
  parents: Parent[];
}

function PlusIcon() {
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
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

const statusBadge: Record<
  ParentStatus,
  { label: string; className: string }
> = {
  active: { label: "ACTIVA", className: "bg-[#CFEBD8] text-[#3E9B6C]" },
  pending: { label: "PENDIENTE", className: "bg-[#F7E7A6] text-[#9A7B1E]" },
};

export default function ParentsCard({ parents }: ParentsCardProps) {
  return (
    <div className="rounded-[16px] border border-line bg-surface px-[18px] py-4">
      <div className="mb-[14px] text-[12.5px] leading-[normal] font-extrabold tracking-[0.8px] text-[#8A7C6D]">
        PADRES VINCULADOS
      </div>
      <div className="flex flex-col gap-[14px]">
        {parents.map((parent) => {
          const badge = statusBadge[parent.status];
          return (
            <div key={parent.id} className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 flex-none items-center justify-center rounded-full font-display text-[16px] leading-[normal] font-semibold text-white"
                style={{ background: parent.avatarColor }}
              >
                {parent.initial}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14.5px] leading-[normal] font-extrabold text-ink">
                  {parent.name}
                </span>
                <span className="block truncate text-[12.5px] leading-[normal] text-muted">
                  {parent.relationLabel}
                </span>
              </span>
              <span
                className={`flex-none rounded-full px-[9px] py-1 text-[10.5px] leading-[normal] font-extrabold ${badge.className}`}
              >
                {badge.label}
              </span>
            </div>
          );
        })}

        <Link href="/link-parent" className="flex items-center gap-3 pt-2">
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border-[1.5px] border-dashed border-[#D8CBBA] text-[#B0A290]">
            <PlusIcon />
          </span>
          <span className="text-[14.5px] leading-[normal] font-extrabold text-[#C5503A]">
            Vincular otro padre
          </span>
        </Link>
      </div>
    </div>
  );
}
