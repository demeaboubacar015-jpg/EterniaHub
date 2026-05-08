import { useEffect } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// On utilise la clé publique Stripe depuis .env.local
const stripePromise = loadStripe(process.env.STRIPE_PUBLIC_KEY)

export default function Subscription() {
  const handleSubscription = async () => {
    const stripe = await stripePromise

    // Création d'une session d'abonnement
    const response = await fetch('/api/create-subscription-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        priceId: process.env.STRIPE_PREMIUM_PRICE_ID // ID du plan Premium dans Stripe
      }),
    })

    const session = await response.json()

    // Redirection vers Stripe Checkout
    const result = await stripe.redirectToCheckout({
      sessionId: session.id,
    })

    if (result.error) {
      console.error(result.error.message)
    }
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <Navbar />

      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', borderRadius: '8px' }}>
        <h2>Abonnement Premium</h2>
        <p>
          Passez à Premium pour débloquer tous les contenus exclusifs, accéder aux cours avancés et profiter d’offres spéciales.
        </p>
        <p><strong>Tarif :</strong> 9,99 € / mois</p>

        <button 
          onClick={handleSubscription}
          style={{
            padding: '10px 20px',
            backgroundColor: '#ff9900',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px',
            marginTop: '20px'
          }}
        >
          S’abonner maintenant
        </button>
      </div>

      <Footer />
    </div>
  )
}
