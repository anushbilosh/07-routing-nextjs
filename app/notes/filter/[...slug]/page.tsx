import { fetchNotes } from "@/lib/api";
import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
import NotesClient from "@/app/notes/filter/[...slug]/Notes.client";

type Props = {
  params: { slug: string[] };
};

export default async function Notes({ params }: Props) {
  const slug = params.slug;
  const raw = slug?.[0] ?? "all";
  const filter = raw.toLowerCase() === "all" ? undefined : raw;
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ["notes", { page: 1, query: "", tag: filter }],
    queryFn: () => fetchNotes({ page: 1, query: "", tag: filter }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient filter={filter} />
    </HydrationBoundary>
  );
}
