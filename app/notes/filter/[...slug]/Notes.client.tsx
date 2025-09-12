"use client";

import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

import css from "./NotesPage.module.css";

import SearchBox from "@/components/SearchBox/SearchBox";
import Pagination from "@/components//Pagination/Pagination";
import NoteList from "@/components/NoteList/NoteList";
import Modal from "@/components/Modal/Modal";
import NoteForm from "@/components/NoteForm/NoteForm";

import { fetchNotes } from "@/lib/api";

interface NoteClientProps {
  filter?: string;
}

export default function NotesClient({ filter }: NoteClientProps) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isModalOpened, setIsModalOpened] = useState(false);
  const { data } = useQuery({
    queryKey: ["notes", { query, page, tag: filter }],
    queryFn: () => fetchNotes({ query, page, tag: filter }),
    placeholderData: keepPreviousData,
  });

  function onClose() {
    setIsModalOpened(false);
  }

  const totalPages = data?.totalPages ?? 0;

  const handleChange = useDebouncedCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setQuery(event.target.value);
      setPage(1);
    },
    1000
  );
  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox query={query} handleChange={handleChange} />
        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            page={page - 1}
            onPageChange={(nextZeroBased) => setPage(nextZeroBased + 1)}
          />
        )}
        <button className={css.button} onClick={() => setIsModalOpened(true)}>
          Create note +
        </button>
      </header>
      {data && <NoteList notes={data.notes}></NoteList>}
      {isModalOpened && (
        <Modal onClose={onClose}>
          <NoteForm onClose={onClose}></NoteForm>
        </Modal>
      )}
    </div>
  );
}
