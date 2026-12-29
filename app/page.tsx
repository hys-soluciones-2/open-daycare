import FeedHeader from "@/app/_components/home/FeedHeader";
import ComposerCard from "@/app/_components/home/ComposerCard";
import PostCard from "@/app/_components/home/PostCard";
import SectionTitle from "@/app/_components/home/SectionTitle";
import Sidebar from "@/app/_components/shared/Sidebar";
import { classroom, currentUser, posts } from "@/app/_data/mock";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas lg:flex-row">
      <Sidebar currentUser={currentUser} classroom={classroom} activeItem="/" />
      <main className="min-w-0 flex-1 lg:h-screen lg:overflow-y-auto">
        <div className="mx-auto w-full max-w-[760px] px-4 pt-6 pb-20 sm:px-6 lg:px-10 lg:pt-[34px] lg:pb-20">
          <FeedHeader user={currentUser} classroom={classroom} />
          <ComposerCard user={currentUser} />
          <SectionTitle />
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
