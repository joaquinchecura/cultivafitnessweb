import { useState } from 'react';
import { Link } from 'react-router';
import {
  Check,
  ArrowRight,
  Gift,
  CalendarDays,
  Sparkles,
  Users,
  Dumbbell,
  CreditCard,
  CalendarClock,
  LayoutGrid,
  LifeBuoy,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Navbar } from '../sections/Navbar';
import { useLanguage, type Lang } from '../i18n/LanguageContext';
import { Footer } from '../sections/Footer';
import { SeoHead } from '../components/SeoHead';

/* ============================================================
   PRECIOS: editá todo desde acá
   ============================================================ */

/*
  Escalera por cantidad de clientes activos, inspirada en TrueCoach
  (5 clientes $20 · 20 clientes $53 · 50 clientes $107, según una comparativa de 2026).
  VERIFICÁ los valores actuales en su web antes de publicar, y ajustá los tuyos.
  El anual = 10 meses (2 meses gratis), igual que tu idea original de $200 vs $240.
*/
const TIERS = [
  { clients: 5, monthly: 20, annual: 200 },
  { clients: 20, monthly: 53, annual: 530 },
  { clients: 50, monthly: 107, annual: 1070 },
];

const TRIAL_DAYS = 14; // competidores dan 14-30 días; 7 es poco para cargar clientes reales

const WHATSAPP_NUMBER = '5491123970926';
const waUrl = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const usd = (n: number, lang: Lang) => `$${n.toLocaleString(lang === 'es' ? 'es-AR' : 'en-US')}`;

interface Plan {
  id: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  price: string;
  unit: string;
  note: string;
  badge?: string;
  savings?: string;
  features: string[];
  cta: string;
  href: string;
  featured: boolean;
}

