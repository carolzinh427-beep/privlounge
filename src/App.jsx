import { useState } from 'react'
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

export default function App() {
  const [modalState, setModalState] = useState(null)

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      <Navbar onOpenModal={setModalState} />

      <main className="flex-1">
        <Hero onOpenModal={setModalState} />
        <SectionDivider />
        <MenuHighlights />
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

      <ReservationModal
        modalState={modalState}
        onClose={() => setModalState(null)}
      />
    </div>
  )
}
