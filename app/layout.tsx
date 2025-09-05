import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "NeckRelief™ - Smart Heated Neck Massager | Say Goodbye to Neck Pain",
  description: "Experience instant relief from neck pain with NeckRelief™. The smart heated neck massager trusted by thousands. Heat therapy + massage in one portable device. 30-day guarantee.",
  keywords: "neck massager, neck pain relief, heated massager, portable massager, neck therapy, stress relief",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
