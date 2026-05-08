export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#f0f2f5',
      padding: '20px',
      textAlign: 'center',
      marginTop: '40px',
      borderTop: '1px solid #ddd'
    }}>
      <p>&copy; {new Date().getFullYear()} EterniaHub. Tous droits réservés.</p>
      <p>
        Règles communautaires | Mentions légales | Respect des lois locales et internationales
      </p>
    </footer>
  )
}
