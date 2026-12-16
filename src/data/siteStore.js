import {
  CONTACT_INFO,
  TOP_DRINKS,
  TOP_PETISCOS,
  FULL_MENU_CATEGORIES,
  UPCOMING_EVENTS,
  GALLERY_ITEMS,
} from './loungeData'

const STORAGE_KEY = 'priv_lounge_site_data_v1'

export function getDefaultSiteData() {
  return {
    contact: { ...CONTACT_INFO },
    topDrinks: TOP_DRINKS.map((item) => ({ ...item })),
    topPetiscos: TOP_PETISCOS.map((item) => ({ ...item })),
    menuCategories: FULL_MENU_CATEGORIES.map((cat) => ({
      ...cat,
      items: cat.items.map((item) => ({ ...item })),
    })),
    events: UPCOMING_EVENTS.map((ev) => ({
      ...ev,
      schedule: ev.schedule.map((s) => ({ ...s })),
      ticketLots: ev.ticketLots.map((l) => ({ ...l, perks: [...l.perks] })),
      camarotes: ev.camarotes.map((c) => ({ ...c, perks: [...c.perks] })),
    })),
    gallery: GALLERY_ITEMS.map((item) => ({ ...item })),
  }
}

export function loadSiteData() {
  const defaults = getDefaultSiteData()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw)
    return {
      contact: { ...defaults.contact, ...(parsed.contact || {}) },
      topDrinks: Array.isArray(parsed.topDrinks) ? parsed.topDrinks : defaults.topDrinks,
      topPetiscos: Array.isArray(parsed.topPetiscos) ? parsed.topPetiscos : defaults.topPetiscos,
      menuCategories: Array.isArray(parsed.menuCategories)
        ? parsed.menuCategories
        : defaults.menuCategories,
      events: Array.isArray(parsed.events) ? parsed.events : defaults.events,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : defaults.gallery,
    }
  } catch {
    return defaults
  }
}

export function saveSiteData(data) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return { ok: true }
  } catch {
    return {
      ok: false,
      error: 'Limite de armazenamento atingido reduza o número de fotos pesadas',
    }
  }
}

export function resetSiteData() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
  return getDefaultSiteData()
}

export function buildWhatsappUrl(phoneDisplayOrDigits, message) {
  const digits = String(phoneDisplayOrDigits || '').replace(/\D/g, '')
  const full = digits.startsWith('55') ? digits : `55${digits}`
  const text = encodeURIComponent(
    message || 'Olá gostaria de informações sobre ingressos e camarotes no PRIV LOUNGE',
  )
  return `https://wa.me/${full}?text=${text}`
}

// Compresses uploaded image via Canvas so mobile photos save fast and cleanly in localStorage
export function compressImageFile(file, maxSize = 900, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Falha ao ler arquivo'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Imagem inválida'))
      img.onload = () => {
        let { width, height } = img
        if (width > maxSize || height > maxSize) {
          if (width >= height) {
            height = Math.round((height * maxSize) / width)
            width = maxSize
          } else {
            width = Math.round((width * maxSize) / height)
            height = maxSize
          }
        }
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)
        const dataUrl = canvas.toDataURL('image/jpeg', quality)
        resolve(dataUrl)
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}
