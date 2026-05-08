import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Dashboard() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const session = supabase.auth.getSession()
    session.then(({ data }) => {
      if (data?.session?.user) {
        setUser(data.session.user)
      }
    })
  }, [])

  if (!user) {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <h2>Veuillez vous connecter pour accéder au tableau de bord</h2>
      </div>
    )
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <Navbar />

      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', borderRadius: '8px' }}>
        <h2>Bienvenue, {user.email}</h2>
        <p>Voici votre espace personnel sur EterniaHub.</p>

        <div style={{ marginTop: '20px' }}>
          <h3>Mes abonnements</h3>
          <p>Statut : <strong>Gratuit</strong> (Passez à Premium pour débloquer plus de contenus)</p>
        </div>

        <div style={{ marginTop: '20px' }}>
          <h3>Mes achats</h3>
          <p>Vous n’avez pas encore acheté de contenu.</p>
        </div>

        <div style={{ marginTop: '20px' }}>
          <h3>Mon profil</h3>
          <p>Email : {user.email}</p>
          <p>ID utilisateur : {user.id}</p>
        </div>
      </div>

      <Footer />
    </div>
  )
}
