import type { Metadata } from "next";
import NextImage from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AnalyticsProvider } from "./(subpages)/analytics/AnalyticsProvider";
import { PageRendered } from "./(subpages)/analytics/PageRendered";
import { EventList } from "./(subpages)/analytics/EventList";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Streaming",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AnalyticsProvider base={performance.now()}>
          <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-blue-200">
            <header className="w-full bg-blue-700 text-white py-5 px-4 shadow-md flex justify-center items-center">
              <h1 className="text-2xl font-bold tracking-wide">
                SSR vs Streaming vs CSR
              </h1>
            </header>
            <div className="w-full h-[300px] relative flex items-center justify-center">
              <NextImage
                src="/banner.jpg"
                alt="banner"
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-full object-cover absolute z-0"
              />
              <nav className="flex flex-col gap-4 w-full max-w-xs relative">
                <a
                  href="/ssr"
                  className="block bg-white rounded-lg shadow px-6 py-4 text-center text-lg font-medium hover:bg-blue-50 transition"
                >
                  Server Side Rendering (SSR)
                </a>
                <a
                  href="/csr"
                  className="block bg-white rounded-lg shadow px-6 py-4 text-center text-lg font-medium hover:bg-blue-50 transition"
                >
                  Client Side Rendering (CSR)
                </a>
                <a
                  href="/streaming"
                  className="block bg-white rounded-lg shadow px-6 py-4 text-center text-lg font-medium hover:bg-blue-50 transition"
                >
                  Streaming
                </a>
                <a
                  href="/streaming-use"
                  className="block bg-white rounded-lg shadow px-6 py-4 text-center text-lg font-medium hover:bg-blue-50 transition"
                >
                  Streaming with use hook
                </a>
              </nav>
            </div>
            <main className="flex-1">
              <div className="flex gap-4 mt-8 px-8">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-blue-900 text-center">
                    Funny Jokes
                  </h2>
                  {children}
                </div>
                <div className="basis-[300px]">
                  <h2 className="text-3xl font-bold text-blue-900 text-center">
                    Events
                  </h2>
                  <EventList />
                </div>
              </div>
            </main>
            <footer className="w-full bg-blue-700 text-white py-4 px-4 text-center text-sm mt-8 shadow-inner">
              &copy; {new Date().getFullYear()} SSR vs Streaming vs CSR
            </footer>
          </div>
          <PageRendered />
        </AnalyticsProvider>
      </body>
    </html>
  );
}
