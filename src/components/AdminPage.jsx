import { useState, useRef } from 'react'
import {
  Lock,
  Save,
  RotateCcw,
  Upload,
  Plus,
  Trash2,
  ArrowLeft,
  CheckCircle2,
  Phone,
  Sparkles,
  UtensilsCrossed,
  Music2,
  Images,
} from 'lucide-react'
import { compressImageFile, buildWhatsappUrl } from '../data/siteStore'

const ADMIN_PASS = 'priv2026'

function ImageUploadField({ value, onChange, label = 'Foto' }) {
  const inputRef = useRef(null)
  const [uploading, setUploading] = useState(false)

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const dataUrl = await compressImageFile(file)
      onChange(dataUrl)
    } catch {
      // ignore invalid file
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  return (
    <div className="flex items-center gap-3.5">
      <div className="w-18 h-18 rounded-xl overflow-hidden bg-[#15151C] border border-white/12 shrink-0 flex items-center justify-center">
        {value ? (
          <img src={value} alt={label} className="w-full h-full object-cover" />
        ) : (
          <Images className="w-6 h-6 text-zinc-600" />
        )}
      </div>

      <div className="flex-1 min-w-0 space-y-1.5">
        <p className="text-xs font-medium text-zinc-300">{label}</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FF1E8E]/15 border border-[#FF1E8E]/45 text-xs font-semibold text-[#FF66B2] hover:bg-[#FF1E8E]/25 transition-colors"
        >
          <Upload className="w-3.5 h-3.5" />
          {uploading ? 'Processando' : 'Enviar Foto'}
        </button>
      </div>
    </div>
  )
}

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-[#15151C] border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF1E8E]'

export default function AdminPage({ siteData, onSaveSiteData, onResetSiteData, onBackHome }) {
  const [authed, setAuthed] = useState(() => {
    try {
      return window.sessionStorage.getItem('priv_adm_auth') === '1'
    } catch {
      return false
    }
  })
  const [passInput, setPassInput] = useState('')
  const [passError, setPassError] = useState(false)

  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(siteData)))
  const [activeTab, setActiveTab] = useState('contato')
  const [selectedMenuCatId, setSelectedMenuCatId] = useState(
    siteData.menuCategories[0]?.id || 'drinks-com-alcool',
  )
  const [toast, setToast] = useState('')

  const showToast = (msg) => {
    setToast(msg)
    window.setTimeout(() => setToast(''), 2800)
  }

  const handleLogin = (e) => {
    e.preventDefault()
    if (passInput.trim().toLowerCase() === ADMIN_PASS) {
      try {
        window.sessionStorage.setItem('priv_adm_auth', '1')
      } catch {
        // ignore
      }
      setAuthed(true)
      setPassError(false)
    } else {
      setPassError(true)
    }
  }

  const handleSave = () => {
    const cleanPhoneDigits = String(draft.contact.phoneDisplay || '').replace(/\D/g, '')
    const whatsappNumber = cleanPhoneDigits.startsWith('55')
      ? cleanPhoneDigits
      : `55${cleanPhoneDigits}`
    const updated = {
      ...draft,
      contact: {
        ...draft.contact,
        whatsappNumber,
        whatsappUrl: buildWhatsappUrl(draft.contact.phoneDisplay),
      },
    }
    const res = onSaveSiteData(updated)
    if (res?.ok === false) {
      showToast(res.error || 'Erro ao salvar')
    } else {
      setDraft(updated)
      showToast('Alterações salvas no site')
    }
  }

  const handleReset = () => {
    const defaults = onResetSiteData()
    setDraft(JSON.parse(JSON.stringify(defaults)))
    showToast('Dados padrão restaurados')
  }

  // ==================== LOGIN SCREEN ====================
  if (!authed) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center p-5">
        <div className="w-full max-w-sm glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-3">
            <img
              src="/images/logo-priv.png"
              alt="Logo PRIV"
              className="w-16 h-16 mx-auto rounded-full object-cover ring-2 ring-[#FF1E8E]/60 shadow-[0_0_24px_rgba(255,30,142,0.45)]"
            />
            <h1 className="font-display text-3xl tracking-wider uppercase text-white">
              Painel <span className="text-[#FF1E8E] neon-text">ADM</span>
            </h1>
            <p className="text-xs text-zinc-400">
              Digite a senha de acesso para editar o site
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Lock className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={passInput}
                onChange={(e) => {
                  setPassInput(e.target.value)
                  setPassError(false)
                }}
                placeholder="Senha de acesso"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#15151C] border border-white/12 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF1E8E]"
              />
            </div>

            {passError && (
              <p className="text-xs text-[#FF66B2] text-center">
                Senha incorreta tente novamente
              </p>
            )}

            <button
              type="submit"
              className="neon-button cursor-pointer w-full py-3.5 rounded-full text-sm font-semibold text-white"
            >
              Entrar no Painel
            </button>
          </form>

          <div className="text-center pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={onBackHome}
              className="cursor-pointer inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Voltar para o site
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Helpers for updating nested slices
  const updateContact = (field, val) => {
    setDraft((prev) => ({
      ...prev,
      contact: { ...prev.contact, [field]: val },
    }))
  }

  const updateListField = (key, index, field, val) => {
    setDraft((prev) => ({
      ...prev,
      [key]: prev[key].map((item, i) => (i === index ? { ...item, [field]: val } : item)),
    }))
  }

  const updateMenuItem = (catId, itemIndex, field, val) => {
    setDraft((prev) => ({
      ...prev,
      menuCategories: prev.menuCategories.map((cat) =>
        cat.id === catId
          ? {
              ...cat,
              items: cat.items.map((it, i) => (i === itemIndex ? { ...it, [field]: val } : it)),
            }
          : cat,
      ),
    }))
  }

  const addMenuItem = (catId) => {
    setDraft((prev) => ({
      ...prev,
      menuCategories: prev.menuCategories.map((cat) =>
        cat.id === catId
          ? {
              ...cat,
              items: [
                ...cat.items,
                {
                  id: `item-${Date.now()}`,
                  name: 'Novo Item',
                  tag: 'Novidade',
                  price: 'R$ 40',
                  description: 'Descrição do item',
                  image: '',
                },
              ],
            }
          : cat,
      ),
    }))
  }

  const deleteMenuItem = (catId, itemIndex) => {
    setDraft((prev) => ({
      ...prev,
      menuCategories: prev.menuCategories.map((cat) =>
        cat.id === catId
          ? { ...cat, items: cat.items.filter((_, i) => i !== itemIndex) }
          : cat,
      ),
    }))
  }

  const updateEventField = (evIdx, field, val) => {
    setDraft((prev) => ({
      ...prev,
      events: prev.events.map((ev, i) => (i === evIdx ? { ...ev, [field]: val } : ev)),
    }))
  }

  const updateEventLot = (evIdx, lotIdx, field, val) => {
    setDraft((prev) => ({
      ...prev,
      events: prev.events.map((ev, i) => {
        if (i !== evIdx) return ev
        return {
          ...ev,
          ticketLots: ev.ticketLots.map((lot, j) => {
            if (j !== lotIdx) return lot
            if (field === 'priceValue') {
              const num = Number(String(val).replace(/\D/g, '')) || 0
              return { ...lot, priceValue: num, priceDisplay: `R$ ${num}` }
            }
            return { ...lot, [field]: val }
          }),
        }
      }),
    }))
  }

  const updateEventCamarote = (evIdx, camIdx, field, val) => {
    setDraft((prev) => ({
      ...prev,
      events: prev.events.map((ev, i) => {
        if (i !== evIdx) return ev
        return {
          ...ev,
          camarotes: ev.camarotes.map((cam, j) => {
            if (j !== camIdx) return cam
            if (field === 'priceValue') {
              const num = Number(String(val).replace(/\D/g, '')) || 0
              return { ...cam, priceValue: num, priceDisplay: `R$ ${num}` }
            }
            return { ...cam, [field]: val }
          }),
        }
      }),
    }))
  }

  const addEvent = () => {
    const id = `ev-${Date.now()}`
    setDraft((prev) => ({
      ...prev,
      events: [
        ...prev.events,
        {
          id,
          slug: `novo-evento-${Date.now()}`,
          dayLabel: 'SEX 01 JAN',
          time: '22h00',
          title: 'NOVO SHOW PRIV',
          djHeadline: 'DJ Convidado e Resident Priv',
          genre: 'Open Format',
          image: '/images/event-pink-velvet.jpg',
          about: 'Noite exclusiva no PRIV LOUNGE',
          schedule: [{ time: '22h00', act: 'Abertura da Casa' }],
          ticketLots: [
            {
              id: `${id}-l1`,
              name: 'Pista VIP',
              lotLabel: 'Primeiro Lote',
              priceValue: 90,
              priceDisplay: 'R$ 90',
              status: 'Disponível',
              perks: ['Acesso prioritário sem fila'],
            },
          ],
          camarotes: [
            {
              id: `${id}-c1`,
              name: 'Camarote Pink Privê',
              capacity: 'Até 8 pessoas',
              consumacao: 'R$ 1800 em consumação',
              priceValue: 2400,
              priceDisplay: 'R$ 2400',
              perks: ['Mesa exclusiva com vista do palco'],
            },
          ],
        },
      ],
    }))
  }

  const deleteEvent = (evIdx) => {
    setDraft((prev) => ({
      ...prev,
      events: prev.events.filter((_, i) => i !== evIdx),
    }))
  }

  const addGalleryPhoto = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const dataUrl = await compressImageFile(file)
      setDraft((prev) => ({
        ...prev,
        gallery: [
          ...prev.gallery,
          {
            id: `gal-${Date.now()}`,
            title: 'Foto PRIV LOUNGE',
            subtitle: '',
            tag: 'PRIV CLUB',
            image: dataUrl,
          },
        ],
      }))
    } catch {
      // ignore
    } finally {
      e.target.value = ''
    }
  }

  const deleteGalleryPhoto = (idx) => {
    setDraft((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, i) => i !== idx),
    }))
  }

  const TABS = [
    { id: 'contato', label: 'Contato', icon: Phone },
    { id: 'destaques', label: 'Destaques', icon: Sparkles },
    { id: 'cardapio', label: 'Cardápio', icon: UtensilsCrossed },
    { id: 'lineup', label: 'Lineup', icon: Music2 },
    { id: 'galeria', label: 'Galeria', icon: Images },
  ]

  const activeMenuCategory =
    draft.menuCategories.find((c) => c.id === selectedMenuCatId) || draft.menuCategories[0]

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-28">
      {/* Mobile-First Sticky Top Bar */}
      <header className="sticky top-0 z-40 bg-[#09090E]/92 backdrop-blur-xl border-b border-white/10 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackHome}
            className="cursor-pointer inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-300 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ver Site</span>
          </button>

          <span className="font-display text-lg tracking-wider uppercase text-white">
            ADM <span className="text-[#FF1E8E]">PRIV</span>
          </span>

          <button
            type="button"
            onClick={handleSave}
            className="neon-button cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Salvar</span>
          </button>
        </div>

        {/* Scrollable Mobile Tabs */}
        <div
          className="max-w-3xl mx-auto flex gap-2 overflow-x-auto pt-3 pb-0.5"
          style={{ scrollbarWidth: 'none' }}
        >
          {TABS.map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[#FF1E8E] text-white shadow-[0_0_16px_rgba(255,30,142,0.45)]'
                    : 'bg-[#121218] text-zinc-400 border border-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            )
          })}
        </div>
      </header>

      {/* Save Toast */}
      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#121218] border border-[#FF1E8E] text-xs sm:text-sm font-semibold text-white shadow-[0_10px_35px_rgba(255,30,142,0.35)] flex items-center gap-2 whitespace-nowrap">
          <CheckCircle2 className="w-4 h-4 text-[#FF66B2]" />
          {toast}
        </div>
      )}

      {/* Main Mobile-First Form Container */}
      <main className="max-w-3xl mx-auto px-4 pt-6 space-y-6">
        {/* ==================== TAB: CONTATO ==================== */}
        {activeTab === 'contato' && (
          <div className="glass-card rounded-2xl p-5 space-y-4">
            <h2 className="font-display text-2xl tracking-wider uppercase text-white">
              Dados de Contato
            </h2>

            <div className="space-y-3.5">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Cidade ou Endereço</label>
                <input
                  type="text"
                  value={draft.contact.city}
                  onChange={(e) => {
                    updateContact('city', e.target.value)
                    updateContact('address', e.target.value)
                  }}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">WhatsApp e Telefone</label>
                <input
                  type="tel"
                  value={draft.contact.phoneDisplay}
                  onChange={(e) => updateContact('phoneDisplay', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Horário de Funcionamento</label>
                <input
                  type="text"
                  value={draft.contact.hours}
                  onChange={(e) => updateContact('hours', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Link do Instagram</label>
                <input
                  type="url"
                  value={draft.contact.instagram}
                  onChange={(e) => updateContact('instagram', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB: DESTAQUES HOME ==================== */}
        {activeTab === 'destaques' && (
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="font-display text-2xl tracking-wider uppercase text-white">
                Drinks Mais Pedidos na Home
              </h2>
              {draft.topDrinks.map((drink, idx) => (
                <div key={drink.id} className="glass-card rounded-2xl p-4 sm:p-5 space-y-3.5">
                  <ImageUploadField
                    label={`Foto Drink ${idx + 1}`}
                    value={drink.image}
                    onChange={(val) => updateListField('topDrinks', idx, 'image', val)}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Nome</label>
                      <input
                        type="text"
                        value={drink.name}
                        onChange={(e) => updateListField('topDrinks', idx, 'name', e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Valor</label>
                        <input
                          type="text"
                          value={drink.price}
                          onChange={(e) =>
                            updateListField('topDrinks', idx, 'price', e.target.value)
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Selo</label>
                        <input
                          type="text"
                          value={drink.tag}
                          onChange={(e) => updateListField('topDrinks', idx, 'tag', e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Descrição</label>
                    <textarea
                      rows={2}
                      value={drink.description}
                      onChange={(e) =>
                        updateListField('topDrinks', idx, 'description', e.target.value)
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl tracking-wider uppercase text-white">
                Petiscos em Destaque na Home
              </h2>
              {draft.topPetiscos.map((food, idx) => (
                <div key={food.id} className="glass-card rounded-2xl p-4 sm:p-5 space-y-3.5">
                  <ImageUploadField
                    label={`Foto Petisco ${idx + 1}`}
                    value={food.image}
                    onChange={(val) => updateListField('topPetiscos', idx, 'image', val)}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Nome</label>
                      <input
                        type="text"
                        value={food.name}
                        onChange={(e) =>
                          updateListField('topPetiscos', idx, 'name', e.target.value)
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Valor</label>
                        <input
                          type="text"
                          value={food.price}
                          onChange={(e) =>
                            updateListField('topPetiscos', idx, 'price', e.target.value)
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Selo</label>
                        <input
                          type="text"
                          value={food.tag}
                          onChange={(e) =>
                            updateListField('topPetiscos', idx, 'tag', e.target.value)
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Descrição</label>
                    <textarea
                      rows={2}
                      value={food.description}
                      onChange={(e) =>
                        updateListField('topPetiscos', idx, 'description', e.target.value)
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB: CARDÁPIO COMPLETO ==================== */}
        {activeTab === 'cardapio' && activeMenuCategory && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl tracking-wider uppercase text-white">
                Cardápio Completo
              </h2>
              <button
                type="button"
                onClick={() => addMenuItem(activeMenuCategory.id)}
                className="neon-button cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-white"
              >
                <Plus className="w-3.5 h-3.5" />
                Novo Item
              </button>
            </div>

            {/* Category selector */}
            <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
              {draft.menuCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedMenuCatId(cat.id)}
                  className={`cursor-pointer shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium ${
                    selectedMenuCatId === cat.id
                      ? 'bg-[#E5C27A] text-black font-semibold'
                      : 'bg-[#121218] text-zinc-400 border border-white/10'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {activeMenuCategory.items.map((item, idx) => (
                <div key={item.id} className="glass-card rounded-2xl p-4 space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <ImageUploadField
                      label="Foto do Item"
                      value={item.image}
                      onChange={(val) =>
                        updateMenuItem(activeMenuCategory.id, idx, 'image', val)
                      }
                    />
                    <button
                      type="button"
                      onClick={() => deleteMenuItem(activeMenuCategory.id, idx)}
                      aria-label="Excluir item"
                      className="cursor-pointer p-2 rounded-xl bg-white/5 text-zinc-400 hover:text-[#FF66B2] hover:bg-white/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Nome</label>
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) =>
                          updateMenuItem(activeMenuCategory.id, idx, 'name', e.target.value)
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Valor</label>
                        <input
                          type="text"
                          value={item.price}
                          onChange={(e) =>
                            updateMenuItem(activeMenuCategory.id, idx, 'price', e.target.value)
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Selo</label>
                        <input
                          type="text"
                          value={item.tag || ''}
                          onChange={(e) =>
                            updateMenuItem(activeMenuCategory.id, idx, 'tag', e.target.value)
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Descrição</label>
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) =>
                        updateMenuItem(activeMenuCategory.id, idx, 'description', e.target.value)
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB: LINEUP & SHOWS ==================== */}
        {activeTab === 'lineup' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl tracking-wider uppercase text-white">
                Lineup DJs e Shows
              </h2>
              <button
                type="button"
                onClick={addEvent}
                className="neon-button cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-white"
              >
                <Plus className="w-3.5 h-3.5" />
                Novo Show
              </button>
            </div>

            {draft.events.map((ev, evIdx) => (
              <div key={ev.id} className="glass-card rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <ImageUploadField
                    label="Foto do Show"
                    value={ev.image}
                    onChange={(val) => updateEventField(evIdx, 'image', val)}
                  />
                  <button
                    type="button"
                    onClick={() => deleteEvent(evIdx)}
                    aria-label="Excluir show"
                    className="cursor-pointer p-2 rounded-xl bg-white/5 text-zinc-400 hover:text-[#FF66B2] hover:bg-white/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Data</label>
                    <input
                      type="text"
                      value={ev.dayLabel}
                      onChange={(e) => updateEventField(evIdx, 'dayLabel', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Horário</label>
                    <input
                      type="text"
                      value={ev.time}
                      onChange={(e) => updateEventField(evIdx, 'time', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Nome do Show</label>
                    <input
                      type="text"
                      value={ev.title}
                      onChange={(e) => updateEventField(evIdx, 'title', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">DJs e Atrações</label>
                    <input
                      type="text"
                      value={ev.djHeadline}
                      onChange={(e) => updateEventField(evIdx, 'djHeadline', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Sobre o Show</label>
                  <textarea
                    rows={2}
                    value={ev.about}
                    onChange={(e) => updateEventField(evIdx, 'about', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>

                {/* Lots Pricing */}
                <div className="pt-2 border-t border-white/10 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FF66B2]">
                    Lotes e Valores
                  </p>
                  {ev.ticketLots.map((lot, lotIdx) => (
                    <div key={lot.id} className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={lot.name}
                        onChange={(e) => updateEventLot(evIdx, lotIdx, 'name', e.target.value)}
                        placeholder="Setor"
                        className={INPUT_CLASS}
                      />
                      <input
                        type="text"
                        value={lot.lotLabel}
                        onChange={(e) => updateEventLot(evIdx, lotIdx, 'lotLabel', e.target.value)}
                        placeholder="Lote"
                        className={INPUT_CLASS}
                      />
                      <input
                        type="number"
                        value={lot.priceValue}
                        onChange={(e) =>
                          updateEventLot(evIdx, lotIdx, 'priceValue', e.target.value)
                        }
                        placeholder="Valor R$"
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>

                {/* Camarotes Pricing */}
                <div className="pt-2 border-t border-white/10 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E5C27A]">
                    Camarotes e Valores
                  </p>
                  {ev.camarotes.map((cam, camIdx) => (
                    <div key={cam.id} className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={cam.name}
                        onChange={(e) =>
                          updateEventCamarote(evIdx, camIdx, 'name', e.target.value)
                        }
                        placeholder="Camarote"
                        className={INPUT_CLASS}
                      />
                      <input
                        type="text"
                        value={cam.consumacao}
                        onChange={(e) =>
                          updateEventCamarote(evIdx, camIdx, 'consumacao', e.target.value)
                        }
                        placeholder="Consumação"
                        className={INPUT_CLASS}
                      />
                      <input
                        type="number"
                        value={cam.priceValue}
                        onChange={(e) =>
                          updateEventCamarote(evIdx, camIdx, 'priceValue', e.target.value)
                        }
                        placeholder="Valor R$"
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ==================== TAB: GALERIA ==================== */}
        {activeTab === 'galeria' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl tracking-wider uppercase text-white">
                Fotos da Galeria
              </h2>
              <label className="neon-button cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-white">
                <Plus className="w-3.5 h-3.5" />
                Adicionar Foto
                <input
                  type="file"
                  accept="image/*"
                  onChange={addGalleryPhoto}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {draft.gallery.map((photo, idx) => (
                <div key={photo.id} className="glass-card rounded-2xl p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <ImageUploadField
                      label={`Foto ${idx + 1}`}
                      value={photo.image}
                      onChange={(val) => updateListField('gallery', idx, 'image', val)}
                    />
                    <button
                      type="button"
                      onClick={() => deleteGalleryPhoto(idx)}
                      aria-label="Remover foto"
                      className="cursor-pointer p-2 rounded-xl bg-white/5 text-zinc-400 hover:text-[#FF66B2] hover:bg-white/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reset to defaults */}
        <div className="pt-4 flex justify-center">
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-400 hover:text-white hover:border-white/25 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restaurar dados padrão do site
          </button>
        </div>
      </main>

      {/* Fixed Bottom Save Bar for One-Thumb Mobile Ergonomics */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-[#09090E]/92 backdrop-blur-xl border-t border-white/10 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="neon-button cursor-pointer flex-1 py-3 rounded-full text-sm font-semibold text-white flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Salvar Todas as Alterações
          </button>
        </div>
      </div>
    </div>
  )
}
