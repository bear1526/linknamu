import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-b from-white to-orange-100 p-1.5 shadow-[0_20px_40px_-12px_rgba(154,82,40,0.35),0_4px_10px_-2px_rgba(154,82,40,0.12)]">
        <Image
          src={profile.imageUrl}
          alt={`${profile.name} 프로필 사진`}
          width={144}
          height={144}
          priority
          className="h-32 w-32 rounded-full object-cover object-top sm:h-36 sm:w-36"
        />
      </div>
      <h1 className="mt-7 text-[1.75rem] leading-tight font-bold tracking-tight text-stone-800">
        {profile.name}
      </h1>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-balance break-keep text-stone-600">
        {profile.bio}
      </p>
    </header>
  );
}
