interface InfoRow {
  label: string; // "Fecha de nacimiento"
  value: string; // "12 mar 2022"
}

interface ProfileInfoCardProps {
  rows: InfoRow[];
}

export default function ProfileInfoCard({ rows }: ProfileInfoCardProps) {
  return (
    <div className="overflow-hidden rounded-[16px] border border-line bg-surface">
      {rows.map((row, index) => (
        <div
          key={row.label}
          className={`flex items-center justify-between px-[18px] py-[15px] ${
            index < rows.length - 1 ? "border-b border-line-soft" : ""
          }`}
        >
          <span className="text-[14.5px] leading-[normal] text-muted-strong">
            {row.label}
          </span>
          <span className="text-[14.5px] leading-[normal] font-extrabold text-ink">
            {row.value}
          </span>
        </div>
      ))}
    </div>
  );
}
