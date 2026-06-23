import type { Metadata } from "next";
import "./globals.css";
import { ChessContextProvider } from "../context/chessProvider";

export const metadata: Metadata = {
  title: "Chess",
  description: "Chess project built with Next.js, TypeScript, and Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ChessContextProvider>{children}</ChessContextProvider>
      </body>
    </html>
  );
}
