function SearchIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

// Visual-only search box: filtering is out of scope for this spec.
export default function ChildrenSearch() {
  return (
    <div className="mb-[22px] flex items-center gap-[11px] rounded-[14px] border border-line bg-surface px-4 py-3">
      <span className="flex-none text-[#B0A290]">
        <SearchIcon />
      </span>
      <input
        type="text"
        placeholder="Buscar niño…"
        aria-label="Buscar niño"
        className="min-w-0 flex-1 border-none bg-none py-px text-[15px] leading-[normal] text-ink placeholder:text-[#B6A99B] focus:outline-none"
      />
    </div>
  );
}
