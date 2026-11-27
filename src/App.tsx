import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  Check,
  Crown,
  Gift,
  Leaf,
  List,
  MagnifyingGlass,
  Minus,
  Plus,
  ShoppingBag,
  Sparkle,
  Star,
  X,
} from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n'

type Category = 'dark' | 'milk' | 'white' | 'gifts'
type Localized = { en: string; ar: string }

interface Product {
  id: string
  category: Category
  cacao: number | null
  price: number
  name: Localized
  origin: Localized
  notes: Localized
  gradient: string
}

const PRODUCTS: Product[] = [
  { id: 'noir-70', category: 'dark', cacao: 70, price: 14, name: { en: 'Noir 70% — Ecuador', ar: 'نوار 70% — الإكوادور' }, origin: { en: 'Single-origin · Ecuador', ar: 'مصدر واحد · الإكوادور' }, notes: { en: 'Black cherry, molasses, warm spice', ar: 'كرز أسود، دبس سكر، توابل دافئة' }, gradient: 'linear-gradient(135deg,#3b2418,#1d0f08)' },
  { id: 'noir-85', category: 'dark', cacao: 85, price: 16, name: { en: 'Noir 85% — Ghana', ar: 'نوار 85% — غانا' }, origin: { en: 'Single-origin · Ghana', ar: 'مصدر واحد · غانا' }, notes: { en: 'Espresso, dried fig, dark honey', ar: 'إسبريسو، تين مجفف، عسل داكن' }, gradient: 'linear-gradient(135deg,#2b1a12,#120906)' },
  { id: 'noir-100', category: 'dark', cacao: 100, price: 18, name: { en: 'Noir 100% — Peru', ar: 'نوار 100% — بيرو' }, origin: { en: 'Single-origin · Peru', ar: 'مصدر واحد · بيرو' }, notes: { en: 'Pure cacao, earthy, bold finish', ar: 'كاكاو نقي، نكهة ترابية، نهاية جريئة' }, gradient: 'linear-gradient(135deg,#1a0e07,#000000)' },
  { id: 'velvet-milk', category: 'milk', cacao: 45, price: 12, name: { en: 'Velvet Milk 45%', ar: 'حليب مخملي 45%' }, origin: { en: 'Milk chocolate · Ecuador', ar: 'شوكولاتة بالحليب · الإكوادور' }, notes: { en: 'Caramel, hazelnut, creamy malt', ar: 'كراميل، بندق، شعير كريمي' }, gradient: 'linear-gradient(135deg,#8a5a33,#5c3a1e)' },
  { id: 'honey-milk', category: 'milk', cacao: 38, price: 12, name: { en: 'Honey Milk 38%', ar: 'حليب بالعسل 38%' }, origin: { en: 'Milk chocolate · Ghana', ar: 'شوكولاتة بالحليب · غانا' }, notes: { en: 'Wild honey, cream, toasted biscuit', ar: 'عسل بري، قشدة، بسكويت محمص' }, gradient: 'linear-gradient(135deg,#a4713f,#7a4e24)' },
  { id: 'golden-white', category: 'white', cacao: 32, price: 13, name: { en: 'Golden White 32%', ar: 'بيضاء ذهبية 32%' }, origin: { en: 'White chocolate · cocoa butter', ar: 'شوكولاتة بيضاء · زبدة كاكاو' }, notes: { en: 'Vanilla bean, pistachio, golden honey', ar: 'فانيليا، فستق، عسل ذهبي' }, gradient: 'linear-gradient(135deg,#f3e2b8,#d9b96a)' },
  { id: 'sea-salt-truffles', category: 'gifts', cacao: null, price: 24, name: { en: 'Sea Salt Truffles · Box of 9', ar: 'ترافل ملح البحر · علبة 9 قطع' }, origin: { en: 'Dark ganache · flaked sea salt', ar: 'غاناش داكن · ملح بحر' }, notes: { en: 'Dark ganache, sea salt, cocoa nib', ar: 'غاناش داكن، ملح بحر، حبيبات كاكاو' }, gradient: 'linear-gradient(135deg,#4a2e1e,#241207)' },
  { id: 'praline-truffles', category: 'gifts', cacao: null, price: 28, name: { en: 'Praline Truffles · Box of 12', ar: 'ترافل برالينيه · علبة 12 قطعة' }, origin: { en: 'Hazelnut praline · cocoa dust', ar: 'برالينيه بندق · غبار كاكاو' }, notes: { en: 'Hazelnut praline, milk chocolate, cocoa dust', ar: 'برالينيه بندق، شوكولاتة بالحليب، غبار كاكاو' }, gradient: 'linear-gradient(135deg,#6b4226,#3a2110)' },
  { id: 'gold-collection', category: 'gifts', cacao: null, price: 48, name: { en: 'The Gold Collection · 6 Bars', ar: 'المجموعة الذهبية · 6 ألواح' }, origin: { en: 'Gift box · six signature bars', ar: 'علبة هدية · ستة ألواح مميزة' }, notes: { en: 'Six signature bars, gold foil, hand-written card', ar: 'ستة ألواح مميزة، ورق ذهبي، بطاقة بخط اليد' }, gradient: 'linear-gradient(135deg,#c9a227,#8a6d14)' },
  { id: 'grand-box', category: 'gifts', cacao: null, price: 72, name: { en: 'Noir & Gold Grand Box · 12 Pieces', ar: 'العلبة الكبرى · 12 قطعة' }, origin: { en: 'Gift box · bars & truffles', ar: 'علبة هدية · ألواح وترافل' }, notes: { en: 'Bars and truffles, gold ribbon, tasting guide', ar: 'ألواح وترافل، شريط ذهبي، دليل تذوق' }, gradient: 'linear-gradient(135deg,#2b1a12,#c9a227)' },
]

