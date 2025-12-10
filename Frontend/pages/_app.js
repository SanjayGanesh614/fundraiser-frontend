import '../styles/globals.css'
import Head from 'next/head'
export default function App({ Component, pageProps }){
  return (
    <>
      <Head>
        <title>Temple Fundraising</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0B84C6" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}
