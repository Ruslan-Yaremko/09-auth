import { fetchNotes } from "@/lib/api/serverApi";
import Link from "next/link";

interface FilterSlugProps {
  params: Promise<{ slug: string[] }>;
}

export default async function FilterSlugPage({
  params,
}: FilterSlugProps) {
  const { slug } = await params;
  const tag = slug[0];

  const notes = await fetchNotes({
    page: 1,
    perPage: 12,
    tag,
  });

  return (
    <main>
      <h1>Notes: {tag}</h1>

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