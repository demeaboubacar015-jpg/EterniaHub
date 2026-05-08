import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="fr">
      <Head>
        {/* Métadonnées globales */}
        <meta charSet="UTF-8" />
        <meta name="description" content="EterniaHub - Boutique numérique de packs et cours de montage vidéo" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body style={{ backgroundColor: '#f0f2f5' }}>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
