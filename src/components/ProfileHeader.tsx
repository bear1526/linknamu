import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={144}
        height={144}
        priority
        className="h-36 w-36rounded-full object-cover ring-4 ring-white shadow-md"
      />
      <h1 className="mt-5 text-2xl font-bold text-zinc-900">{profile.name}</h1>
      <p className="mt-2 text-sm text-zinc-600">{profile.bio}</p>
    </header>
  );
}
