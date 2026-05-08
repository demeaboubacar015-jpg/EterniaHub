import Link from 'next/link'

export default function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: '#1877F2',
      padding: '10px 20px',
      color: 'white'
    }}>
      {/* Logo */}
      <div style={{ fontWeight: 'bold', fontSize: '20px' }}>
        EterniaHub
      </div>

      {/* Liens de navigation */}
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>Accueil</Link>
        <Link href="/products" style={{ color: 'white', textDecoration: 'none' }}>Produits</Link>
        <Link href="/subscription" style={{ color: 'white', textDecoration: 'none' }}>Premium</Link>
        <Link href="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Mon Compte</Link>
      </div>
    </nav>
  )
}
