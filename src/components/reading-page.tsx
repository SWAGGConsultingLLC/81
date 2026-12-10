import type { ReactNode } from "react";
import { SWAGG_HOME_URL, type ShelfStatus } from "@/lib/text-status";

export function ShelfStatusLabel({ status }: { status: ShelfStatus }) {
  return (
    <span className="inline-flex min-h-7 items-center rounded-full border border-line px-2 text-[0.7rem] font-semibold tracking-[0.12em] uppercase">
      {status}
    </span>
  );
}

export function ReadingShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-parchment text-ink">
      <header className="bg-ink text-parchment">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <a
            href="/"
            className="inline-flex min-h-11 flex-col justify-center"
            aria-label="81 Canon Bible home"
          >
            <span className="text-xs font-semibold tracking-[0.18em] text-seal uppercase">
              Bible
            </span>
            <span className="font-display text-3xl leading-tight sm:text-4xl">81 Canon Bible</span>
          </a>
          <nav
            className="flex flex-wrap items-center gap-2 text-sm font-semibold"
            aria-label="Primary navigation"
          >
            <a
              href="/canon"
              className="inline-flex min-h-11 items-center rounded-full border border-parchment/40 px-4"
            >
              Canon guide
            </a>
            <a
              href="/"
              className="inline-flex min-h-11 items-center rounded-full border border-parchment/40 px-4"
            >
              All books
            </a>
            <a
              href={SWAGG_HOME_URL}
              className="inline-flex min-h-11 items-center rounded-full border border-parchment/40 px-4"
            >
              SWAGG Consulting
            </a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      <footer className="mx-auto max-w-6xl px-4 pb-8 text-sm text-muted sm:px-6">
        <a href="/canon" className="underline underline-offset-4">
          About the canon and this edition
        </a>
      </footer>
    </div>
  );
}

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {item.href ? (
              <a href={item.href} className="underline underline-offset-4">
                {item.label}
              </a>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
