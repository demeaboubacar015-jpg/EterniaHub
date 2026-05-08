import { supabase } from '../lib/supabaseClient'

export default function Login() {
  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'github', // On change google par github ici
      options: {
        redirectTo: 'http://localhost:3000',
      },
    })
    if (error) console.error('Erreur de connexion:', error.message)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '50px' }}>
      <h1>Connexion à EterniaHub</h1>
      <button 
        onClick={handleLogin}
        style={{
          padding: '10px 20px',
          backgroundColor: '#24292e', // Couleur GitHub (Noir/Gris foncé)
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Se connecter avec GitHub
      </button>
    </div>
  )
}
