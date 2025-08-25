import "./globals.css"

export const metadata = {
  title: "Next.js + Tailwind",
  description: "Setup with Tailwind CSS in Next.js App Router",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        {children}
      </body>
    </html>
  )
}
