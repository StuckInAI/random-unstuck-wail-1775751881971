import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Unstuck Labs — Mini Game Generator',
  description: 'Generate random mini games for startup founders at Unstuck Labs. Break the ice, spark ideas, and energize your team.',
  keywords: 'startup games, founder activities, team building, icebreakers, pitch practice'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
