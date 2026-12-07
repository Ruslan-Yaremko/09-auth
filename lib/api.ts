export {
  fetchNotes,
  fetchNoteById,
  createNote,
  deleteNote,
  getMe,
  updateMe,
  register,
  login,
  logout,
  checkSession,
} from "@/lib/api/clientApi";

export type { FetchNotesParams } from "@/lib/api/clientApi";