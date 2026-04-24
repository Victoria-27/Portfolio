import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Victoria Abioye — Frontend Developer for African Businesses",
  description:
    "Lagos-based frontend developer with 6 years of experience building web applications for businesses across Africa. React, Angular, Next.js specialist.",
  keywords: [
    "frontend developer",
    "React developer Nigeria",
    "Angular developer Lagos",
    "web developer Africa",
    "Victoria Abioye",
  ],
  openGraph: {
    title: "Victoria Abioye — Frontend Developer for African Businesses",
    description:
      "Lagos-based frontend developer with 6 years of experience building web applications for businesses across Africa.",
    type: "website",
    url: "https://victoriaabioye.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