/* ---------- Textos (ES / EN) ---------- */
const es = {
  seoTitle: 'Precios de MANAGER | Cultiva Fitness',
  seoDesc: (days: number, from: string) =>
    `Probá MANAGER gratis ${days} días. Planes desde ${from} USD por mes según tu cantidad de clientes, con todas las apps y soporte incluidos.`,
  label: 'PRECIOS',
  title: 'Elegí según tus clientes. Todo el ecosistema incluido.',
  subtitle:
    'MANAGER y todas las apps de Cultiva, con soporte directo. Todos los planes tienen las mismas funciones: solo cambia la cantidad de clientes activos.',
  tierQuestion: '¿Cuántos clientes activos gestionás?',
  tierUpTo: (n: number) => `Hasta ${n}`,
  currencyNote: 'Precios en dólares estadounidenses (USD). Cancelás cuando quieras.',
  moreThan50: '¿Más de 50 clientes? Escribinos.',
  moreThan50Wa: 'Hola! Tengo más de 50 clientes / un centro con varios profesionales y quiero un plan a medida de MANAGER',
  bestValue: 'Mejor valor',
  includedTitle: 'Todo incluido en cualquier plan',
  includedSubtitle:
    'Las mismas funciones y las mismas apps en todos los planes: solo cambia la cantidad de clientes activos.',
  faqTitle: 'Preguntas sobre los planes',
  moreDoubts: '¿Más dudas?',
  backHome: 'Volvé al inicio',
  orWhatsapp: 'o escribinos por WhatsApp.',
  clientsLabel: (n: number) => `Hasta ${n} clientes activos`,
  perMonthNote: (v: string) => `Equivale a $${v} por mes`,
  monthsFree: (n: number) => `${n} meses gratis`,
  savings: (v: string) => `Ahorrás ${v} USD al año`,
  trial: {
    name: 'Prueba gratis',
    tagline: 'Probá todo el ecosistema sin compromiso.',
    unit: (d: number) => `por ${d} días`,
    note: 'Sin tarjeta de crédito',
    features: ['MANAGER completo', 'Acceso a todas las apps', 'Sin tarjeta de crédito', 'Sin compromiso al terminar'],
    cta: 'Empezar prueba gratis',
    wa: 'Hola! Quiero empezar la prueba gratis de MANAGER',
  },
  monthly: {
    name: 'Mensual',
    tagline: 'Flexibilidad total, mes a mes.',
    unit: 'USD por mes',
    note: 'Cancelás cuando quieras',
    features: ['MANAGER completo + todas las apps', 'Soporte directo', 'Sin permanencia'],
    cta: 'Elegir plan mensual',
    wa: (n: number) => `Hola! Quiero contratar el plan mensual de MANAGER (hasta ${n} clientes)`,
  },
  annual: {
    name: 'Anual',
    tagline: 'El mejor precio para tu negocio.',
    unit: 'USD por año',
    features: ['Todo lo del plan mensual', 'Precio fijo por 12 meses'],
    cta: 'Elegir plan anual',
    wa: (n: number) => `Hola! Quiero contratar el plan anual de MANAGER (hasta ${n} clientes)`,
  },
  included: [
    { title: 'Gestión de clientes', desc: 'Fichas, historial, evolución y alta por link o QR.' },
    { title: 'Rutinas y ejercicios', desc: 'Biblioteca de más de 800 ejercicios y generador de rutinas.' },
    { title: 'Pagos y membresías', desc: 'Planes, cobros y alertas de vencimiento en un panel.' },
    { title: 'Agenda y turnos', desc: 'Clases, reservas y agenda de todo tu equipo.' },
    { title: 'Todas las apps', desc: 'Nutrición, evaluaciones, running, biomecánica y más, para tus clientes.' },
    { title: 'Soporte directo', desc: 'Hablás con quien construye el producto, por WhatsApp o email.' },
  ],
  /*
    TEXTO DE EJEMPLO: revisá cada respuesta antes de publicar.
    Definí qué es un "cliente activo" (ej: con membresía vigente o con rutina asignada).
  */
  faqs: [
    {
      q: '¿Necesito tarjeta para la prueba gratis?',
      a: 'No. Empezás la prueba sin cargar ningún medio de pago y decidís al final si seguís.',
    },
    {
      q: '¿Cómo funciona el límite de clientes?',
      a: 'Cada plan incluye hasta cierta cantidad de clientes activos (5, 20 o 50). Todos los planes tienen las mismas funciones y las mismas apps: solo cambia cuántos clientes gestionás. Si crecés, pasás al plan siguiente cuando quieras. [DEFINIR: qué cuenta como cliente activo]',
    },
    {
      q: '¿Y si tengo más de 50 clientes o un centro con varios profesionales?',
      a: 'Escribinos y armamos un plan a tu medida.',
    },
    {
      q: '¿Puedo pasar del plan mensual al anual?',
      a: 'Sí, cuando quieras. Escribinos y te lo cambiamos sin perder nada de tu información.',
    },
    {
      q: '¿Cómo se paga?',
      a: 'Estamos en acceso temprano: coordinamos el alta y el medio de pago con vos por WhatsApp o email.',
    },
    {
      q: '¿Qué pasa con mis datos si cancelo?',
      a: 'Son tuyos. Podés descargarlos en CSV, listos para abrir en Excel, desde Configuración.',
    },
  ],
};

