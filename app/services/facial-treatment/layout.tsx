import type { ReactNode } from "react"
import { serviceMetadata } from "@/lib/seo"

export const metadata = serviceMetadata(
  "Facial Treatment in Accra and Kumasi",
  "Book a 40-minute facial treatment at Bunny Massage Spa in Accra or Kumasi for ₵300. Contact us to confirm location availability.",
  "/services/facial-treatment",
)

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
