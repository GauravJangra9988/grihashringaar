import { useRef, useState } from 'react';
import type { useListFilter } from '@/hooks/use-list-filter';
import type { Print } from '@/data/prints';
import { WhatsappLink } from '@/components/whatsapp-link';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ArrowUpRight, Heart, Search, ZoomIn, ZoomOut } from 'lucide-react';
import { bedsheetPrice, panIndiaShipping } from '@/constants/brand';

function PrintGallery({ print }: { print: Print }) {
  const photos = [
    { label: 'Styled preview', src: print.image },
    { label: 'Print detail', src: print.detail },
  ];
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [offset, setOffset] = useState(0);
  const start = useRef<number | null>(null);
  const dragged = useRef(false);

  function select(next: number) {
    setIndex(Math.max(0, Math.min(photos.length - 1, next)));
    setZoom(false);
  }

  return (
    <>
      <button
        className={'zoom ' + (zoom ? 'closeup' : '')}
        aria-label={photos[index].label + (zoom ? ', zoom out' : ', zoom in')}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          start.current = e.clientX;
          dragged.current = false;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!e.isPrimary || start.current === null) return;
          const dx = e.clientX - start.current;
          if (Math.abs(dx) > 6) dragged.current = true;
          const width = e.currentTarget.clientWidth;
          setOffset(Math.max((index + 1 - photos.length) * width, Math.min(index * width, dx)));
        }}
        onPointerUp={(e) => {
          if (!e.isPrimary || start.current === null) return;
          const dx = e.clientX - start.current;
          if (Math.abs(dx) > 36) {
            dragged.current = true;
            select(index - Math.sign(dx));
          }
          start.current = null;
          setOffset(0);
        }}
        onLostPointerCapture={() => {
          start.current = null;
          setOffset(0);
        }}
        onClick={(e) => {
          if (!dragged.current || e.detail === 0) setZoom(!zoom);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            select(index + (e.key === 'ArrowLeft' ? -1 : 1));
          }
        }}
      >
        <span
          className="slides"
          style={{
            transform: 'translateX(calc(' + -index * 100 + '% + ' + offset + 'px))',
            transition: offset ? 'none' : undefined,
          }}
        >
          {photos.map((photo, i) => (
            <span key={photo.src} aria-hidden={i !== index}>
              <img draggable={false} src={photo.src} alt={print.tone + ' ' + photo.label} />
            </span>
          ))}
        </span>
        <span className="zoom-icon">{zoom ? <ZoomOut /> : <ZoomIn />}</span>
      </button>
      <div className="views">
        {photos.map(({ label }, i) => (
          <button key={label} aria-pressed={index === i} onClick={() => select(i)}>
            {label}
          </button>
        ))}
      </div>
    </>
  );
}

function Card({ print, saved, toggle }: { print: Print; saved: boolean; toggle: () => void }) {
  const message = `Hello! I’m interested in ${print.name} (${print.id}), ${print.tone}. I saw the ₹${bedsheetPrice} price plus ₹${panIndiaShipping} pan-India shipping. Please confirm size, availability and delivery.`;
  return (
    <article>
      <Dialog>
        <DialogTrigger asChild>
          <button className="product" aria-label={'View ' + print.name}>
            <img
              src={print.thumbnail}
              srcSet={print.thumbnail + ' 540w, ' + print.image + ' 1200w'}
              sizes="(max-width: 700px) 46vw, (max-width:1000px) 30vw, 23vw"
              alt={print.tone + ' bedsheet'}
              loading="lazy"
            />
            <strong>{print.name}</strong>
            <span>{print.tone}</span>
          </button>
        </DialogTrigger>
        <DialogContent className="detail">
          <DialogTitle>{print.name}</DialogTitle>
          <DialogDescription>
            {print.id} · {print.tone} · Cotton bedsheet
          </DialogDescription>
          <PrintGallery print={print} />
          <WhatsappLink message={message}>Ask for price & sizes</WhatsappLink>
        </DialogContent>
      </Dialog>
      <div className="product-price"><strong>₹{bedsheetPrice.toLocaleString('en-IN')}</strong><span>+ ₹{panIndiaShipping} shipping</span></div>
      <a className="product-page-link" href={`/bedsheets/${print.slug}`}>View product details <ArrowUpRight size={17} aria-hidden="true" /></a>
      <button className="save" aria-pressed={saved} aria-label={'Save ' + print.name} onClick={toggle}>
        <Heart fill={saved ? 'currentColor' : 'none'} size={19} />
      </button>
      <WhatsappLink className="inquire" message={message}>
        Enquire on WhatsApp
      </WhatsappLink>
    </article>
  );
}
type Props = {
  saved: string[];
  toggle: (id: string) => void;
  onlySaved: boolean;
  browse: (saved?: boolean) => void;
  filter: ReturnType<typeof useListFilter<Print>>;
};
export function Collection({ saved, toggle, onlySaved, browse, filter }: Props) {
  const results = filter.results.filter((p) => !onlySaved || saved.includes(p.id));
  return (
    <section id="collection" className="rail collection">
      <div className="heading">
        <h2>{onlySaved ? 'Your favourites' : 'The collection'}</h2>
        <label>
          <Search size={18} />
          <input
            type="search"
            placeholder="Search prints"
            aria-label="Search prints"
            value={filter.query}
            onChange={(e) => filter.setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="filters">
        <button aria-pressed={!onlySaved && !filter.category} onClick={() => browse()}>
          All prints
        </button>
        {!onlySaved &&
          filter.categories.map((c) => (
            <button key={c} aria-pressed={filter.category === c} onClick={() => filter.setCategory(c)}>
              {c}
            </button>
          ))}
        {onlySaved && (
          <button aria-pressed="true" onClick={() => browse(true)}>
            Favourites
          </button>
        )}
        <span role="status">
          {results.length} {results.length === 1 ? 'design' : 'designs'}
        </span>
      </div>
      <div className="products">
        {results.map((p) => (
          <Card key={p.id} print={p} saved={saved.includes(p.id)} toggle={() => toggle(p.id)} />
        ))}
      </div>
      {!results.length && (
        <div className="empty">
          {onlySaved && !saved.length
            ? 'Tap the heart on a print to save it here.'
            : 'No matching prints.'}{' '}
          <button onClick={() => browse()}>Show all prints</button>
        </div>
      )}
      <p className="note">
        Photos are styled previews. Ask on WhatsApp for current photos, sizes and prices.
      </p>
    </section>
  );
}
