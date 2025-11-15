import Image from 'next/image';
import Link from 'next/link';
import { properties } from '../../../data/properties';

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export default function PropertyDetail({ params }) {
  const property = properties.find((p) => p.slug === params.slug);
  if (!property) return <div className="container section">Not found</div>;

  const { title, price, address, beds, baths, area, image, description } = property;
  return (
    <section className="section">
      <div className="container property-hero">
        <div className="cover">
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 10' }}>
            <Image src={image} alt={title} fill sizes="100vw" style={{ objectFit: 'cover' }} />
          </div>
        </div>
        <div className="property-info">
          <h1 style={{ margin: 0 }}>{title}</h1>
          <div className="price" style={{ fontSize: 24 }}>${price.toLocaleString()}</div>
          <div className="card-meta">{address}</div>
          <div className="kpis">
            <span>{beds} bd</span>
            <span>{baths} ba</span>
            <span>{area} sqft</span>
          </div>
          <p style={{ color: 'var(--muted)', marginTop: 4 }}>{description}</p>
          <div className="button-row" style={{ marginTop: 8 }}>
            <a className="button primary" href={`/contact?property=${encodeURIComponent(title)}`}>Request a tour</a>
            <Link className="button" href="/listings">Back to listings</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
