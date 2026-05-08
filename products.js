import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'

export default function Products() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    const fetchProducts = async () => {
      let { data, error } = await supabase
        .from('products')
        .select('*')

      if (error) {
        console.error('Erreur lors du chargement des produits:', error.message)
      } else {
        setProducts(data)
      }
    }
    fetchProducts()
  }, [])

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <Navbar />

      <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
        <h2>Produits disponibles</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {products.length > 0 ? (
            products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>Aucun produit disponible pour le moment.</p>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
