
export interface Note {
 _id: string;
  title: string;
  content: string;
  tag: string;
  createdAt: string;
  updatedAt: string;
}

export interface NoteFormValues {
  title: string;
  content: string;
  tag: string;
}

export type NoteTag =
  | "Todo"
  | "Work"
  | "Personal"
  | "Meeting"
  | "Shopping";

  export interface CreateNoteRequest {
  title: string;
  content: string;
  tag: NoteTag;
}