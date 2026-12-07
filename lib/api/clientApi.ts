import api from "./api";
import type { Note, NoteFormValues } from "@/types/note";
import type { FetchNotesResponse } from "@/types/api";

export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
  tag?: string;
}

export async function fetchNotes(
  params: FetchNotesParams = {},
): Promise<FetchNotesResponse> {
  const { data } = await api.get<FetchNotesResponse>("/notes", {
    params: {
      page: params.page ?? 1,
      perPage: params.perPage ?? 12,
      search: params.search ?? "",
      ...(params.tag && params.tag !== "all"
        ? { tag: params.tag }
        : {}),
    },
  });

  return data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const { data } = await api.get<Note>(`/notes/${id}`);
  return data;
}

export async function createNote(
  note: NoteFormValues,
): Promise<Note> {
  const { data } = await api.post<Note>("/notes", note);
  return data;
}

export async function deleteNote(id: string): Promise<Note> {
  const { data } = await api.delete<Note>(`/notes/${id}`);
  return data;
}

export async function getMe() {
  const { data } = await api.get("/users/me");
  return data;
}

export async function updateMe(username: string) {
  const { data } = await api.patch("/users/me", { username });
  return data;
}

export async function register(
  username: string,
  email: string,
  password: string,
) {
  const { data } = await api.post("/auth/register", {
    username,
    email,
    password,
  });
  return data;
}

export async function login(email: string, password: string) {
  const { data } = await api.post("/auth/login", {
    email,
    password,
  });
  return data;
}

export async function logout() {
  const { data } = await api.post("/auth/logout");
  return data;
}

export async function checkSession() {
  const { data } = await api.get("/auth/session");
  return data;
}