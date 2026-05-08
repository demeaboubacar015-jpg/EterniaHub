import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Link from 'next/link'

export default function Home() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      {/* Barre de navigation */}
      <Navbar />

      {/* Contenu principal */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
        
        {/* Sidebar gauche */}
        <div style={{ width: '20%', padding: '10px' }}>
          <h3>Menu</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><Link href="/dashboard">Mon Compte</Link></li>
            <li><Link href="/products">Produits</Link></li>
            <li><Link href="/subscription">Abonnement Premium</Link></li>
          </ul>
        </div>

        {/* Flux central */}
        <div style={{ width: '60%', padding: '10px', backgroundColor: 'white', borderRadius: '8px' }}>
          <h2>Bienvenue sur EterniaHub</h2>
          <p>
            Partagez, vendez et achetez des contenus numériques (packs, cours, templates).
            Profitez d’un espace sécurisé et moderne, inspiré du design de Facebook.
          </p>
          <Link href="/login">
            <button style={{
              padding: '10px 20px',
              backgroundColor: '#1877F2',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px'
            }}>
              Se connecter avec Google
            </button>
          </Link>
        </div>

        {/* Sidebar droite */}
        <div style={{ width: '20%', padding: '10px' }}>
          <h3>Infos</h3>
          <p>Découvrez les dernières nouveautés et offres Premium.</p>
        </div>
      </div>

      {/* Pied de page */}
      <Footer />
    </div>
  )
}
 