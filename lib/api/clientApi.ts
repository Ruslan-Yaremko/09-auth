import api from './api';
import type { Note } from '@/types/note';
import type { User } from '@/types/user';

interface AuthRequest {
  email: string;
  password: string;
}

interface CreateNoteRequest {
  title: string;
  content: string;
  tag: Note['tag'];
}

interface FetchNotesParams {
  search?: string;
  page?: number;
  perPage?: number;
  tag?: string;
}

interface UpdateUserRequest {
  username: string;
}

// Notes

export async function fetchNotes(params?: FetchNotesParams) {
  const { data } = await api.get<Note[]>('/notes', { params });
  return data;
}

export async function fetchNoteById(id: string) {
  const { data } = await api.get<Note>(`/notes/${id}`);
  return data;
}

export async function createNote(note: CreateNoteRequest) {
  const { data } = await api.post<Note>('/notes', note);
  return data;
}

export async function deleteNote(id: string) {
  const { data } = await api.delete<Note>(`/notes/${id}`);
  return data;
}

// Authentication

export async function register(credentials: AuthRequest) {
  const { data } = await api.post<User>('/auth/register', credentials);
  return data;
}

export async function login(credentials: AuthRequest) {
  const { data } = await api.post<User>('/auth/login', credentials);
  return data;
}

export async function logout() {
  const { data } = await api.post('/auth/logout');
  return data;
}

export async function checkSession() {
  const { data } = await api.get<User | null>('/auth/session');
  return data;
}

// User

export async function getMe() {
  const { data } = await api.get<User>('/users/me');
  return data;
}

export async function updateMe(userData: UpdateUserRequest) {
  const { data } = await api.patch<User>('/users/me', userData);
  return data;
}