const en: typeof es = {
  seoTitle: 'MANAGER Pricing | Cultiva Fitness',
  seoDesc: (days, from) =>
    `Try MANAGER free for ${days} days. Plans from ${from} USD per month depending on your number of clients, with all the apps and support included.`,
  label: 'PRICING',
  title: 'Choose by your number of clients. The whole ecosystem included.',
  subtitle:
    'MANAGER and all the Cultiva apps, with direct support. Every plan has the same features: only the number of active clients changes.',
  tierQuestion: 'How many active clients do you manage?',
  tierUpTo: (n) => `Up to ${n}`,
  currencyNote: 'Prices in US dollars (USD). Cancel anytime.',
  moreThan50: 'More than 50 clients? Message us.',
  moreThan50Wa: "Hi! I have more than 50 clients / a center with several professionals and I'd like a custom MANAGER plan",
  bestValue: 'Best value',
  includedTitle: 'Everything included in every plan',
  includedSubtitle:
    'The same features and the same apps in every plan: only the number of active clients changes.',
  faqTitle: 'Questions about the plans',
  moreDoubts: 'More questions?',
  backHome: 'Back to home',
  orWhatsapp: 'or message us on WhatsApp.',
  clientsLabel: (n) => `Up to ${n} active clients`,
  perMonthNote: (v) => `Equivalent to $${v} per month`,
  monthsFree: (n) => `${n} months free`,
  savings: (v) => `You save ${v} USD a year`,
  trial: {
    name: 'Free trial',
    tagline: 'Try the whole ecosystem, no strings attached.',
    unit: (d) => `for ${d} days`,
    note: 'No credit card required',
    features: ['Full MANAGER', 'Access to all the apps', 'No credit card required', 'No commitment when it ends'],
    cta: 'Start free trial',
    wa: "Hi! I'd like to start the free MANAGER trial",
  },
  monthly: {
    name: 'Monthly',
    tagline: 'Total flexibility, month to month.',
    unit: 'USD per month',
    note: 'Cancel anytime',
    features: ['Full MANAGER + all the apps', 'Direct support', 'No lock-in'],
    cta: 'Choose monthly plan',
    wa: (n) => `Hi! I'd like to get the MANAGER monthly plan (up to ${n} clients)`,
  },
  annual: {
    name: 'Annual',
    tagline: 'The best price for your business.',
    unit: 'USD per year',
    features: ['Everything in the monthly plan', 'Fixed price for 12 months'],
    cta: 'Choose annual plan',
    wa: (n) => `Hi! I'd like to get the MANAGER annual plan (up to ${n} clients)`,
  },
  included: [
    { title: 'Client management', desc: 'Files, history, progress and sign-up by link or QR.' },
    { title: 'Workouts and exercises', desc: 'A library of 800+ exercises and a workout generator.' },
    { title: 'Payments and memberships', desc: 'Plans, billing and expiry alerts in one panel.' },
    { title: 'Schedule and bookings', desc: 'Classes, bookings and your whole team’s schedule.' },
    { title: 'All the apps', desc: 'Nutrition, assessments, running, biomechanics and more, for your clients.' },
    { title: 'Direct support', desc: 'You talk to the person who builds the product, by WhatsApp or email.' },
  ],
  faqs: [
    {
      q: 'Do I need a card for the free trial?',
      a: 'No. You start the trial without adding any payment method and decide at the end whether to continue.',
    },
    {
      q: 'How does the client limit work?',
      a: 'Each plan includes up to a certain number of active clients (5, 20 or 50). All plans have the same features and the same apps: only how many clients you manage changes. If you grow, you move up to the next plan whenever you want. [DEFINIR: what counts as an active client]',
    },
    {
      q: 'What if I have more than 50 clients or a center with several professionals?',
      a: 'Message us and we’ll build a plan to fit you.',
    },
    {
      q: 'Can I switch from the monthly to the annual plan?',
      a: 'Yes, anytime. Message us and we’ll switch it without losing any of your data.',
    },
    {
      q: 'How do I pay?',
      a: 'We’re in early access: we arrange sign-up and payment method with you by WhatsApp or email.',
    },
    {
      q: 'What happens to my data if I cancel?',
      a: 'It’s yours. You can download it as CSV, ready to open in Excel, from Settings.',
    },
  ],
};

const COPY = { es, en };
type Copy = typeof es;

