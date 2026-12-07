"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getMe, updateMe } from "@/lib/api/clientApi";
import type { User } from "@/types/user";

export default function EditProfilePage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMe()
      .then((user: User) => setUsername(user.username))
      .catch(() => setError("Could not load profile."))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    try {
      await updateMe(username);
      router.push("/profile");
      router.refresh();
    } catch {
      setError("Could not update profile.");
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <main>
      <h1>Edit profile</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />

        {error && <p role="alert">{error}</p>}

        <button type="submit">Save changes</button>
      </form>
    </main>
  );
}