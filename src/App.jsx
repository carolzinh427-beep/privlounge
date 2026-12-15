import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MenuHighlights from './components/MenuHighlights'
import EventsSchedule from './components/EventsSchedule'
import TicketsVip from './components/TicketsVip'
import Footer from './components/Footer'
import ReservationModal from './components/ReservationModal'

export default function App() {
  const [modalState, setModalState] = useState(null)

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      <Navbar onOpenModal={setModalState} />

      <main className="flex-1">
        <Hero onOpenModal={setModalState} />
        <MenuHighlights />
        <EventsSchedule onOpenModal={setModalState} />
        <TicketsVip onOpenModal={setModalState} />
      </main>

      <Footer />

      <ReservationModal
        modalState={modalState}
        onClose={() => setModalState(null)}
      />
    </div>
  )
}
