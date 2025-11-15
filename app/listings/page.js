import PropertyCard from '../../components/PropertyCard';
import { properties } from '../../data/properties';

export const metadata = {
  title: 'Listings ? Modern Realty'
};

export default function ListingsPage() {
  return (
    <section className="section">
      <div className="container">
        <h1>All listings</h1>
        <div className="grid">
          {properties.map((p) => (
            <PropertyCard key={p.slug} property={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
