import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="description" content="Satellite farm intelligence for Indian agricultural lenders. AI-powered crop risk reports in 30 seconds." />
        <meta property="og:title" content="Kapas.ai — Farm Intelligence" />
        <meta property="og:description" content="Satellite + AI farm risk reports for banks, NBFCs and insurers across India." />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
