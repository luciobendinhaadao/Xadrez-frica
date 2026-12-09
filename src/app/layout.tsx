import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Xadrez África", description: "A comunidade africana de xadrez." };
export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 1 };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="pt"><body>{children}</body></html>; }
