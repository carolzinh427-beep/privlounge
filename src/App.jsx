import { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SectionDivider from './components/SectionDivider'
import MenuHighlights from './components/MenuHighlights'
import EventsSchedule from './components/EventsSchedule'
import GallerySection from './components/GallerySection'
import InstagramCta from './components/InstagramCta'
import LocationSection from './components/LocationSection'
import Footer from './components/Footer'
import ReservationModal from './components/ReservationModal'
import CardapioPage from './components/CardapioPage'
import EventDetailPage from './components/EventDetailPage'
import CartDrawer from './components/CartDrawer'
import AdminPage from './components/AdminPage'
import { loadSiteData, saveSiteData, resetSiteData } from './data/siteStore'

function parseRoute() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/adm' || path === '/admin') {
    return { page: 'adm', slug: null }
  }
  if (path === '/cardapio') {
    return { page: 'cardapio', slug: null }
  }
  if (path.startsWith('/evento/')) {
    const slug = decodeURIComponent(path.slice('/evento/'.length))
    return { page: 'evento', slug }
  }
  return { page: 'home', slug: null }
}

function loadInitialCart() {
  try {
    const raw = window.localStorage.getItem('priv_lounge_cart')
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export default function App() {
  const [modalState, setModalState] = useState(null)
  const [route, setRoute] = useState(parseRoute)
  const [siteData, setSiteData] = useState(loadSiteData)
  const [cartItems, setCartItems] = useState(loadInitialCart)
  const [cartOpen, setCartOpen] = useState(false)
  const savedHomeScrollRef = useRef(0)

  useEffect(() => {
    try {
      window.localStorage.setItem('priv_lounge_cart', JSON.stringify(cartItems))
    } catch {
      // ignore storage errors
    }
  }, [cartItems])

  useEffect(() => {
    const onPopState = () => {
      const next = parseRoute()
      setRoute(next)
      if (next.page === 'home') {
        requestAnimationFrame(() => {
          window.scrollTo({ top: savedHomeScrollRef.current, behavior: 'instant' })
        })
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const openMenu = () => {
    if (route.page === 'home') {
      savedHomeScrollRef.current = window.scrollY
    }
    window.history.pushState({}, '', '/cardapio')
    setRoute({ page: 'cardapio', slug: null })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const openEvent = (slug) => {
    if (route.page === 'home') {
      savedHomeScrollRef.current = window.scrollY
    }
    window.history.pushState({}, '', `/evento/${slug}`)
    setRoute({ page: 'evento', slug })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const backHome = () => {
    window.history.pushState({}, '', '/')
    setRoute({ page: 'home', slug: null })
    requestAnimationFrame(() => {
      window.scrollTo({ top: savedHomeScrollRef.current, behavior: 'instant' })
    })
  }

  const handleSaveSiteData = (nextData) => {
    const res = saveSiteData(nextData)
    if (res.ok) {
      setSiteData(nextData)
    }
    return res
  }

  const handleResetSiteData = () => {
    const defaults = resetSiteData()
    setSiteData(defaults)
    return defaults
  }

  const addToCart = (newItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === newItem.id)
      if (existing) {
        return prev.map((item) =>
          item.id === newItem.id ? { ...item, qty: item.qty + 1 } : item,
        )
      }
      return [...prev, { ...newItem, qty: 1 }]
    })
  }

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id))
      return
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty } : item)),
    )
  }

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const clearCart = () => setCartItems([])

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0)

  const activeEvent =
    route.page === 'evento'
      ? siteData.events.find((ev) => ev.slug === route.slug) || siteData.events[0]
      : null

  return (
    <div className="min-h-screen w-full max-w-[100vw] bg-[#050505] text-white flex flex-col overflow-x-clip">
      {route.page === 'adm' ? (
        <AdminPage
          siteData={siteData}
          onSaveSiteData={handleSaveSiteData}
          onResetSiteData={handleResetSiteData}
          onBackHome={backHome}
        />
      ) : route.page === 'cardapio' ? (
        <CardapioPage
          onBackHome={backHome}
          onOpenModal={setModalState}
          categories={siteData.menuCategories}
          contact={siteData.contact}
        />
      ) : route.page === 'evento' && activeEvent ? (
        <EventDetailPage
          event={activeEvent}
          contact={siteData.contact}
          onBackHome={backHome}
          cartItems={cartItems}
          cartCount={cartCount}
          onAddToCart={addToCart}
          onUpdateQty={updateQty}
          onOpenCart={() => setCartOpen(true)}
        />
      ) : (
        <>
          <Navbar
            onOpenModal={setModalState}
            onOpenMenu={openMenu}
            cartCount={cartCount}
            onOpenCart={() => setCartOpen(true)}
          />

          <main className="flex-1">
            <Hero onOpenModal={setModalState} onOpenMenu={openMenu} />
            <SectionDivider from="#050505" to="#0C0C11" />
            <MenuHighlights
              onOpenMenu={openMenu}
              drinks={siteData.topDrinks}
              petiscos={siteData.topPetiscos}
            />
            <SectionDivider from="#0C0C11" to="#050505" />
            <EventsSchedule onSelectEvent={openEvent} events={siteData.events} />
            <SectionDivider from="#050505" to="#0C0C11" />
            <GallerySection items={siteData.gallery} />
            <SectionDivider from="#0C0C11" to="#050505" />
            <InstagramCta contact={siteData.contact} />
            <SectionDivider from="#050505" to="#0C0C11" />
            <LocationSection onOpenModal={setModalState} contact={siteData.contact} />
            <SectionDivider from="#0C0C11" to="#050505" />
          </main>

          <Footer contact={siteData.contact} />
        </>
      )}

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
        contact={siteData.contact}
      />

      <ReservationModal
        modalState={modalState}
        onClose={() => setModalState(null)}
        contact={siteData.contact}
        events={siteData.events}
      />
    </div>
  )
}
