import { useState } from 'react'
import Head from 'next/head'
import PropTypes from 'prop-types'

const plans = {
  germany: [
    { name: 'GAME DE-1', location: 'Германия', vcpu: 2, ram: 4, nvme: 32, nvmeType: 'NVMe SSD', db: 1, ports: 1, net: '1 Гбит/с', priceUsd: 2.10, priceEur: 1.95, priceRub: 199 },
    { name: 'GAME DE-2', location: 'Германия', vcpu: 3, ram: 8, nvme: 64, nvmeType: 'NVMe SSD', db: 1, ports: 1, net: '1 Гбит/с', priceUsd: 4.50, priceEur: 4.15, priceRub: 429, featured: true },
    { name: 'GAME DE-3', location: 'Германия', vcpu: 4, ram: 12, nvme: 96, nvmeType: 'M.2 NVMe', db: 2, ports: 1, net: '1 Гбит/с', priceUsd: 6.50, priceEur: 6.00, priceRub: 619 },
    { name: 'GAME DE-4', location: 'Германия', vcpu: 6, ram: 18, nvme: 128, nvmeType: 'M.2 NVMe', db: 2, ports: 1, net: '1 Гбит/с', priceUsd: 9.20, priceEur: 8.50, priceRub: 879 },
    { name: 'GAME DE-5', location: 'Германия', vcpu: 8, ram: 24, nvme: 192, nvmeType: 'M.2 NVMe', db: 3, ports: 1, net: '1 Гбит/с', priceUsd: 12.70, priceEur: 11.75, priceRub: 1219 }
  ],
  bulgaria: [
    { name: 'GAME BG-1', location: 'Болгария', vcpu: 2, ram: 4, nvme: 32, nvmeType: 'NVMe SSD', db: 1, ports: 1, net: '1 Гбит/с', priceUsd: 1.90, priceEur: 1.75, priceRub: 179 },
    { name: 'GAME BG-2', location: 'Болгария', vcpu: 3, ram: 8, nvme: 64, nvmeType: 'NVMe SSD', db: 1, ports: 1, net: '1 Гбит/с', priceUsd: 3.90, priceEur: 3.60, priceRub: 369, featured: true },
    { name: 'GAME BG-3', location: 'Болгария', vcpu: 4, ram: 12, nvme: 96, nvmeType: 'M.2 NVMe', db: 2, ports: 1, net: '1 Гбит/с', priceUsd: 5.80, priceEur: 5.35, priceRub: 549 },
    { name: 'GAME BG-4', location: 'Болгария', vcpu: 6, ram: 18, nvme: 128, nvmeType: 'M.2 NVMe', db: 2, ports: 1, net: '1 Гбит/с', priceUsd: 8.20, priceEur: 7.60, priceRub: 779 },
    { name: 'GAME BG-5', location: 'Болгария', vcpu: 8, ram: 24, nvme: 192, nvmeType: 'M.2 NVMe', db: 3, ports: 1, net: '1 Гбит/с', priceUsd: 11.30, priceEur: 10.45, priceRub: 1079 }
  ]
}

const faqs = [
  { q: 'Как быстро активируется сервер после оплаты?', a: 'В большинстве случаев активация происходит автоматически в течение нескольких минут после успешной оплаты.' },
  { q: 'Есть ли защита от DDoS-атак?', a: 'Да, все наши серверы защищены многоуровневой DDoS-защитой L3-L7, которая фильтрует вредоносный трафик в реальном времени.' },
  { q: 'Можно ли позже перейти на другой тариф?', a: 'Конечно! Вы можете изменить тариф в любой момент через панель управления. Переход происходит мгновенно без потери данных.' },
  { q: 'Как работает поддержка?', a: 'Наша техническая поддержка доступна 24/7 через Discord и Telegram. Среднее время ответа — менее 15 минут.' }
]

function ServerIcon () {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  )
}

function ShieldIcon () {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function ZapIcon () {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
}

function MonitorIcon () {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  )
}

function CpuIcon () {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
      <rect x="9" y="9" width="6" height="6" />
      <line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" />
      <line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" />
      <line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="14" x2="23" y2="14" />
      <line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="14" x2="4" y2="14" />
    </svg>
  )
}

function HddIcon () {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="12" x2="2" y2="12" />
      <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
      <line x1="6" y1="16" x2="6.01" y2="16" /><line x1="10" y1="16" x2="10.01" y2="16" />
    </svg>
  )
}

