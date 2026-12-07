"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { getMe, updateMe } from "@/lib/api/clientApi";
import useAuthStore from "@/lib/store/authStore";
import type { User } from "@/types/user";

export default function EditProfilePage() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  const [user, setUserData] = useState<User | null>(null);
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getMe()
      .then((currentUser: User) => {
        setUserData(currentUser);
        setUsername(currentUser.username);
      })
      .catch(() => setError("Could not load profile."))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSaving(true);

    try {
      const updatedUser = await updateMe({ username });
      setUser(updatedUser);
      router.push("/profile");
      router.refresh();
    } catch {
      setError("Could not update profile.");
    } finally {
      setIsSaving(false);
    }
  }

  if (loading) return <p>Loading...</p>;

  if (!user) {
    return (
      <main>
        <p>{error || "Could not load profile."}</p>
        <button type="button" onClick={() => router.back()}>
          Cancel
        </button>
      </main>
    );
  }

  return (
    <main>
      <h1>Edit profile</h1>

      <div>
        <Image
          src={user.avatar || "/default-avatar.png"}
          alt="User avatar"
          width={100}
          height={100}
        />
      </div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={user.email}
          readOnly
        />

        <label htmlFor="username">Username</label>
        <input
          id="username"
          name="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save changes"}
        </button>

        <button type="button" onClick={() => router.back()}>
          Cancel
        </button>
      </form>
    </main>
  );
}