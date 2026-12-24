import type { ReactNode } from 'react'

/** Shared sidebar quote treatment for seasonal jokes and other short callouts. */
export default function NewsletterSidebarQuote({ children }: { children: ReactNode }) {
  // Older issues store question and answer on separate lines rather than rich text.
  if (typeof children === 'string' && children.includes('\n')) {
    const [question, ...answer] = children.split('\n')
    return <p className="newsletter-sidebar-quote newsletter-halloween-joke"><strong>{question}</strong><br/>{answer.join('\n')}</p>
  }
  return <p className="newsletter-sidebar-quote newsletter-halloween-joke">{children}</p>
}
