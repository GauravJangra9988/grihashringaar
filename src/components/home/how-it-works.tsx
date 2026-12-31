import { WhatsappLink } from '@/components/whatsapp-link';
export function HowItWorks() {
  return (
    <section id="how-it-works" className="how-section section-rail">
      <div className="how-intro">
        <span className="eyebrow">HOW TO ORDER</span>
        <h2>
          See it. Love it.
          <br />
          Let’s talk.
        </h2>
        <p>
          No carts. No complicated checkout.
          <br />
          Just a conversation about your next hand-printed bedsheet.
        </p>
        <WhatsappLink />
      </div>
      <div className="steps">
        {[
          {
            number: '01',
            title: 'Pick your print',
            text: 'Explore the collection and choose a motif that feels right for your room.',
          },
          {
            number: '02',
            title: 'Send us a hello',
            text: 'Tap an inquiry button. Your chosen print is included in your WhatsApp message.',
          },
          {
            number: '03',
            title: 'Make it yours',
            text: 'Confirm the size and availability with us. Bedsheets are ₹999 each, with ₹100 shipping across India. Ordering and payment happen on WhatsApp.',
          },
        ].map((step) => (
          <div className="step" key={step.number}>
            <span>{step.number}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
