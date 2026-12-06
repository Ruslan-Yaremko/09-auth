import { fetchNotes } from "@/lib/api/serverApi";
import Link from "next/link";

interface FilterPageProps {
  searchParams: Promise<{ tag?: string }>;
}

export default async function FilterPage({
  searchParams,
}: FilterPageProps) {
  const { tag } = await searchParams;

  const notes = await fetchNotes({
    page: 1,
    perPage: 12,
    tag,
  });

  return (
    <main>
      <h1>Filtered notes</h1>

      {notes.length === 0 && <p>No notes found</p>}

      <ul>
        {notes.map((note) => (
          <li key={note._id}>
            <Link href={`/notes/${note._id}`}>
              {note.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}