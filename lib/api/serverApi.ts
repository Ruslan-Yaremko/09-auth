
import { cookies } from "next/headers";
import type { AxiosResponse } from "axios";

import api from "./api";
import type { Note } from "@/types/note";
import type { FetchNotesResponse } from "@/types/api";
import type { User } from "@/types/user";

export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
  tag?: string;
}

async function getCookieHeader(): Promise<string> {
  const cookieStore = await cookies();
  return cookieStore.toString();
}

export async function fetchNotes(
  params: FetchNotesParams = {},
): Promise<FetchNotesResponse> {
  const cookieHeader = await getCookieHeader();

  const { data } = await api.get<FetchNotesResponse>("/notes", {
    params: {
      page: params.page ?? 1,
      perPage: params.perPage ?? 12,
      search: params.search ?? "",
      ...(params.tag && params.tag !== "all"
        ? { tag: params.tag }
        : {}),
    },
    headers: {
      Cookie: cookieHeader,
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
  const cookieHeader = await getCookieHeader();

  const { data } = await api.get<Note>(`/notes/${id}`, {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return data;
}

export async function checkSession(
  cookieHeader?: string,
): Promise<AxiosResponse> {
  const headers = cookieHeader
    ? { Cookie: cookieHeader }
    : { Cookie: await getCookieHeader() };

  return api.get("/auth/session", { headers });
}

export async function getMe(): Promise<User> {
  const cookieHeader = await getCookieHeader();

  const { data } = await api.get<User>("/users/me", {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return data;
}