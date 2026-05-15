import PropTypes from 'prop-types'
import Head from 'next/head'
import { DefaultSeo } from 'next-seo'
import '../styles/index.css'

function MyApp ({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name='viewport' content='initial-scale=1.0, width=device-width' />
        <link rel='icon' href='/favicon.ico' />
        <meta name='msapplication-TileColor' content='#0a0a0a' />
        <meta name='theme-color' content='#0a0a0a' />
      </Head>
      <DefaultSeo
        openGraph={{
          type: 'website',
          locale: 'ru_RU',
          url: 'https://austocloud.com/',
          site_name: 'AustoCloud'
        }}
        titleTemplate='%s | AustoCloud'
      />
      <Component {...pageProps} />
    </>
  )
}

MyApp.propTypes = {
  pageProps: PropTypes.object,
  Component: PropTypes.elementType
}

export default MyApp
