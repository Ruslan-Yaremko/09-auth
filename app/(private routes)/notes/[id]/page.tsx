import { fetchNoteById } from "@/lib/api/serverApi";
import Link from "next/link";
import css from "./NoteDetailsPage.module.css";

interface NoteDetailsProps {
  params: Promise<{ id: string }>;
}

export default async function NoteDetailsPage({
  params,
}: NoteDetailsProps) {
  const { id } = await params;
  const note = await fetchNoteById(id);

  return (
    <main className={css.mainContent}>
      <div className={css.note}>
        <h1>{note.title}</h1>
        <p>{note.content}</p>
        <span>{note.tag}</span>
      </div>

      <Link href="/notes">Back to notes</Link>
    </main>
  );
}