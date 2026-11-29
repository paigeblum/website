import { redirect } from "next/navigation";

// The portfolio is the main site. The old homepage sections are still in
// /components (Hero, About, Projects, Art, Contact) if they are wanted again.
export default function Home() {
  redirect("/portfolio");
}
