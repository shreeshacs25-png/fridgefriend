import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Fridge Friend — Make good food go further", description: "A calmer way to track groceries and use them before they go to waste." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
