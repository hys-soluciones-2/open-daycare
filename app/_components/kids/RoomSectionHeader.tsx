interface RoomSectionHeaderProps {
  roomLabel: string; // "SALA SOLES"
  childrenCount: number; // 8
}

export default function RoomSectionHeader({
  roomLabel,
  childrenCount,
}: RoomSectionHeaderProps) {
  return (
    <div className="mb-[14px] flex items-center gap-3">
      <span className="text-[12.5px] leading-[normal] font-extrabold tracking-[0.8px] text-ink">
        {roomLabel}
      </span>
      <span className="text-[13px] leading-[normal] text-muted">
        {childrenCount} {childrenCount === 1 ? "niño" : "niños"}
      </span>
      <span className="h-px flex-1 bg-[#E7DAC8]" />
    </div>
  );
}
