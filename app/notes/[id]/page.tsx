import { Metadata } from "next";
import NoteDetailsClient from "./NoteDetails.client";

export const metadata: Metadata = {
  title: "Note's details",
  description: "Note's details page",
};

export default async function NoteDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <NoteDetailsClient id={id} />;
}
