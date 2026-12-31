import { Stamp } from 'lucide-react';
import { WhatsappLink } from '@/components/whatsapp-link';
export function SiteHeader() {
  return <header className="site-header"><a className="wordmark" href="/"><Stamp size={28} strokeWidth={1.3} /><span>grihashringaar<small>HAND BLOCK PRINTS OF RAJASTHAN</small></span></a><nav aria-label="Main navigation"><a href="#collection">The collection</a><a href="#how-it-works">How to inquire</a></nav><WhatsappLink className="header-chat" /></header>;
}
