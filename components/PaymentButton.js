export default function PaymentButton({ product }) {
  const handlePayment = async () => {
    // Ici tu intégreras Stripe ou PayPal
    alert(`Paiement pour ${product.title} - ${product.price} €`)
  }

  return (
    <button 
      onClick={handlePayment}
      style={{
        padding: '10px 20px',
        backgroundColor: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '16px',
        marginTop: '20px'
      }}
    >
      Acheter maintenant
    </button>
  )
}
