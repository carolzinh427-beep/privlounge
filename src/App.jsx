import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SectionDivider from './components/SectionDivider'
import MenuHighlights from './components/MenuHighlights'
import EventsSchedule from './components/EventsSchedule'
import TicketsVip from './components/TicketsVip'
import GallerySection from './components/GallerySection'
import LocationSection from './components/LocationSection'
import Footer from './components/Footer'
import ReservationModal from './components/ReservationModal'
import CardapioPage from './components/CardapioPage'

function isMenuPath() {
  return window.location.pathname.replace(/\/+$/, '') === '/cardapio'
}

export default function App() {
  const [modalState, setModalState] = useState(null)
  const [showCardapio, setShowCardapio] = useState(isMenuPath)

  useEffect(() => {
    const onPopState = () => {
      setShowCardapio(isMenuPath())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const openMenu = () => {
    if (!isMenuPath()) {
      window.history.pushState({}, '', '/cardapio')
    }
    setShowCardapio(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const backHome = () => {
    if (isMenuPath()) {
      window.history.pushState({}, '', '/')
    }
    setShowCardapio(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      {showCardapio ? (
        <CardapioPage onBackHome={backHome} onOpenModal={setModalState} />
      ) : (
        <>
          <Navbar onOpenModal={setModalState} onOpenMenu={openMenu} />

          <main className="flex-1">
            <Hero onOpenModal={setModalState} onOpenMenu={openMenu} />
            <SectionDivider />
            <MenuHighlights onOpenMenu={openMenu} />
            <SectionDivider />
            <EventsSchedule onOpenModal={setModalState} />
            <SectionDivider />
            <TicketsVip onOpenModal={setModalState} />
            <SectionDivider />
            <GallerySection />
            <SectionDivider />
            <LocationSection onOpenModal={setModalState} />
          </main>

          <Footer />
        </>
      )}

      <ReservationModal
        modalState={modalState}
        onClose={() => setModalState(null)}
      />
    </div>
  )
}
