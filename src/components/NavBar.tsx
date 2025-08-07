// src/components/NavBar.tsx
import Link from 'next/link';
export default function NavBar() {
  return (
    <nav className="navbar">
      <Link href="/">Home</Link>
      <Link href="/vocab">Vocabulary</Link>
      <Link href="/quiz">Quiz</Link>
      <Link href="/dashboard">Dashboard</Link>
    </nav>
  );
}