import type { Metadata } from "next"
import { Roboto } from "next/font/google"
import "./css/globals.css"
import AuthProvider from "./provider/AuthProvider"

export const metadata: Metadata = {
  title: "Laxora",
  description: "Seamless Learning, Limitless Possibilities.",
  keywords: ["School", "Education", "school management"],
}
const roboto = Roboto({
  variable: "--font-roboto",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body className={`${roboto.variable}  antialiased min-h-screen `}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
