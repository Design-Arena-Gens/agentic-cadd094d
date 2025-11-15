import Image from 'next/image';
import Link from 'next/link';

export default function PropertyCard({ property }) {
  const { slug, title, price, address, beds, baths, area, image } = property;
  return (
    <Link href={`/listings/${slug}`} className="card">
      <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 10' }}>
        <Image src={image} alt={title} fill priority sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
      </div>
      <div className="card-body">
        <div className="price">${price.toLocaleString()}</div>
        <div className="card-title">{title}</div>
        <div className="card-meta">{address}</div>
        <div className="card-meta">{beds} bd ? {baths} ba ? {area} sqft</div>
      </div>
    </Link>
  );
}