function DatabaseIcon () {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  )
}

function WifiIcon () {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.55a11 11 0 0 1 14.08 0" />
      <path d="M1.42 9a16 16 0 0 1 21.16 0" />
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
      <line x1="12" y1="20" x2="12.01" y2="20" />
    </svg>
  )
}

function ChevronDownIcon ({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

ChevronDownIcon.propTypes = {
  className: PropTypes.string
}

function GlobeIcon () {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

function ArrowRightIcon () {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

function MemoryIcon () {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <line x1="6" y1="2" x2="6" y2="6" /><line x1="10" y1="2" x2="10" y2="6" />
      <line x1="14" y1="2" x2="14" y2="6" /><line x1="18" y1="2" x2="18" y2="6" />
    </svg>
  )
}

function PortIcon () {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
      <line x1="7" y1="2" x2="7" y2="22" />
      <line x1="17" y1="2" x2="17" y2="22" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <line x1="2" y1="7" x2="7" y2="7" />
      <line x1="2" y1="17" x2="7" y2="17" />
      <line x1="17" y1="7" x2="22" y2="7" />
      <line x1="17" y1="17" x2="22" y2="17" />
    </svg>
  )
}

function Header () {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50" style={{ background: 'rgba(10, 10, 10, 0.8)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <ServerIcon />
          </div>
          <span className="text-lg font-bold tracking-tight">AustoCloud</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Преимущества</a>
          <a href="#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Тарифы</a>
          <a href="#faq" className="text-sm text-gray-400 hover:text-white transition-colors">FAQ</a>
          <a href="#locations" className="text-sm text-gray-400 hover:text-white transition-colors">Локации</a>
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a href="#pricing" className="btn-primary text-sm py-2 px-5 no-underline">Выбрать тариф</a>
        </div>
        <button className="md:hidden text-gray-400 hover:text-white" onClick={() => setMenuOpen(!menuOpen)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen
              ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
              : <><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></>
            }
          </svg>
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-3" style={{ background: 'rgba(10, 10, 10, 0.95)' }}>
          <a href="#features" className="text-sm text-gray-400 hover:text-white py-2" onClick={() => setMenuOpen(false)}>Преимущества</a>
          <a href="#pricing" className="text-sm text-gray-400 hover:text-white py-2" onClick={() => setMenuOpen(false)}>Тарифы</a>
          <a href="#faq" className="text-sm text-gray-400 hover:text-white py-2" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a href="#locations" className="text-sm text-gray-400 hover:text-white py-2" onClick={() => setMenuOpen(false)}>Локации</a>
          <a href="#pricing" className="btn-primary text-sm py-2 px-5 text-center no-underline" onClick={() => setMenuOpen(false)}>Выбрать тариф</a>
        </div>
      )}
    </header>
  )
}