const BARS = PRODUCTS.filter((p) => p.category !== 'gifts')
const BOX_FEE = 6
const CART_KEY = 'noir-gold-cart'

interface CartItem {
  key: string
  name: string
  price: number
  qty: number
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartItem[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function ChocolateBarVisual({ gradient, label }: { gradient: string; label: string }) {
  return (
    <div
      className="relative mx-auto h-36 w-28 overflow-hidden rounded-xl shadow-lg"
      style={{ background: gradient }}
      role="img"
      aria-label={label}
    >
      <div className="absolute inset-2 grid grid-cols-3 gap-1.5">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="rounded-[4px] bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-2px_3px_rgba(0,0,0,0.35)]" />
        ))}
      </div>
      <div className="absolute bottom-1.5 left-0 right-0 text-center text-[9px] font-bold tracking-[0.25em] text-[#e6c65c]">
        NOIR &amp; GOLD
      </div>
    </div>
  )
}

function CacaoPodArt() {
  return (
    <svg viewBox="0 0 320 260" className="h-auto w-full max-w-md" role="img" aria-label="Cacao pods and a chocolate bar">
      <defs>
        <radialGradient id="goldGlow" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#f3d97a" />
          <stop offset="55%" stopColor="#e6c65c" />
          <stop offset="100%" stopColor="#c9a227" />
        </radialGradient>
        <linearGradient id="podGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8b64c" />
          <stop offset="100%" stopColor="#9a6b1d" />
        </linearGradient>
        <linearGradient id="podBrown" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8a5a33" />
          <stop offset="100%" stopColor="#4a2e1e" />
        </linearGradient>
        <linearGradient id="barDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4a2e1e" />
          <stop offset="100%" stopColor="#1d0f08" />
        </linearGradient>
      </defs>
      <circle cx="160" cy="130" r="118" fill="url(#goldGlow)" opacity="0.35" />
      <circle cx="160" cy="130" r="96" fill="none" stroke="#c9a227" strokeWidth="1.5" strokeDasharray="3 6" />
      {/* cacao pod 1 */}
      <g transform="rotate(-18 95 120)">
        <ellipse cx="95" cy="120" rx="42" ry="72" fill="url(#podGold)" />
        <path d="M95 52 Q 78 120 95 188 M95 52 Q 112 120 95 188" fill="none" stroke="#7a5510" strokeWidth="2" opacity="0.6" />
        <path d="M95 48 Q 88 34 78 26" fill="none" stroke="#6b4226" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* cacao pod 2 */}
      <g transform="rotate(14 225 130)">
        <ellipse cx="225" cy="130" rx="38" ry="64" fill="url(#podBrown)" />
        <path d="M225 70 Q 210 130 225 190 M225 70 Q 240 130 225 190" fill="none" stroke="#2b1a12" strokeWidth="2" opacity="0.6" />
        <path d="M225 66 Q 232 52 242 46" fill="none" stroke="#6b4226" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* chocolate piece */}
      <g transform="rotate(-8 160 200)">
        <rect x="118" y="168" width="96" height="64" rx="8" fill="url(#barDark)" stroke="#c9a227" strokeWidth="2" />
        <rect x="126" y="176" width="24" height="24" rx="3" fill="#5c3a1e" />
        <rect x="154" y="176" width="24" height="24" rx="3" fill="#5c3a1e" />
        <rect x="182" y="176" width="24" height="24" rx="3" fill="#5c3a1e" />
        <rect x="126" y="204" width="24" height="20" rx="3" fill="#5c3a1e" />
        <rect x="154" y="204" width="24" height="20" rx="3" fill="#5c3a1e" />
        <rect x="182" y="204" width="24" height="20" rx="3" fill="#c9a227" />
      </g>
      {/* cacao beans */}
      <ellipse cx="70" cy="215" rx="12" ry="8" fill="#4a2e1e" transform="rotate(-20 70 215)" />
      <ellipse cx="252" cy="60" rx="12" ry="8" fill="#6b4226" transform="rotate(25 252 60)" />
      <ellipse cx="270" cy="205" rx="10" ry="7" fill="#2b1a12" transform="rotate(-30 270 205)" />
    </svg>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<'all' | Category>('all')
  const [cart, setCart] = useState<CartItem[]>(() => loadCart())
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeStep, setActiveStep] = useState(1)
  const [giftPicks, setGiftPicks] = useState<string[]>([])
  const [toast, setToast] = useState('')
  const [email, setEmail] = useState('')
  const [newsMsg, setNewsMsg] = useState('')
  const [newsError, setNewsError] = useState(false)
  const [order, setOrder] = useState<string | null>(null)
  const [justAdded, setJustAdded] = useState<string | null>(null)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('noir-gold-lang', lang)
    } catch {
      // storage unavailable
    }
  }, [lang])

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart))
    } catch {
      // storage unavailable
    }
  }, [cart])

  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(id)
  }, [toast])

  useEffect(() => {
    if (!justAdded) return
    const id = window.setTimeout(() => setJustAdded(null), 1400)
    return () => window.clearTimeout(id)
  }, [justAdded])

  const cartCount = useMemo(() => cart.reduce((n, i) => n + i.qty, 0), [cart])
  const subtotal = useMemo(() => cart.reduce((n, i) => n + i.qty * i.price, 0), [cart])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false
      if (!q) return true
      const hay = `${p.name.en} ${p.name.ar} ${p.notes.en} ${p.notes.ar} ${p.origin.en} ${p.origin.ar}`.toLowerCase()
      return hay.includes(q)
    })
  }, [query, category])

  function addToCart(key: string, name: string, price: number) {
    setCart((prev) => {
      const found = prev.find((i) => i.key === key)
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
      return [...prev, { key, name, price, qty: 1 }]
    })
    setJustAdded(key)
  }

  function changeQty(key: string, delta: number) {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    )
  }

  function checkout() {
    if (cart.length === 0) return
    const num = `NG-${Math.floor(1000 + Math.random() * 9000)}`
    setOrder(num)
    setCart([])
  }

  const giftTotal = useMemo(
    () => giftPicks.reduce((n, id) => n + (BARS.find((b) => b.id === id)?.price ?? 0), 0) + (giftPicks.length ? BOX_FEE : 0),
    [giftPicks],
  )

  function toggleGiftPick(id: string) {
    setGiftPicks((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 3 ? prev : [...prev, id],
    )
  }

  function addGiftBox() {
    if (giftPicks.length !== 3) return
    const names = giftPicks.map((id) => BARS.find((b) => b.id === id)?.name[lang] ?? id).join(' + ')
    addToCart(`gift-box-${Date.now()}`, `${t('gifting.yourBox')}: ${names}`, giftTotal)
    setGiftPicks([])
    setToast(t('gifting.boxAdded'))
    setCartOpen(true)
  }

  function subscribe() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setNewsError(true)
      setNewsMsg(t('footer.invalidEmail'))
      return
    }
    setNewsError(false)
    setNewsMsg(t('footer.subscribed'))
    setEmail('')
  }

  const steps = [
    { n: 1, key: 'step1', icon: Leaf },
    { n: 2, key: 'step2', icon: Sparkle },
    { n: 3, key: 'step3', icon: Star },
    { n: 4, key: 'step4', icon: Crown },
    { n: 5, key: 'step5', icon: Gift },
  ]
  const tabs: Array<'all' | Category> = ['all', 'dark', 'milk', 'white', 'gifts']

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#f7f0e3] text-[#2b1a12]">
      {/* Top nav */}
      <header className="sticky top-0 z-40 border-b border-[#e2d3b3] bg-[#f7f0e3]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2b1a12] text-[#e6c65c]">
              <Crown size={20} weight="fill" />
            </span>
            <span className="font-display text-lg font-bold tracking-wide sm:text-xl">
              NOIR <span className="gold-text">&amp; GOLD</span>
            </span>
          </a>
          <nav className="ml-4 hidden items-center gap-5 text-sm font-semibold md:flex">
            <a href="#bars" className="hover:text-[#9a7b1a]">{t('nav.bars')}</a>
            <a href="#gifts" className="hover:text-[#9a7b1a]">{t('nav.gifts')}</a>
            <a href="#story" className="hover:text-[#9a7b1a]">{t('nav.story')}</a>
          </nav>
          <div className="ms-auto hidden items-center gap-2 sm:flex">
            <div className="relative">
              <MagnifyingGlass size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-[#6b4226]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('nav.searchPlaceholder')}
                aria-label={t('nav.searchPlaceholder')}
                className="w-44 rounded-full border border-[#d9c69a] bg-white/80 py-2 ps-9 pe-3 text-sm outline-none placeholder:text-[#a08a6a] focus:border-[#c9a227] lg:w-56"
              />
            </div>
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="rounded-full border border-[#c9a227] px-3 py-2 text-xs font-bold text-[#6b4226] hover:bg-[#c9a227] hover:text-white"
            >
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <button
              onClick={() => setCartOpen(true)}
              aria-label={t('nav.cart')}
              className="relative rounded-full bg-[#2b1a12] p-2.5 text-[#e6c65c] hover:bg-[#4a2e1e]"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c9a227] px-1 text-[11px] font-bold text-[#2b1a12]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
          <button
            className="ms-auto rounded-full border border-[#d9c69a] p-2 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={t('nav.menu')}
          >
            {menuOpen ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-[#e2d3b3] px-4 py-3 md:hidden">
            <div className="relative mb-3">
              <MagnifyingGlass size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-[#6b4226]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('nav.searchPlaceholder')}
                aria-label={t('nav.searchPlaceholder')}
                className="w-full rounded-full border border-[#d9c69a] bg-white/80 py-2 ps-9 pe-3 text-sm outline-none focus:border-[#c9a227]"
              />
            </div>
            <div className="flex flex-col gap-2 text-sm font-semibold">
              <a href="#bars" onClick={() => setMenuOpen(false)}>{t('nav.bars')}</a>
              <a href="#gifts" onClick={() => setMenuOpen(false)}>{t('nav.gifts')}</a>
              <a href="#story" onClick={() => setMenuOpen(false)}>{t('nav.story')}</a>
              <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="w-fit rounded-full border border-[#c9a227] px-3 py-1.5 text-xs font-bold">
                {lang === 'en' ? 'العربية' : 'English'}
              </button>
              <button onClick={() => { setMenuOpen(false); setCartOpen(true) }} className="flex w-fit items-center gap-2 rounded-full bg-[#2b1a12] px-4 py-2 text-white">
                <ShoppingBag size={16} /> {t('nav.cart')} ({cartCount})
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c9a227] bg-white/60 px-3 py-1 text-xs font-bold tracking-wide text-[#6b4226]">
            <Sparkle size={14} className="text-[#c9a227]" /> {t('hero.badge')}
          </span>
          <h1 className="font-display mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {t('hero.title')}
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#6b4226] sm:text-lg">{t('hero.subtitle')}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#bars"
              className="inline-flex items-center gap-2 rounded-full bg-[#c9a227] px-6 py-3 text-sm font-bold text-[#2b1a12] shadow-lg shadow-[#c9a227]/30 hover:bg-[#e6c65c]"
            >
              {t('hero.orderNow')} <ArrowRight size={16} />
            </a>
            <a href="#story" className="inline-flex items-center gap-2 rounded-full border-2 border-[#2b1a12] px-6 py-3 text-sm font-bold hover:bg-[#2b1a12] hover:text-white">
              {t('hero.explore')}
            </a>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-[#e2d3b3] pt-6">
            {[
              { v: t('hero.stat1Value'), l: t('hero.stat1Label') },
              { v: t('hero.stat2Value'), l: t('hero.stat2Label') },
              { v: t('hero.stat3Value'), l: t('hero.stat3Label') },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-2xl font-bold text-[#9a7b1a]">{s.v}</dt>
                <dd className="mt-1 text-xs leading-snug text-[#6b4226]">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <div className="animate-floaty">
            <CacaoPodArt />
          </div>
          <p className="text-center text-xs font-semibold tracking-wide text-[#a08a6a]">{t('hero.visualCaption')}</p>
          <span className="absolute end-2 top-2 rounded-full bg-[#2b1a12] px-3 py-1 text-xs font-bold text-[#e6c65c]">
            {t('app.demo')}
          </span>
        </div>
      </section>

      {/* Product grid */}
      <section id="bars" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">{t('products.title')}</h2>
            <p className="mt-2 text-sm text-[#6b4226]">{t('products.subtitle')}</p>
          </div>
          <span className="rounded-full bg-[#efe3cd] px-3 py-1 text-xs font-bold text-[#6b4226]">{t('app.demoNote')}</span>
        </div>
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label={t('products.title')}>
          {tabs.map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={category === tab}
              onClick={() => setCategory(tab)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                category === tab ? 'bg-[#2b1a12] text-[#e6c65c]' : 'border border-[#d9c69a] bg-white/70 hover:border-[#c9a227]'
              }`}
            >
              {t(`products.${tab}`)}
            </button>
          ))}
        </div>
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#d9c69a] bg-white/60 p-10 text-center">
            <p className="font-display text-xl font-bold">{t('products.noResults')}</p>
            <p className="mt-2 text-sm text-[#6b4226]">{t('products.noResultsHint')}</p>
            <button onClick={() => { setQuery(''); setCategory('all') }} className="mt-4 rounded-full bg-[#2b1a12] px-5 py-2 text-sm font-bold text-white">
              {t('products.all')}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <article key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-[#e8dcc0] bg-white shadow-sm transition hover:shadow-lg">
                <div className="bg-[#efe3cd] px-4 pt-5 pb-3">
                  <ChocolateBarVisual gradient={p.gradient} label={p.name[lang]} />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#f7f0e3] px-2 py-0.5 text-[11px] font-bold text-[#6b4226]">
                      {p.cacao !== null ? `${p.cacao}% ${t('products.cacao')}` : t('products.gifts')}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold text-[#9a7b1a]">
                      <Star size={13} weight="fill" /> 4.9
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-lg font-bold leading-snug">{p.name[lang]}</h3>
                  <p className="mt-1 text-xs font-semibold text-[#a08a6a]">{p.origin[lang]}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#6b4226]">
                    <span className="font-bold text-[#2b1a12]">{t('products.notes')}: </span>
                    {p.notes[lang]}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <span className="font-display text-xl font-bold">${p.price}</span>
                    <button
                      onClick={() => addToCart(p.id, p.name[lang], p.price)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition ${
                        justAdded === p.id ? 'bg-[#2e7d32] text-white' : 'bg-[#c9a227] text-[#2b1a12] hover:bg-[#e6c65c]'
                      }`}
                    >
                      {justAdded === p.id ? <Check size={16} /> : <Plus size={16} />}
                      {justAdded === p.id ? t('products.added') : t('products.addToCart')}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Craft / Story stepper */}
      <section id="story" className="scroll-mt-24 bg-[#2b1a12] py-16 text-[#f7f0e3]">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">{t('craft.title')}</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#d9c69a]">{t('craft.subtitle')}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {steps.map((s) => (
              <button
                key={s.n}
                onClick={() => setActiveStep(s.n)}
                aria-pressed={activeStep === s.n}
                className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${
                  activeStep === s.n ? 'bg-[#c9a227] text-[#2b1a12]' : 'border border-[#6b4226] text-[#e6c65c] hover:border-[#c9a227]'
                }`}
              >
                <s.icon size={16} />
                <span>{s.n}. {t(`craft.${s.key}.title`)}</span>
              </button>
            ))}
          </div>
          <div className="mt-6 max-w-2xl rounded-2xl border border-[#6b4226] bg-[#4a2e1e]/60 p-6">
            {steps.map((s) =>
              activeStep === s.n ? (
                <div key={s.n}>
                  <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#e6c65c]">
                    <s.icon size={16} /> {t('craft.title')} — {s.n} / 5
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-bold">{t(`craft.${s.key}.title`)}</h3>
                  <p className="mt-3 leading-relaxed text-[#efe3cd]">{t(`craft.${s.key}.desc`)}</p>
                </div>
              ) : null,
            )}
          </div>
        </div>
      </section>

      {/* Gifting / build a box */}
      <section id="gifts" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">{t('gifting.title')}</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#6b4226]">{t('gifting.subtitle')}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          <div className="rounded-2xl border border-[#e8dcc0] bg-white p-5 lg:col-span-2">
            <h3 className="font-display text-xl font-bold">{t('gifting.yourBox')}</h3>
            <p className="mt-1 text-xs font-semibold text-[#a08a6a]">
              {giftPicks.length} / 3 {t('gifting.picked')} · {t('gifting.chooseBars')}
            </p>
            {giftPicks.length === 0 ? (
              <p className="mt-4 rounded-xl bg-[#f7f0e3] p-4 text-sm text-[#6b4226]">{t('gifting.empty')}</p>
            ) : (
              <ul className="mt-4 space-y-2">
                {giftPicks.map((id) => {
                  const b = BARS.find((x) => x.id === id)!
                  return (
                    <li key={id} className="flex items-center justify-between gap-2 rounded-xl bg-[#f7f0e3] px-3 py-2 text-sm font-semibold">
                      <span>{b.name[lang]}</span>
                      <span className="flex items-center gap-2">
                        <span>${b.price}</span>
                        <button onClick={() => toggleGiftPick(id)} aria-label={t('cart.remove')} className="rounded-full bg-white p-1 hover:text-red-700">
                          <X size={14} />
                        </button>
                      </span>
                    </li>
                  )
                })}
                <li className="flex items-center justify-between px-3 py-1 text-sm text-[#6b4226]">
                  <span>{t('gifting.boxFee')}</span>
                  <span>${BOX_FEE}</span>
                </li>
              </ul>
            )}
            <div className="mt-4 flex items-center justify-between border-t border-[#e8dcc0] pt-4">
              <span className="font-bold">{t('gifting.total')}</span>
              <span className="font-display text-2xl font-bold">${giftTotal}</span>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={addGiftBox}
                disabled={giftPicks.length !== 3}
                className="flex-1 rounded-full bg-[#c9a227] px-4 py-3 text-sm font-bold text-[#2b1a12] hover:bg-[#e6c65c] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {t('gifting.addBox')}
              </button>
              <button onClick={() => setGiftPicks([])} className="rounded-full border border-[#d9c69a] px-4 py-3 text-sm font-bold hover:border-[#c9a227]">
                {t('gifting.clear')}
              </button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            {BARS.map((b) => {
              const picked = giftPicks.includes(b.id)
              return (
                <button
                  key={b.id}
                  onClick={() => toggleGiftPick(b.id)}
                  aria-pressed={picked}
                  className={`flex items-center gap-3 rounded-2xl border p-3 text-start transition ${
                    picked ? 'border-[#c9a227] bg-[#fff8e1] ring-2 ring-[#c9a227]/40' : 'border-[#e8dcc0] bg-white hover:border-[#c9a227]'
                  }`}
                >
                  <span className="h-14 w-11 shrink-0 rounded-md shadow" style={{ background: b.gradient }} />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold">{b.name[lang]}</span>
                    <span className="block text-xs text-[#6b4226]">{b.notes[lang]}</span>
                    <span className="mt-1 block text-sm font-bold">${b.price}</span>
                  </span>
                  <span className={`ms-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${picked ? 'bg-[#c9a227] text-white' : 'border border-[#d9c69a] text-[#a08a6a]'}`}>
                    {picked ? <Check size={14} /> : <Plus size={14} />}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Footer + newsletter */}
      <footer className="bg-[#2b1a12] py-12 text-[#f7f0e3]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-2">
          <div>
            <p className="font-display text-2xl font-bold">
              NOIR <span className="gold-text">&amp; GOLD</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#d9c69a]">{t('footer.newsletterText')}</p>
            <p className="mt-6 text-xs text-[#a08a6a]">{t('footer.rights')}</p>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold">{t('footer.newsletterTitle')}</h3>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('footer.placeholder')}
                aria-label={t('footer.placeholder')}
                className="flex-1 rounded-full border border-[#6b4226] bg-[#4a2e1e]/60 px-4 py-3 text-sm text-white outline-none placeholder:text-[#a08a6a] focus:border-[#c9a227]"
              />
              <button onClick={subscribe} className="rounded-full bg-[#c9a227] px-6 py-3 text-sm font-bold text-[#2b1a12] hover:bg-[#e6c65c]">
                {t('footer.subscribe')}
              </button>
            </div>
            {newsMsg && (
              <p className={`mt-3 text-sm font-semibold ${newsError ? 'text-red-300' : 'text-[#e6c65c]'}`}>{newsMsg}</p>
            )}
          </div>
        </div>
      </footer>

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <button aria-label={t('cart.close')} onClick={() => setCartOpen(false)} className="absolute inset-0 bg-black/50" />
          <aside className="absolute end-0 top-0 flex h-full w-full max-w-md flex-col bg-[#f7f0e3] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e2d3b3] px-5 py-4">
              <h2 className="font-display text-xl font-bold">{t('cart.title')}</h2>
              <button onClick={() => setCartOpen(false)} aria-label={t('cart.close')} className="rounded-full border border-[#d9c69a] p-2 hover:border-[#c9a227]">
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {order ? (
                <div className="rounded-2xl border border-[#c9a227] bg-white p-6 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#2e7d32] text-white">
                    <Check size={24} />
                  </span>
                  <p className="font-display mt-4 text-xl font-bold">{t('cart.orderConfirmed')}</p>
                  <p className="mt-2 text-sm text-[#6b4226]">
                    {t('cart.orderNumber')}: <span className="font-bold text-[#2b1a12]">{order}</span>
                  </p>
                  <p className="mt-1 text-xs text-[#a08a6a]">{t('cart.checkoutDemo')}</p>
                  <button
                    onClick={() => { setOrder(null); setCartOpen(false) }}
                    className="mt-5 rounded-full bg-[#2b1a12] px-5 py-2.5 text-sm font-bold text-white"
                  >
                    {t('cart.continueShopping')}
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center">
                  <ShoppingBag size={40} className="mx-auto text-[#d9c69a]" />
                  <p className="font-display mt-4 text-lg font-bold">{t('cart.empty')}</p>
                  <p className="mt-1 text-sm text-[#6b4226]">{t('cart.emptyHint')}</p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {cart.map((item) => (
                    <li key={item.key} className="flex items-center gap-3 rounded-2xl border border-[#e8dcc0] bg-white p-3">
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold">{item.name}</span>
                        <span className="text-sm text-[#6b4226]">${item.price} × {item.qty}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <button onClick={() => changeQty(item.key, -1)} aria-label={t('cart.quantity')} className="rounded-full border border-[#d9c69a] p-1.5 hover:border-[#c9a227]">
                          <Minus size={14} />
                        </button>
                        <span className="w-6 text-center text-sm font-bold">{item.qty}</span>
                        <button onClick={() => changeQty(item.key, 1)} aria-label={t('cart.quantity')} className="rounded-full border border-[#d9c69a] p-1.5 hover:border-[#c9a227]">
                          <Plus size={14} />
                        </button>
                      </span>
                      <span className="w-14 text-end text-sm font-bold">${item.price * item.qty}</span>
                      <button onClick={() => setCart((prev) => prev.filter((i) => i.key !== item.key))} aria-label={t('cart.remove')} className="rounded-full p-1 text-[#a08a6a] hover:text-red-700">
                        <X size={16} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {!order && cart.length > 0 && (
              <div className="border-t border-[#e2d3b3] px-5 py-4">
                <div className="flex items-center justify-between">
                  <span className="font-bold">{t('cart.subtotal')}</span>
                  <span className="font-display text-2xl font-bold">${subtotal}</span>
                </div>
                <p className="mt-1 text-xs text-[#a08a6a]">{t('cart.checkoutDemo')}</p>
                <button
                  onClick={checkout}
                  className="mt-3 w-full rounded-full bg-[#c9a227] py-3 text-sm font-bold text-[#2b1a12] hover:bg-[#e6c65c]"
                >
                  {t('cart.checkout')} — ${subtotal}
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#2b1a12] px-5 py-3 text-sm font-bold text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  )
}
