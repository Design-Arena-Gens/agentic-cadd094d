import Link from 'next/link';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/properties';

export default function HomePage() {
  const featured = properties.slice(0, 6);
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Homes that feel like you</h1>
          <p>Curated modern properties across the city. Transparent pricing. Minimal hassle.</p>
          <div className="section" style={{ paddingTop: 18 }}>
            <div className="button-row">
              <Link href="/listings" className="button primary">Browse listings</Link>
              <Link href="/contact" className="button">Sell your home</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Featured listings</h2>
          <div className="grid">
            {featured.map((p) => (
              <PropertyCard key={p.slug} property={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
