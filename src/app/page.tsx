import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center px-6 py-16 sm:items-center sm:px-8 sm:py-20">
      <main className="flex w-full max-w-md flex-col items-center">
        <ProfileHeader profile={profile} />

        <ul className="mt-12 flex w-full flex-col gap-5">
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
