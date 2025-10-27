import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="Create, discover, and trade unique NFTs on multiple testnets. Build your collection and earn testnet tokens in our decentralized marketplace." />
        <meta name="keywords" content="NFT, marketplace, blockchain, testnet, crypto, digital art, collectibles" />
        <meta name="author" content="NFT Marketplace" />
        <meta property="og:title" content="NFT Marketplace - Create, Trade & Collect NFTs" />
        <meta property="og:description" content="The ultimate testnet NFT marketplace for creators and collectors" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="NFT Marketplace - Create, Trade & Collect NFTs" />
        <meta name="twitter:description" content="The ultimate testnet NFT marketplace for creators and collectors" />
        <link rel="icon" href="/favicon.ico" />
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
