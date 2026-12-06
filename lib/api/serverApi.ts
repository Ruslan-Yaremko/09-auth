
import { cookies } from 'next/headers';
import api from './api';
import type { Note } from '@/types/note';

interface FetchNotesParams {
  search?: string;
  page?: number;
  perPage?: number;
  tag?: string;
}

async function getCookieHeader() {
  const cookieStore = await cookies();

  return cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join('; ');
}

export async function fetchNotes(params?: FetchNotesParams) {
  const cookieHeader = await getCookieHeader();

  const { data } = await api.get<Note[]>('/notes', {
    params,
    headers: {
      Cookie: cookieHeader,
    },
  });

  return data;
}

export async function fetchNoteById(id: string) {
  const cookieHeader = await getCookieHeader();

  const { data } = await api.get<Note>(`/notes/${id}`, {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return data;
}

import type { User } from '@/types/user';

export async function checkSession() {
  const cookieHeader = await getCookieHeader();

  const { data } = await api.get<User | null>('/auth/session', {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return data;
}

export async function getMe() {
  const cookieHeader = await getCookieHeader();

  const { data } = await api.get<User>('/users/me', {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return data;
}