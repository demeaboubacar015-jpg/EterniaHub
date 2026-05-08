import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '../lib/supabaseClient'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PaymentButton from '../components/PaymentButton'

export default function ProductDetail() {
  const router = useRouter()
  const { id } = router.query
  const [product, setProduct] = useState(null)

  useEffect(() => {
    if (id) {
      const fetchProduct = async () => {
        let { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single()

        if (error) {
          console.error('Erreur lors du chargement du produit:', error.message)
        } else {
          setProduct(data)
        }
      }
      fetchProduct()
    }
  }, [id])

  if (!product) {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <h2>Chargement du produit...</h2>
      </div>
    )
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <Navbar />

      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', borderRadius: '8px' }}>
        {/* Image */}
        {product.image_url && (
          <img 
            src={product.image_url} 
            alt={product.title} 
            style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '5px' }} 
          />
        )}

        {/* Titre */}
        <h2 style={{ marginTop: '20px' }}>{product.title}</h2>

        {/* Description */}
        <p>{product.description}</p>

        {/* Prix */}
        <p style={{ fontWeight: 'bold', color: '#1877F2', fontSize: '18px' }}>{product.price} €</p>

        {/* Bouton de paiement */}
        <PaymentButton product={product} />
      </div>

      <Footer />
    </div>
  )
}
