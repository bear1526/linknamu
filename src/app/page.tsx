import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center bg-gradient-to-b from-emerald-50 to-zinc-100 px-4 py-12 sm:py-20">
      <main className="flex w-full max-w-md flex-col items-center">
        <ProfileHeader profile={profile} />

        <ul className="mt-10 flex w-full flex-col gap-6">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
