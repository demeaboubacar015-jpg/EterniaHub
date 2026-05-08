import Link from 'next/link'

export default function ProductCard({ product }) {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '15px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
      textAlign: 'center'
    }}>
      {/* Image du produit */}
      {product.image_url && (
        <img 
          src={product.image_url} 
          alt={product.title} 
          style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '5px' }} 
        />
      )}

      {/* Titre */}
      <h3>{product.title}</h3>

      {/* Prix */}
      <p style={{ fontWeight: 'bold', color: '#1877F2' }}>{product.price} €</p>

      {/* Bouton voir détail */}
      <Link href={`/product/${product.id}`}>
        <button style={{
          padding: '8px 15px',
          backgroundColor: '#1877F2',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginTop: '10px'
        }}>
          Voir le produit
        </button>
      </Link>
    </div>
  )
}
