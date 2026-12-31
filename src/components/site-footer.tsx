import { Stamp } from 'lucide-react';
import { WhatsappLink } from '@/components/whatsapp-link';
export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-top"><div><span className="eyebrow">YOUR NEXT ROOM REFRESH</span><h2>Good nights.<br />Rajasthani mornings.</h2></div><div><p>Found a favourite? Have a question?<br />We’re just a conversation away.</p><WhatsappLink className="button light-button" /></div></div><div className="footer-bottom"><a className="footer-brand" href="/"><Stamp size={23} /> grihashringaar</a><span>© 2026 Grihashringaar — Hand block prints of Rajasthan</span><a href="#collection">Explore the collection ↗</a></div></footer>;
}
