import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <meta name="author" content="PRAJA ROSAN" />
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#4F8A8B" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
} 