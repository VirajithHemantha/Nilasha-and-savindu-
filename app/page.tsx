import Invitation from "./components/Invitation";
import { invitation } from "./data";

export default function Page() {
  return (
    <>
      <h1 className="sr-only">
        {invitation.bride} &amp; {invitation.groom} wedding invitation
      </h1>
      <Invitation />
    </>
  );
}
