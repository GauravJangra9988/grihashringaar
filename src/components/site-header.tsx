import { InstagramLink } from './instagram-link';
import { Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { WhatsappLink } from './whatsapp-link';

export function Lotus() {
  return (
    <svg viewBox="0 0 50 46" width="44" fill="currentColor" aria-hidden="true">
      <path d="M25 2Q13 16 25 32Q37 16 25 2" />
      {[1, -1].map((k) => (
        <g key={k} transform={k < 0 ? 'translate(50 0) scale(-1 1)' : undefined}>
          <path d="M8 10Q18 14 18 20L23 33Q9 28 8 10M1 22Q8 22 13 28L22 35Q7 36 1 22M7 37Q19 40 24 36Q18 45 7 37" />
          <circle cx="15" cy="8" r="1.65" />
        </g>
      ))}
      <path d="M25 38l3 4-3 4-3-4z" />
    </svg>
  );
}
export function SiteHeader({ count, browse }: { count: number; browse: (saved?: boolean) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <div className="rail bar">
        <a className="brand" href="/" onClick={() => setOpen(false)}>
          <Lotus />
          Grihashringaar
        </a>
        <nav id="navigation" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          <a href="/#home">Home</a>
          <a href="/#collection" onClick={() => browse()}>
            Collection
          </a>
          <a href="/#how-it-works">How to order</a>
          <a href="/guides/how-to-wash-hand-block-bedsheets">Guides</a>
          <a href="/#faq">FAQs</a>
        </nav>
        <div className="tools">
          <a
            href="#collection"
            className="heart"
            aria-label={`View favourites (${count})`}
            onClick={() => {
              browse(true);
              setOpen(false);
            }}
          >
            <Heart />
            {count > 0 && <b>{count}</b>}
          </a>
          <InstagramLink />
          <WhatsappLink className="chat">
            <span>WhatsApp</span>
          </WhatsappLink>
          <button
            aria-controls="navigation"
            aria-expanded={open}
            className="menu"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