const INCLUDED_STYLE: { icon: LucideIcon; color: string; bg: string; border: string }[] = [
  { icon: Users, color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0' },
  { icon: Dumbbell, color: '#2563EB', bg: '#EFF6FF', border: '#BFDBFE' },
  { icon: CreditCard, color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE' },
  { icon: CalendarClock, color: '#D97706', bg: '#FFFBEB', border: '#FDE68A' },
  { icon: LayoutGrid, color: '#0D9488', bg: '#F0FDFA', border: '#99F6E4' },
  { icon: LifeBuoy, color: '#DB2777', bg: '#FDF2F8', border: '#FBCFE8' },
];

function getPlans(tier: (typeof TIERS)[number], c: Copy, lang: Lang): Plan[] {
  const savingUsd = tier.monthly * 12 - tier.annual;
  const monthsFree = Math.round(savingUsd / tier.monthly);
  const annualPerMonth = (tier.annual / 12).toFixed(2).replace('.', lang === 'es' ? ',' : '.');
  const clientsLabel = c.clientsLabel(tier.clients);

  return [
    {
      id: 'trial',
      name: c.trial.name,
      icon: Gift,
      tagline: c.trial.tagline,
      price: '$0',
      unit: c.trial.unit(TRIAL_DAYS),
      note: c.trial.note,
      features: c.trial.features,
      cta: c.trial.cta,
      href: waUrl(c.trial.wa),
      featured: false,
    },
    {
      id: 'monthly',
      name: c.monthly.name,
      icon: CalendarDays,
      tagline: c.monthly.tagline,
      price: usd(tier.monthly, lang),
      unit: c.monthly.unit,
      note: c.monthly.note,
      features: [clientsLabel, ...c.monthly.features],
      cta: c.monthly.cta,
      href: waUrl(c.monthly.wa(tier.clients)),
      featured: false,
    },
    {
      id: 'annual',
      name: c.annual.name,
      icon: Sparkles,
      tagline: c.annual.tagline,
      price: usd(tier.annual, lang),
      unit: c.annual.unit,
      note: c.perMonthNote(annualPerMonth),
      badge: c.monthsFree(monthsFree),
      savings: c.savings(usd(savingUsd, lang)),
      features: [clientsLabel, c.annual.features[0], c.monthsFree(monthsFree), c.annual.features[1]],
      cta: c.annual.cta,
      href: waUrl(c.annual.wa(tier.clients)),
      featured: true,
    },
  ];
}

function PlanCard({ plan, bestValue }: { plan: Plan; bestValue: string }) {
  const Icon = plan.icon;
  const f = plan.featured;

  return (
    <div
      className={`relative flex flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 ${
        f
          ? 'bg-[#166534] text-white shadow-[0_24px_60px_rgba(22,101,52,0.35)] md:-my-4 md:py-12 order-first md:order-none'
          : 'bg-cultiva-surface border border-cultiva-border hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)]'
      }`}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-400 px-4 py-1 text-xs font-bold uppercase tracking-wide text-amber-950 shadow">
          {bestValue} · {plan.badge}
        </span>
      )}

      <div className="flex items-center gap-3 mb-4">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            f ? 'bg-white/15' : 'bg-cultiva-green/10'
          }`}
        >
          <Icon className={`w-5 h-5 ${f ? 'text-white' : 'text-cultiva-green-dark'}`} aria-hidden="true" />
        </div>
        <h3 className="text-xl font-semibold">{plan.name}</h3>
      </div>

      <p className={`text-sm mb-6 ${f ? 'text-white/80' : 'text-cultiva-secondary'}`}>{plan.tagline}</p>

      <div className="mb-1 flex items-baseline gap-2">
        <span className="text-5xl font-bold tracking-tight">{plan.price}</span>
        <span className={`text-sm ${f ? 'text-white/75' : 'text-cultiva-muted'}`}>{plan.unit}</span>
      </div>
      <p className={`text-sm mb-1 ${f ? 'text-white/85' : 'text-cultiva-muted'}`}>{plan.note}</p>
      {plan.savings && <p className="text-sm font-semibold text-amber-300">{plan.savings}</p>}

      <ul className="mt-6 mb-8 space-y-3">
        {plan.features.map((feat) => (
          <li key={feat} className="flex items-start gap-2.5 text-[15px]">
            <Check
              className={`w-4 h-4 mt-1 shrink-0 ${f ? 'text-amber-300' : 'text-cultiva-green'}`}
              aria-hidden="true"
            />
            <span className={f ? 'text-white/95' : 'text-cultiva-secondary'}>{feat}</span>
          </li>
        ))}
      </ul>

      <a
        href={plan.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ${
          f
            ? 'bg-white text-[#166534] hover:bg-green-50 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)]'
            : 'border border-cultiva-green/40 text-cultiva-green-dark hover:bg-cultiva-green hover:text-white'
        }`}
      >
        {plan.cta}
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </div>
  );
}

