import Link from "next/link";
import { notFound } from "next/navigation";
import AllergyAlert from "@/app/_components/profile/AllergyAlert";
import BackLink from "@/app/_components/profile/BackLink";
import ParentsCard from "@/app/_components/profile/ParentsCard";
import ProfileHeader from "@/app/_components/profile/ProfileHeader";
import ProfileInfoCard from "@/app/_components/profile/ProfileInfoCard";
import Sidebar from "@/app/_components/shared/Sidebar";
import { classroom, currentUser, getChildById } from "@/app/_data/mock";

function SunIcon() {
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
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

// The whole page depends on the per-request `id`, so there is no useful static
// shell to prerender: let this route block on navigation (Next 16 cacheComponents).
export const instant = false;

interface ChildProfilePageProps {
  params: Promise<{ id: string }>;
}

export default async function ChildProfilePage({
  params,
}: ChildProfilePageProps) {
  const { id } = await params;
  const child = getChildById(id);

  if (!child) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas lg:flex-row">
      <Sidebar
        currentUser={currentUser}
        classroom={classroom}
        activeItem="/kids"
      />
      <main className="min-w-0 flex-1 lg:h-screen lg:overflow-y-auto">
        <div className="mx-auto w-full max-w-[820px] px-4 pt-6 pb-20 sm:px-6 lg:px-10 lg:pt-[34px] lg:pb-20">
          <BackLink />
          <div className="flex flex-wrap items-start gap-[26px]">
            <div className="flex min-w-[300px] flex-1 flex-col gap-[18px]">
              <ProfileHeader child={child} />
              {child.allergiesNote && <AllergyAlert text={child.allergiesNote} />}
              <ProfileInfoCard
                rows={[
                  { label: "Fecha de nacimiento", value: child.birthday },
                  { label: "Sala", value: child.room },
                  { label: "Ingreso", value: child.admission },
                ]}
              />
            </div>
            <div className="flex w-[300px] flex-none flex-col gap-[14px]">
              <Link
                href="/day-summary"
                className="flex w-full items-center justify-center gap-[9px] rounded-[14px] bg-ink p-[13px] text-[15px] leading-[normal] font-extrabold text-white"
              >
                <SunIcon />
                Resumen del día
              </Link>
              <ParentsCard parents={child.parents} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
