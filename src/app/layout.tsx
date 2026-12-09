// layout.tsx
import "./globals.css"
import Navigation from "../components/navigation"
import Footer from "../components/footer"
import SiteLayout from "../components/SiteLayout"
import { Metadata } from "next"
// import { Poppins } from "next/font/google"

// // ✅ Import font with options
// const poppins = Poppins({
//   subsets: ["latin"],
//   weight: ["400", "600", "700"],
//   display: "swap",
// })

export const metadata: Metadata = {
  title: "Swami Vivekanand College of Pharmacy",
  description:
    "Fostering Future Healthcare Professionals Through Excellence in Pharmacy Education",
  icons: {
    icon: "/favicon.ico",
  },  
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="scroll-smooth overflow-x-hidden">
      <body className="max-w-full">
        <SiteLayout header={<Navigation />} footer={<Footer />}>
          {children}
        </SiteLayout>
      </body>
    </html>
  )
}
