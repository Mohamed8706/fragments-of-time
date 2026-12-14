import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { archiveDescription, profile } from '../src/content'
import '../src/index.css'

export const metadata: Metadata = {
  title: { default: profile.name, template: `%s — ${profile.name}` },
  description: archiveDescription,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
