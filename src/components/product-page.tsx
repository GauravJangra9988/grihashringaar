import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { prints, type Print } from '@/data/prints';
import { WhatsappLink } from '@/components/whatsapp-link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export function ProductPage({ print }: { print: Print }) {
  const related = prints.filter((item) => item.category === print.category && item.id !== print.id).slice(0, 3);
  const message = `Hello! I’m interested in ${print.name} (${print.id}), ${print.tone}. Please share current photos, sizes, price and delivery options.`;
  return (
    <>
      <SiteHeader count={0} browse={() => undefined} />
      <main className="product-page">
        <div className="rail product-breadcrumb">
          <a href="/#collection"><ArrowLeft size={16} /> Back to collection</a>
        </div>
        <section className="rail product-layout">
          <div className="product-gallery">
            <img src={print.image} alt={`${print.tone} ${print.name} hand block printed cotton bedsheet`} />
            <img src={print.detail} alt={`${print.name} hand block print detail`} loading="lazy" />
          </div>
          <div className="product-copy">
            <span className="eyebrow">{print.category} · {print.id}</span>
            <h1>{print.name}</h1>
            <p className="product-lead">{print.tone} hand block printed cotton bedsheet from Rajasthan.</p>
            <p>Bring a piece of Jaipur craft into your room with a breathable cotton bedsheet printed by hand. Small variations in colour and registration are part of the handmade process.</p>
            <div className="product-facts">
              {['Hand block printed cotton', 'Matching pillow covers available', 'Sizes and delivery confirmed on WhatsApp'].map((fact) => <span key={fact}><Check size={17} />{fact}</span>)}
            </div>
            <WhatsappLink className="button" message={message}>Ask for price & sizes</WhatsappLink>
            <p className="product-note"><MessageCircle size={16} /> We’ll confirm current availability, size, price and delivery directly with you.</p>
          </div>
        </section>
        {related.length > 0 && <section className="rail related-products"><div className="related-heading"><div><span className="eyebrow">MORE FROM THIS COLLECTION</span><h2>More {print.category.toLowerCase()} prints.</h2></div><a href="/#collection">View all <ArrowRight size={17} /></a></div><div className="related-grid">{related.map((item) => <a href={`/bedsheets/${item.slug}`} key={item.id}><img src={item.thumbnail} alt={`${item.tone} ${item.name} bedsheet`} /><strong>{item.name}</strong><span>{item.tone}</span></a>)}</div></section>}
      </main>
      <SiteFooter />
    </>
  );
}
