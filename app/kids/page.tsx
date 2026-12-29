import ChildCard from "@/app/_components/kids/ChildCard";
import ChildrenPageHeader from "@/app/_components/kids/ChildrenPageHeader";
import ChildrenSearch from "@/app/_components/kids/ChildrenSearch";
import RoomSectionHeader from "@/app/_components/kids/RoomSectionHeader";
import Sidebar from "@/app/_components/shared/Sidebar";
import { children, classroom, currentUser } from "@/app/_data/mock";

export default function KidsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas lg:flex-row">
      <Sidebar
        currentUser={currentUser}
        classroom={classroom}
        activeItem="/kids"
      />
      <main className="min-w-0 flex-1 lg:h-screen lg:overflow-y-auto">
        <div className="mx-auto w-full max-w-[880px] px-4 pt-6 pb-20 sm:px-6 lg:px-10 lg:pt-[34px] lg:pb-20">
          <ChildrenPageHeader />
          <ChildrenSearch />
          <RoomSectionHeader
            roomLabel={classroom.name.toUpperCase()}
            childrenCount={children.length}
          />
          <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
            {children.map((child) => (
              <ChildCard key={child.id} child={child} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
