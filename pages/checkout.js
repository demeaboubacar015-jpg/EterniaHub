import { useEffect } from 'react'
import { loadStripe } from '@stripe/stripe-js'

// On utilise la clé publique Stripe depuis .env.local
const stripePromise = loadStripe(process.env.STRIPE_PUBLIC_KEY)

export default function Checkout({ product }) {
  useEffect(() => {
    const redirectToCheckout = async () => {
      const stripe = await stripePromise

      // Création d'une session de paiement
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product }),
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

    redirectToCheckout()
  }, [product])

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h2>Redirection vers le paiement...</h2>
    </div>
  )
}
