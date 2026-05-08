import Stripe from 'stripe'

// On utilise la clé secrète Stripe depuis .env.local
const stripeSecret = process.env.STRIPE_SECRET_KEY

// Création du client Stripe
export const stripe = new Stripe(stripeSecret, {
  apiVersion: '2022-11-15',
})
