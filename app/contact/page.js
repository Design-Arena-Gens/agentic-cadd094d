export const metadata = { title: 'Contact ? Modern Realty' };

export default function ContactPage({ searchParams }) {
  const subject = searchParams?.property ? `Viewing request: ${searchParams.property}` : 'Modern Realty inquiry';
  const mailto = `mailto:sales@example.com?subject=${encodeURIComponent(subject)}`;
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 720 }}>
        <h1>Contact</h1>
        <p style={{ color: 'var(--muted)' }}>
          We keep it simple. Send us an email and our team will reach out within one business day.
        </p>
        <div className="button-row" style={{ marginTop: 10 }}>
          <a className="button primary" href={mailto}>Email us</a>
          <a className="button" href="tel:+1234567890">Call +1 (234) 567-890</a>
        </div>
        <div style={{ marginTop: 24, borderTop: '1px solid var(--line)', paddingTop: 18 }}>
          <form action={mailto} method="GET">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="body" rows={6} style={{ width: '100%', marginTop: 6 }} placeholder="Tell us about the property or what you?re looking for" />
            <button className="button primary" type="submit" style={{ marginTop: 10 }}>Send</button>
          </form>
        </div>
      </div>
    </section>
  );
}
