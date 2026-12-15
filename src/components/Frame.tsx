import Link from "next/link";

import { site } from "@/src/content/site";

/** Always visible: this is a portfolio demo, and the animals are made up. */
export function DemoBanner() {
  return (
    <p className="bg-ink px-4 py-2 text-center text-sm text-white">
      {site.demo.notice}. Neu aufgebaut von{" "}
      <a className="underline underline-offset-2" href={site.demo.authorUrl}>
        {site.demo.author}
      </a>
      .
    </p>
  );
}

export function Header() {
  return (
    <header className="bg-plaster">
      <div className="mx-auto flex min-h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="inline-flex min-h-11 items-center font-display text-2xl sm:text-3xl" aria-label={`${site.name}, Startseite`}>
          {site.name}
        </Link>
        <Link className="nav-link font-semibold" href="/#ziele">
          Worum es geht
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-10 gap-y-6 px-5 py-12 sm:px-8">
        <div>
          <p className="font-display text-3xl">{site.name}</p>
          <p className="mt-1 text-lilac">{site.kind}</p>
        </div>
        <nav aria-label="Rechtliches" className="-mx-3 flex">
          <Link className="nav-link" href="/impressum/">
            Impressum
          </Link>
          <Link className="nav-link" href="/datenschutz/">
            Datenschutz
          </Link>
        </nav>
      </div>
    </footer>
  );
}
