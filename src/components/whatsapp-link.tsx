import { ArrowUpRight } from 'lucide-react';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { brand } from '@/constants/brand';
import { whatsappUrl } from '@/lib/contact-links';

export function WhatsappLink({ message = 'Hello! I would like to know more about your hand block printed bedsheets.', children = 'Chat on WhatsApp', className = 'button' }: { message?: string; children?: React.ReactNode; className?: string }) {
  if (brand.whatsappPhone) return <a className={className} href={whatsappUrl({ phone: brand.whatsappPhone, text: message })} target="_blank" rel="noopener noreferrer"><WhatsAppLogo />{children}<ArrowUpRight size={17} /></a>;
  return <Dialog><DialogTrigger asChild><button className={className}><WhatsAppLogo />{children}<ArrowUpRight size={17} /></button></DialogTrigger><DialogContent className="rounded-xl border-border bg-background p-8"><DialogTitle className="display text-2xl">Let’s talk bedsheets.</DialogTitle><DialogDescription className="leading-relaxed">Our WhatsApp contact is being set up. Direct inquiries will be available here once the business number is added.</DialogDescription><div className="message-preview"><span className="eyebrow">YOUR INQUIRY</span><p>{message}</p></div><p className="text-sm text-muted-foreground">Purchases and payments are handled directly with the business on WhatsApp, not on this website.</p></DialogContent></Dialog>;
}

function WhatsAppLogo() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M12.04 0A11.92 11.92 0 0 0 1.72 17.88L.03 24l6.29-1.65A11.92 11.92 0 1 0 12.04 0Zm0 2.02a9.9 9.9 0 1 1-5.44 18.18l-3.7.97 1-3.61A9.9 9.9 0 0 1 12.04 2.02Z" />
      <path d="M9.4 6.9c-.18-.44-.37-.45-.64-.46h-.55c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.48 2.48 1.07 2.99.86 3.53.81.55-.05 1.77-.72 2.02-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35l-2.06-.97c-.27-.1-.47-.15-.67.15l-.97 1.22c-.17.2-.35.22-.65.07a8.17 8.17 0 0 1-2.42-1.49 9.08 9.08 0 0 1-1.67-2.08c-.17-.3-.02-.46.13-.61.35-.35.69-.82.79-1.02.1-.2.05-.38-.02-.53Z" />
    </svg>
  );
}
