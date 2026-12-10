import type { Metadata } from "next";
import Invitation from "../components/Invitation";
import { invitation } from "../data";
import { guestFromSegment } from "../guest";

type Props = { params: Promise<{ guest: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guest = guestFromSegment((await params).guest);
  const couple = `${invitation.bride} & ${invitation.groom}`;
  return {
    title: guest ? `${couple} — Invitation for ${guest}` : `${couple} — Wedding Invitation`,
    robots: { index: false },
  };
}

export default async function GuestPage({ params }: Props) {
  const guest = guestFromSegment((await params).guest);
  return (
    <>
      <h1 className="sr-only">
        {invitation.bride} &amp; {invitation.groom} wedding invitation{guest ? ` for ${guest}` : ""}
      </h1>
      <Invitation guest={guest || undefined} />
    </>
  );
}
