import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Noir & Co — Midnight Fudge', description: 'A fudge house for the midnight sweet tooth.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
