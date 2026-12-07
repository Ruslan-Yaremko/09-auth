import type { AxiosResponse } from "axios";
import api from "./api";
import type { Note, NoteFormValues } from "@/types/note";
import type { FetchNotesResponse } from "@/types/api";
import type { User } from "@/types/user";

export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
  tag?: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface UpdateUserParams {
  username: string;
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

export async function getMe(): Promise<User> {
  const { data } = await api.get<User>("/users/me");
  return data;
}

export async function updateMe(
  params: UpdateUserParams,
): Promise<User> {
  const { data } = await api.patch<User>("/users/me", params);
  return data;
}

export async function register(
  credentials: AuthCredentials,
): Promise<unknown> {
  const { data } = await api.post("/auth/register", credentials);
  return data;
}

export async function login(
  credentials: AuthCredentials,
): Promise<User> {
  const { data } = await api.post<User>("/auth/login", credentials);
  return data;
}
export async function logout(): Promise<unknown> {
  const { data } = await api.post("/auth/logout");
  return data;
}

export async function checkSession(): Promise<AxiosResponse> {
  return api.get("/auth/session");
}