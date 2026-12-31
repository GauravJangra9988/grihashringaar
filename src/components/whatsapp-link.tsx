import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { brand } from '@/constants/brand';
import { whatsappUrl } from '@/lib/contact-links';

export function WhatsappLink({ message = 'Hello! I would like to know more about your hand block printed bedsheets.', children = 'Chat on WhatsApp', className = 'button' }: { message?: string; children?: React.ReactNode; className?: string }) {
  if (brand.whatsappPhone) return <a className={className} href={whatsappUrl({ phone: brand.whatsappPhone, text: message })} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} />{children}<ArrowUpRight size={17} /></a>;
  return <Dialog><DialogTrigger asChild><button className={className}><MessageCircle size={18} />{children}<ArrowUpRight size={17} /></button></DialogTrigger><DialogContent className="rounded-xl border-border bg-background p-8"><DialogTitle className="display text-2xl">Let’s talk bedsheets.</DialogTitle><DialogDescription className="leading-relaxed">Our WhatsApp contact is being set up. Direct inquiries will be available here once the business number is added.</DialogDescription><div className="message-preview"><span className="eyebrow">YOUR INQUIRY</span><p>{message}</p></div><p className="text-sm text-muted-foreground">Purchases and payments are handled directly with the business on WhatsApp, not on this website.</p></DialogContent></Dialog>;
}
