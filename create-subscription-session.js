import { stripe } from '../../lib/stripeClient'

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const { priceId } = req.body

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'subscription',
        line_items: [
          {
            price: priceId, // ID du plan Premium créé dans Stripe
            quantity: 1,
          },
        ],
        success_url: `${req.headers.origin}/dashboard?subscribed=true`,
        cancel_url: `${req.headers.origin}/subscription?canceled=true`,
      })

      res.status(200).json({ id: session.id })
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  } else {
    res.setHeader('Allow', 'POST')
    res.status(405).end('Méthode non autorisée')
  }
}