export default function Precios() {
  const [tierIdx, setTierIdx] = useState(0);
  const { lang } = useLanguage();
  const c = COPY[lang];
  const tier = TIERS[tierIdx];
  const plans = getPlans(tier, c, lang);

  return (
    <div className="relative bg-cultiva-bg min-h-screen text-cultiva-text">
      <SeoHead
        title={c.seoTitle}
        description={c.seoDesc(TRIAL_DAYS, usd(TIERS[0].monthly, lang))}
      />
      <Navbar />

      <main className="pt-32 pb-20 px-6">
        <div className="site-container">
          {/* Encabezado */}
          <div className="text-center max-w-[760px] mx-auto mb-10">
            <span className="font-mono-label text-cultiva-green-dark tracking-[0.2em] block mb-4">
              {c.label}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-5">
              {c.title}
            </h1>
            <p className="text-cultiva-secondary text-lg">{c.subtitle}</p>
          </div>

          {/* Selector de cantidad de clientes */}
          <div className="max-w-[560px] mx-auto mb-14 text-center">
            <p id="tier-label" className="text-sm font-medium text-cultiva-text mb-3">
              {c.tierQuestion}
            </p>
            <div
              role="radiogroup"
              aria-labelledby="tier-label"
              className="inline-flex rounded-full border border-cultiva-border bg-cultiva-surface p-1 shadow-sm"
            >
              {TIERS.map((t, i) => {
                const selected = i === tierIdx;
                return (
                  <button
                    key={t.clients}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setTierIdx(i)}
                    className={`rounded-full px-4 sm:px-6 py-2.5 text-sm font-semibold transition-all duration-300 ${
                      selected
                        ? 'bg-[#166534] text-white shadow'
                        : 'text-cultiva-secondary hover:text-cultiva-text'
                    }`}
                  >
                    {c.tierUpTo(t.clients)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Las 3 columnas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-stretch max-w-[1100px] mx-auto">
            {plans.map((p) => (
              <PlanCard key={p.id} plan={p} bestValue={c.bestValue} />
            ))}
          </div>

          <p className="text-center text-cultiva-muted text-sm mt-8">
            {c.currencyNote}{' '}
            <a
              href={waUrl(c.moreThan50Wa)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cultiva-green-dark font-medium hover:underline"
            >
              {c.moreThan50}
            </a>
          </p>

          {/* Qué incluye */}
          <div className="mt-24">
            <div className="text-center max-w-[640px] mx-auto mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                {c.includedTitle}
              </h2>
              <p className="text-cultiva-secondary">{c.includedSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1100px] mx-auto">
              {c.included.map((txt, i) => {
                const it = { ...INCLUDED_STYLE[i], ...txt };
                const Icon = it.icon;
                return (
                  <div
                    key={it.title}
                    className="rounded-2xl border p-6"
                    style={{ backgroundColor: it.bg, borderColor: it.border }}
                  >
                    <div className="w-11 h-11 rounded-xl bg-white/80 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" style={{ color: it.color }} aria-hidden="true" />
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{it.title}</h3>
                    <p className="text-cultiva-secondary text-sm leading-relaxed">{it.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Preguntas sobre precios */}
          <div className="mt-24 max-w-[760px] mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center mb-10">
              {c.faqTitle}
            </h2>
            <div className="flex flex-col gap-3">
              {c.faqs.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-cultiva-border bg-cultiva-surface open:border-cultiva-green/30"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-semibold [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span
                      className="shrink-0 text-cultiva-green-dark transition-transform duration-300 group-open:rotate-45 text-2xl leading-none"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="px-6 pb-5 text-cultiva-secondary leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>

            <p className="text-center text-cultiva-muted text-sm mt-10">
              {c.moreDoubts}{' '}
              <Link to="/" className="text-cultiva-green-dark font-medium hover:underline">
                {c.backHome}
              </Link>{' '}
              {c.orWhatsapp}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
