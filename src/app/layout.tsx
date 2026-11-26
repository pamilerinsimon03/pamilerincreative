import type { Metadata } from 'next';
import './globals.css';
import { ToasterWrapper } from "@/components/toaster-wrapper";
import { ThemeProvider } from '@/components/theme-provider';
import { PageLoaderWrapper } from '@/components/page-loader-wrapper';
import { CursorTrail } from '@/components/cursor-trail';

export const metadata: Metadata = {
  title: "Olaniran Pamilerin | Brand Designer & Video Editor",
  description:
    "Graphic design, brand identity, print production, and video editing portfolio by Olaniran Pamilerin.",
  openGraph: {
    title: "Olaniran Pamilerin | Brand Designer & Video Editor",
    description:
      "Brand systems, social media campaigns, print design, and video storytelling by Olaniran Pamilerin.",
    url: "https://pamilerincreative.vercel.app/",
    siteName: "Pamilerin Creative Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <PageLoaderWrapper>
            {children}
          </PageLoaderWrapper>
          <CursorTrail />
          <ToasterWrapper />
        </ThemeProvider>
      </body>
    </html>
  );
}
