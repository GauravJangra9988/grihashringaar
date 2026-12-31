export function Questions() {
  return (
    <section id="faq" className="questions section-rail">
      <div>
        <span className="eyebrow">A FEW GOOD QUESTIONS</span>
        <h2>Before you settle in.</h2>
      </div>
      <div>
        {[
          {
            q: 'Are the bedsheets really hand block printed?',
            a: 'Yes. Our prints draw on Rajasthani block printing traditions — Sanganeri, Bagru and dabu mud-resist. Each piece is printed by hand with carved wooden blocks, so small irregularities are the mark of the craft, not a flaw.',
          },
          {
            q: 'How do I purchase a bedsheet?',
            a: 'Choose a print and tap its WhatsApp inquiry button. We’ll confirm the details directly with you. There is no checkout or payment collection on this site.',
          },
          {
            q: 'What sizes and fabrics are available?',
            a: 'Our bedsheets are printed on cotton. Please ask about your chosen print on WhatsApp and include your mattress dimensions so we can confirm the right size and what is included in the set.',
          },
          {
            q: 'Can I check the colour and delivery details?',
            a: 'Yes. Ask for current photos, available colours, delivery options and any applicable charges before placing your order. Hand-printed batches vary slightly — that is the beauty of the craft.',
          },
        ].map((item) => (
          <details key={item.q}>
            <summary>
              {item.q}
              <span>+</span>
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
