import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getMe } from "@/lib/api/serverApi";

export const metadata: Metadata = {
  title: "Profile | NoteHub",
  description: "Your NoteHub profile",
};

export default async function ProfilePage() {
  const user = await getMe();

  return (
    <main>
      <h1>Profile</h1>

      <Image
        src={user.avatar || "/default-avatar.png"}
        alt="User avatar"
        width={120}
        height={120}
      />

      <p>Username: {user.username}</p>
      <p>Email: {user.email}</p>

      <Link href="/profile/edit">Edit profile</Link>
    </main>
  );
}