import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <h1 className="font-display text-4xl sm:text-6xl">Hier sitzt niemand</h1>
      <p className="mt-4 text-lg">Diese Seite gibt es nicht. Die Tiere findest du auf der Startseite.</p>
      <Link href="/" className="button mt-8">
        Zur Mauer
      </Link>
    </div>
  );
}
