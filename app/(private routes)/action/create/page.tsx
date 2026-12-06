"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createNote } from "@/lib/api/clientApi";
import type { CreateNoteRequest, NoteTag } from "@/types/note";

import css from "./CreateNotePage.module.css";

export default function CreateNotePage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tag, setTag] = useState<NoteTag>("Todo");
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: (note: CreateNoteRequest) => createNote(note),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["notes"],
      });
      router.push("/notes");
    },
    onError: () => {
      setError("Failed to create note");
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    mutation.mutate({ title, content, tag });
  };

  const handleTagChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setTag(event.target.value as NoteTag);
  };

  return (
    <main className={css.mainContent}>
      <h1 className={css.title}>Create note</h1>

      <form onSubmit={handleSubmit} className={css.form}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          required
        />

        <label htmlFor="tag">Tag</label>
        <select id="tag" value={tag} onChange={handleTagChange}>
          <option value="Todo">Todo</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Meeting">Meeting</option>
          <option value="Shopping">Shopping</option>
        </select>

        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Creating..." : "Create"}
        </button>

        {error && <p>{error}</p>}
      </form>
    </main>
  );
}