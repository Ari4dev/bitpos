import { redirect } from "next/navigation"

export default function HomePage() {
  // Redirect to premium login page
  redirect("/login")
}
