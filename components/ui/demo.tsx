import { useState } from 'react'
import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'

/**
 * Elias demo: the original author hero. The fonts (Inter 900, Figtree, IBM Plex Mono, Latin subsets) and the
 * portrait are embedded so the preview needs no network access.
 * Requires: motion, lucide-react
 */

export default function Demo() {
  return (
    <Elias
      brand={{ name: 'Elias', href: '#' }}
      name={{ first: 'Elias', last: 'Monroe' }}
      intro={{
        roles: ['Author', 'Essayist', 'Speaker'],
        headline: ['Writing on focus,', 'quiet craft, and', 'the good life.'],
        description:
          'Books and essays on attention, deep work, and living with intention in a noisy world. Based in Maine.',
      }}
      navLinks={{
        left: [
          { label: 'Books', href: '#books' },
          { label: 'Essays', href: '#essays' },
        ],
        right: [
          { label: 'About', href: '#about' },
          { label: 'Archive', href: '#archive' },
        ],
      }}
      navCta={{ label: 'Contact', href: '#contact' }}
      navStatus={{ label: 'Status', detail: 'Writing Book Four' }}
    />
  )
}
