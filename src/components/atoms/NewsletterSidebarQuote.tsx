import type { ReactNode } from 'react'

/** Shared sidebar quote treatment for seasonal jokes and other short callouts. */
export default function NewsletterSidebarQuote({ children }: { children: ReactNode }) {
  return <p className="newsletter-sidebar-quote newsletter-halloween-joke">{children}</p>
}
