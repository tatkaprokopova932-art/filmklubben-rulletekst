import "./Header.css";
import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <Link href="/" className="logo">
        RULLE<span>TEKST.</span>
      </Link>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/reviews">Reviews</Link>
        <Link href="/film-nights">Film Nights</Link>
        <Link href="/articles">Articles</Link>
      </nav>
    </header>
  );
}
