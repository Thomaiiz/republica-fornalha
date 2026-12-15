import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "República Fornalha | Desde 2001",
  description:
    "República universitária em Araraquara. Onde o fogo da amizade nunca apaga. Venha morar com a gente e viva os melhores anos da sua vida!",
  keywords: ["república", "universitária", "araraquara", "fornalha", "moradia estudantil"],
  icons: { icon: "/images/fornalha-20-281-29.png" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono&display=swap"
        />
      </head>
      <body className={`font-sans antialiased`}>{children}</body>
    </html>
  )
}
