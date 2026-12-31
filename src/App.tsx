import { useState, useEffect } from 'react';
import { SiteHeader } from '@/components/site-header';
import { Hero } from '@/components/home/hero';
import { Collection } from '@/components/home/collection';
import { HowItWorks } from '@/components/home/how-it-works';
import { Questions } from '@/components/home/questions';
import { SiteFooter } from '@/components/site-footer';
import { prints } from '@/data/prints';
import { useListFilter } from '@/hooks/use-list-filter';
import { ProductPage } from '@/components/product-page';
import { GuidePage, GuidesPreview } from '@/components/guide-page';
import { guides } from '@/data/guides';

export default function App({ path }: { path?: string } = {}) {
  const currentPath = path ?? (typeof window === 'undefined' ? '/' : window.location.pathname);
  const product = currentPath.match(/^\/bedsheets\/([^/]+)\/?$/)?.[1];
  const print = prints.find((item) => item.slug === product);
  if (print) return <ProductPage print={print} />;
  const guideSlug = currentPath.match(/^\/guides\/([^/]+)\/?$/)?.[1];
  const guide = guides.find((item) => item.slug === guideSlug);
  if (guide) return <GuidePage guide={guide} />;
  const [saved, setSaved] = useState<string[]>([]);
  const [onlySaved, setOnlySaved] = useState(false);
  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem('savedPrints') || '[]');
      if (Array.isArray(ids)) setSaved(prints.filter((p) => ids.includes(p.id)).map((p) => p.id));
    } catch {
      /* Storage can be unavailable in private browsing. */
    }
  }, []);
  function toggle(id: string) {
    const next = saved.includes(id) ? saved.filter((s) => s !== id) : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem('savedPrints', JSON.stringify(next));
    } catch {
      /* Keep session favourites. */
    }
  }
  const filter = useListFilter({
    items: prints,
    categoryOf: (p) => p.category,
    searchText: (p) => [p.id, p.name, p.category, p.tone].join(' '),
  });
  function browse(favourites = false) {
    filter.reset();
    setOnlySaved(favourites);
  }
  return (
    <>
      <SiteHeader count={saved.length} browse={browse} />
      <main id="home">
        <Hero browse={() => browse()} />
        <Collection
          saved={saved}
          toggle={toggle}
          onlySaved={onlySaved}
          browse={browse}
          filter={filter}
        />
        <GuidesPreview />
        <HowItWorks />
        <Questions />
      </main>
      <SiteFooter />
    </>
  );
}
