import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { guides, type Guide } from '@/data/guides';

export function GuidesPreview() {
  return <section className="rail guides-preview"><div className="guides-heading"><div><span className="eyebrow">READ, CARE, CHOOSE</span><h2>Make the most of your print.</h2></div><a href="/guides/how-to-wash-hand-block-bedsheets">Explore guides <ArrowRight size={17} /></a></div><div className="guide-cards">{guides.map((guide) => <a href={`/guides/${guide.slug}`} key={guide.slug}><span className="eyebrow">{guide.eyebrow}</span><h3>{guide.shortTitle}</h3><p>{guide.description}</p><span className="guide-arrow">Read guide <ArrowRight size={16} /></span></a>)}</div></section>;
}

export function GuidePage({ guide }: { guide: Guide }) {
  return <><SiteHeader count={0} browse={() => undefined} /><main className="guide-page"><div className="rail guide-breadcrumb"><a href="/#home"><ArrowLeft size={16} /> Back to Grihashringaar</a></div><article className="rail guide-article"><header><span className="eyebrow">{guide.eyebrow}</span><h1>{guide.title}</h1><p className="guide-intro">{guide.intro}</p></header><div className="guide-body">{guide.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.items && <ul>{section.items.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul>}</section>)}</div></article><section className="rail guide-more"><span className="eyebrow">KEEP EXPLORING</span><h2>Find a print for your room.</h2><a className="button" href="/#collection">Browse the collection <ArrowRight size={18} /></a></section></main><SiteFooter /></>;
}
