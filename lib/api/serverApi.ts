
import "server-only";

import { cookies } from "next/headers";
import axios, { type AxiosResponse } from "axios";

import type { Note } from "@/types/note";
import type { FetchNotesResponse } from "@/types/api";
import type { User } from "@/types/user";

export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
  tag?: string;
}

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

export async function fetchNotes(
  params: FetchNotesParams = {},
): Promise<FetchNotesResponse> {
  const api = await getServerApi();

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

export async function fetchNotesServer(
  params: FetchNotesParams = {},
): Promise<FetchNotesResponse> {
  return fetchNotes(params);
}

export async function fetchNoteByIdServer(
  id: string,
): Promise<Note> {
  const api = await getServerApi();
  const { data } = await api.get<Note>(`/notes/${id}`);
  return data;
}

export async function checkSession(): Promise<AxiosResponse> {
  const api = await getServerApi();
  return api.get("/auth/session");
}

export async function getMe(): Promise<User> {
  const api = await getServerApi();
  const { data } = await api.get<User>("/users/me");
  return data;
}