import { fetchNotes } from "@/lib/api/serverApi";
import Link from "next/link";
import css from "./NotesPage.module.css";

export const metadata = {
  title: "Notes | NoteHub",
  description: "Your personal notes",
};

export default async function NotesPage() {
  const notes = await fetchNotes({ page: 1, perPage: 12 });

  return (
    <main className={css.mainContent}>
      <h1 className={css.title}>My notes</h1>

      <Link href="/notes/action/create">
        Create note
      </Link>

      <ul className={css.notesList}>
        {notes.map((note) => (
          <li key={note._id} className={css.noteItem}>
            <Link href={`/notes/${note._id}`}>
              <h2>{note.title}</h2>
              <p>{note.content}</p>
              <span>{note.tag}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}