function Hero () {
  return (
    <section className="hero-gradient pt-32 pb-20 md:pt-44 md:pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <div className="location-dot" />
            <span className="text-xs font-medium tracking-widest uppercase text-gray-400">Профессиональный Minecraft-хостинг</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-6">
            <span className="gradient-text">Надёжный хостинг</span>
            <br />
            <span className="text-white">для вашего сервера.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
            AustoCloud — быстрый запуск серверов, стабильная работа с минимальными задержками и удобная панель управления.
          </p>
          <div className="flex flex-wrap gap-4 mb-16">
            <a href="#pricing" className="btn-primary no-underline">
              Выбрать тариф
              <ArrowRightIcon />
            </a>
            <a href="#features" className="btn-secondary no-underline">Почему мы</a>
          </div>
          <div className="flex flex-wrap gap-8 md:gap-12">
            {[
              { label: 'локации', value: 'DE / BG' },
              { label: 'диски', value: 'NVMe' },
              { label: 'поддержка', value: '24/7' },
              { label: 'защита', value: 'L3-L7' }
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="text-sm font-bold text-white">{item.value}</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Stats () {
  const stats = [
    { value: '99.9%', label: 'аптайм' },
    { value: '2', label: 'локации' },
    { value: '24/7', label: 'поддержка' },
    { value: '<1с', label: 'активация' }
  ]
  return (
    <section className="py-16 md:py-24 px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-3xl md:text-5xl font-extrabold text-white stat-glow mb-2">{stat.value}</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Features () {
  const features = [
    {
      icon: <ZapIcon />,
      badge: 'NVMe · Ryzen',
      title: 'Высокая производительность',
      desc: 'Современные процессоры AMD Ryzen и NVMe-накопители обеспечивают быструю загрузку миров и плавную работу даже с требовательными плагинами.'
    },
    {
      icon: <MonitorIcon />,
      badge: '24/7',
      title: 'Круглосуточный мониторинг',
      desc: 'Наша система мониторинга отслеживает состояние серверов 24/7, выявляя и устраняя проблемы до того, как они повлияют на игроков.'
    },
    {
      icon: <ShieldIcon />,
      badge: 'L3-L7',
      title: 'Надёжная защита',
      desc: 'Многоуровневая DDoS-защита L3-L7, стабильная сетевая инфраструктура и удобная панель управления для полного контроля над сервером.'
    }
  ]

  return (
    <section id="features" className="py-20 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 gradient-text">Почему выбирают нас</h2>
        <p className="text-gray-400 mb-16 max-w-2xl text-lg">
          Профессиональная инфраструктура для игровых серверов: современное оборудование, надёжная защита и удобные инструменты.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="glass-card-hover rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  {f.icon}
                </div>
                <span className="text-xs font-semibold tracking-wider uppercase text-gray-400">{f.badge}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PricingCard ({ plan, currency }) {
  const price = currency === 'usd' ? plan.priceUsd : currency === 'eur' ? plan.priceEur : plan.priceRub
  const symbol = currency === 'usd' ? '$' : currency === 'eur' ? '€' : '₽'
  const priceStr = currency === 'rub' ? Math.round(price) : price.toFixed(2)

  return (
    <div className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
      <div className="flex items-center gap-2 mb-1">
        <h3 className="text-lg font-bold text-white">{plan.name}</h3>
      </div>
      <p className="text-xs text-gray-500 mb-6">{plan.location} · Minecraft</p>
      <div className="mb-6">
        <span className="text-3xl font-extrabold text-white">{symbol}{priceStr}</span>
        <span className="text-sm text-gray-500 ml-1">/ мес</span>
      </div>
      <div className="space-y-3 mb-8">
        {[
          { icon: <CpuIcon />, label: 'vCPU', value: `${plan.vcpu} vCPU` },
          { icon: <MemoryIcon />, label: 'RAM', value: `${plan.ram} ГБ` },
          { icon: <HddIcon />, label: 'NVMe', value: `${plan.nvme} ГБ ${plan.nvmeType}` },
          { icon: <DatabaseIcon />, label: 'Базы данных', value: plan.db },
          { icon: <PortIcon />, label: 'Порты', value: plan.ports },
          { icon: <WifiIcon />, label: 'Сеть', value: plan.net }
        ].map((spec) => (
          <div key={spec.label} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-gray-400">
              {spec.icon}
              <span>{spec.label}</span>
            </div>
            <span className="text-gray-300 font-medium">{spec.value}</span>
          </div>
        ))}
      </div>
      <button className={plan.featured ? 'btn-primary w-full justify-center text-sm' : 'btn-secondary w-full justify-center text-sm'}>
        Выбрать тариф
        <ArrowRightIcon />
      </button>
    </div>
  )
}

PricingCard.propTypes = {
  plan: PropTypes.shape({
    name: PropTypes.string,
    location: PropTypes.string,
    vcpu: PropTypes.number,
    ram: PropTypes.number,
    nvme: PropTypes.number,
    nvmeType: PropTypes.string,
    db: PropTypes.number,
    ports: PropTypes.number,
    net: PropTypes.string,
    priceUsd: PropTypes.number,
    priceEur: PropTypes.number,
    priceRub: PropTypes.number,
    featured: PropTypes.bool
  }),
  currency: PropTypes.string
}

function Pricing () {
  const [location, setLocation] = useState('germany')
  const [currency, setCurrency] = useState('usd')

  const currentPlans = plans[location]

  return (
    <section id="pricing" className="py-20 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 gradient-text">Тарифы</h2>
          <p className="text-gray-400 text-lg">Подберите конфигурацию под ваш сервер и нужную локацию.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <div className="flex gap-2 mr-4">
            <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${location === 'germany' ? 'tab-active' : 'tab-inactive'}`} onClick={() => setLocation('germany')}>
              🇩🇪 Германия
            </button>
            <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${location === 'bulgaria' ? 'tab-active' : 'tab-inactive'}`} onClick={() => setLocation('bulgaria')}>
              🇧🇬 Болгария
            </button>
          </div>
          <div className="flex gap-2">
            {[
              { key: 'rub', label: '₽ RUB' },
              { key: 'eur', label: '€ EUR' },
              { key: 'usd', label: '$ USD' }
            ].map((c) => (
              <button key={c.key} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${currency === c.key ? 'tab-active' : 'tab-inactive'}`} onClick={() => setCurrency(c.key)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {currentPlans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} currency={currency} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ () {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-20 md:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 gradient-text">Частые вопросы</h2>
          <p className="text-gray-400 text-lg">Ответы на популярные вопросы о работе хостинга.</p>
        </div>
        <div className="space-y-0">
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <button
                className="w-full flex items-center justify-between py-5 text-left"
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              >
                <span className="text-white font-medium pr-4">{faq.q}</span>
                <ChevronDownIcon className={`text-gray-500 flex-shrink-0 transition-transform ${openIndex === i ? 'transform rotate-180' : ''}`} />
              </button>
              {openIndex === i && (
                <div className="pb-5 text-gray-400 text-sm leading-relaxed fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-8 mt-12 text-center">
          <h3 className="text-xl font-bold text-white mb-3">Нужна помощь с выбором?</h3>
          <p className="text-gray-400 text-sm mb-6">
            Если у вас возникли вопросы по выбору тарифа или вы хотите перенести проект с другого хостинга, наша поддержка всегда готова помочь.
          </p>
          <a href="#" className="btn-primary text-sm no-underline">Написать в поддержку</a>
        </div>
      </div>
    </section>
  )
}

function Locations () {
  return (
    <section id="locations" className="py-20 md:py-32 px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 gradient-text">Наши локации</h2>
          <p className="text-gray-400 text-lg">Серверы расположены в надёжных дата-центрах Европы.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { flag: '🇩🇪', name: 'Германия', city: 'Франкфурт', desc: 'Tier III дата-центр, NVMe SSD, AMD Ryzen', ping: '<10ms до Центральной Европы' },
            { flag: '🇧🇬', name: 'Болгария', city: 'София', desc: 'Tier III дата-центр, NVMe SSD, AMD Ryzen', ping: '<15ms до Восточной Европы' }
          ].map((loc) => (
            <div key={loc.name} className="glass-card-hover rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{loc.flag}</span>
                <div>
                  <h3 className="text-lg font-bold text-white">{loc.name}</h3>
                  <p className="text-xs text-gray-500">{loc.city}</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 mb-3">{loc.desc}</p>
              <div className="flex items-center gap-2">
                <div className="location-dot" style={{ width: 6, height: 6 }} />
                <span className="text-xs text-gray-500">{loc.ping}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer () {
  return (
    <footer className="py-12 px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.01)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.1)' }}>
                <ServerIcon />
              </div>
              <span className="text-lg font-bold">AustoCloud</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Профессиональный игровой хостинг для серверов Minecraft. Германия и Болгария.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Навигация</h4>
            <div className="flex flex-col gap-2">
              <a href="#features" className="text-sm text-gray-500 hover:text-white transition-colors">Преимущества</a>
              <a href="#pricing" className="text-sm text-gray-500 hover:text-white transition-colors">Тарифы</a>
              <a href="#faq" className="text-sm text-gray-500 hover:text-white transition-colors">FAQ</a>
              <a href="#locations" className="text-sm text-gray-500 hover:text-white transition-colors">Локации</a>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Документы</h4>
            <div className="flex flex-col gap-2">
              <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Условия использования</a>
              <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Политика конфиденциальности</a>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Поддержка</h4>
            <div className="flex flex-col gap-2">
              <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-2">
                <GlobeIcon /> Discord сервер
              </a>
              <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-2">
                <GlobeIcon /> Telegram канал
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <p className="text-xs text-gray-600">&copy; 2026 AustoCloud &middot; Все права защищены</p>
        </div>
      </div>
    </footer>
  )
}

export default function IndexPage () {
  return (
    <>
      <Head>
        <title>AustoCloud — Профессиональный Minecraft-хостинг</title>
        <meta name="description" content="AustoCloud — надёжный Minecraft-хостинг с серверами в Германии и Болгарии. NVMe SSD, AMD Ryzen, DDoS-защита L3-L7, поддержка 24/7." />
      </Head>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Features />
        <Pricing />
        <FAQ />
        <Locations />
      </main>
      <Footer />
    </>
  )
}
