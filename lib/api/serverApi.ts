import "server-only";

import { cookies } from "next/headers";
import axios from "axios";

import type { Note } from "@/types/note";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api`;

async function getServerApi() {
  const cookieStore = await cookies();

  return axios.create({
    baseURL: API_URL,
    headers: {
      Cookie: cookieStore.toString(),
    },
    withCredentials: true,
  });
}

export async function fetchNotesServer() {
  const api = await getServerApi();
  const { data } = await api.get("/notes");
  return data;
}

export async function fetchNoteByIdServer(
  id: string,
): Promise<Note> {
  const api = await getServerApi();
  const { data } = await api.get<Note>(`/notes/${id}`);
  return data;
}

export async function checkSession() {
  const api = await getServerApi();
  const { data } = await api.get("/auth/session");
  return data;
}

export async function getMe() {
  const api = await getServerApi();
  const { data } = await api.get("/users/me");
  return data;
}