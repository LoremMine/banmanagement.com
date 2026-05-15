import Document, { Head, Html, Main, NextScript } from 'next/document'

export default class MyDocument extends Document {
  render () {
    return (
      <Html lang='ru'>
        <Head />
        <body className='bg-black text-white'>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
