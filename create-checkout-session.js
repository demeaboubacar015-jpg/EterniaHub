import { stripe } from '../../lib/stripeClient'

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const { product } = req.body

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'eur',
              product_data: {
                name: product.title,
              },
              unit_amount: product.price * 100, // prix en centimes
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${req.headers.origin}/dashboard?success=true`,
        cancel_url: `${req.headers.origin}/product/${product.id}?canceled=true`,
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
