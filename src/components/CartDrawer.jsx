import { useState, useEffect } from 'react'
import { X, ShoppingBag, Plus, Minus, Trash2, CheckCircle2, MessageCircle } from 'lucide-react'
import { CONTACT_INFO } from '../data/loungeData'

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  contact = CONTACT_INFO,
}) {
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [checkoutDone, setCheckoutDone] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    setCheckoutDone(false)
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const total = items.reduce((sum, item) => sum + item.priceValue * item.qty, 0)
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0)

  const orderLines = items
    .map(
      (item) =>
        `${item.qty}x ${item.name} ${item.lotLabel || ''} ${item.eventTitle} R$ ${item.priceValue * item.qty}`,
    )
    .join(', ')

  const whatsappText = encodeURIComponent(
    `Olá PRIV LOUNGE quero finalizar meu pedido VIP Nome ${customerName || 'Convidado VIP'} WhatsApp ${customerPhone || ''} Itens ${orderLines} Total R$ ${total}`,
  )
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${whatsappText}`

  const handleCheckout = (e) => {
    e.preventDefault()
    setCheckoutDone(true)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de Ingressos e Camarotes"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-[#0A0A0E] border-l border-[#FF1E8E]/30 shadow-[-20px_0_60px_rgba(0,0,0,0.9)] flex flex-col"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FF1E8E]/20 border border-[#FF1E8E]/45 flex items-center justify-center text-[#FF66B2]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display text-xl tracking-wider uppercase text-white">
                Seu Carrinho
              </h2>
              <p className="text-xs text-zinc-400">
                {totalCount} {totalCount === 1 ? 'item selecionado' : 'itens selecionados'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="cursor-pointer p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {checkoutDone ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#FF1E8E]/20 border border-[#FF1E8E]/50 flex items-center justify-center text-[#FF66B2]">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl tracking-wider uppercase text-white">
                Pedido Pronto para Confirmação
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Obrigado <strong className="text-white">{customerName}</strong> clique abaixo para concluir seu pagamento e emissão do passe VIP direto com nosso concierge
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onClearCart()}
                className="neon-button inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-semibold text-white"
              >
                <MessageCircle className="w-4 h-4" />
                Finalizar no WhatsApp VIP
              </a>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-14 space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-500">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="text-sm text-zinc-300 font-medium">Seu carrinho está vazio</p>
              <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                Escolha um evento no Lineup para selecionar ingressos, lotes ou camarotes exclusivos
              </p>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#121218] border border-white/10 p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF66B2]">
                        {item.eventDay} {item.eventTitle}
                      </span>
                      <h3 className="text-sm font-semibold text-white mt-0.5">
                        {item.name} {item.lotLabel ? item.lotLabel : ''}
                      </h3>
                      <p className="text-xs text-[#E5C27A] font-medium mt-0.5">
                        R$ {item.priceValue} cada
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label="Remover item"
                      className="cursor-pointer p-1.5 rounded-lg text-zinc-500 hover:text-[#FF66B2] hover:bg-white/5 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#09090D] border border-white/10 px-2 py-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        aria-label="Diminuir quantidade"
                        className="cursor-pointer w-6 h-6 rounded-full flex items-center justify-center text-zinc-300 hover:bg-white/10 hover:text-white"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-semibold text-white min-w-[20px] text-center">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        aria-label="Aumentar quantidade"
                        className="cursor-pointer w-6 h-6 rounded-full flex items-center justify-center text-zinc-300 hover:bg-white/10 hover:text-white"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-bold text-[#E5C27A]">
                      R$ {item.priceValue * item.qty}
                    </span>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Footer Checkout */}
        {items.length > 0 && !checkoutDone && (
          <form
            onSubmit={handleCheckout}
            className="px-6 py-5 border-t border-white/10 bg-[#07070A] space-y-3.5"
          >
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-400">Total do Pedido</span>
              <span className="text-2xl font-bold text-[#E5C27A]">R$ {total}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Seu nome completo"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141B] border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF1E8E]"
              />
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="WhatsApp 27 99501 9111"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141B] border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF1E8E]"
              />
            </div>

            <button
              type="submit"
              className="neon-button cursor-pointer w-full py-3.5 rounded-full text-sm font-semibold text-white tracking-wide"
            >
              Finalizar Compra VIP
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
