import type { Invitation } from "@/app/_data/types";

interface InvitationCardProps {
  invitation: Invitation;
}

export default function InvitationCard({ invitation }: InvitationCardProps) {
  return (
    <div className="mb-[22px] flex items-center gap-[14px] rounded-[16px] border-[1.5px] border-[#EADFD0] bg-white p-[14px_16px]">
      <span
        className="flex h-[44px] w-[44px] flex-none items-center justify-center rounded-full font-display text-[19px] leading-[normal] font-semibold"
        style={{
          background: invitation.avatarColor,
          color: invitation.avatarTextColor,
        }}
      >
        {invitation.initial}
      </span>
      <span className="min-w-0">
        <span className="block text-[13px] leading-[normal] text-[#94887B]">
          Te invitaron a seguir a
        </span>
        <span className="block font-display text-[17px] leading-[normal] font-semibold text-[#3F362E]">
          {invitation.childName} · Sala {invitation.room}
        </span>
      </span>
    </div>
  );
}
