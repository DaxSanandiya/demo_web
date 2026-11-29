import { FeaturedMenu } from './components/FeaturedMenu'
import { Footer } from './components/Footer'
import { FullMenu } from './components/FullMenu'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Story } from './components/Story'
import { Visit } from './components/Visit'

export default function App() {
  return (
    <>
      <span id="top" aria-hidden="true" />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <FeaturedMenu />
        <FullMenu />
        <Story />
        <Gallery />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
