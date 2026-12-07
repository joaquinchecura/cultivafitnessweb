import { useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  X,
  Download,
  MonitorSmartphone,
  RefreshCw,
  Smartphone,
  MessageCircle,
  Mail,
} from 'lucide-react';
import { Navbar } from '../sections/Navbar';
import { useLanguage } from '../i18n/LanguageContext';
import { Footer } from '../sections/Footer';
import { SeoHead } from '../components/SeoHead';

const WHATSAPP_NUMBER = '5491123970926';
const CONTACT_EMAIL = 'cultivafitness@gmail.com';

/* ============================================================
   CONTENIDO: editá todo desde acá
   ============================================================ */

const es = {
  seoTitle: 'Desarrollo de apps a medida para profesionales de la salud, fitness y deporte | Cultiva Fitness',
  seoDesc: 'Convierto tu idea en una app (PWA) para tu negocio o tus clientes. Desarrollo aplicaciones para profesionales de la salud, el fitness y el deporte.',
  label: 'DESARROLLO A MEDIDA',
  title: '¿Tenés una idea para tu negocio o tus clientes? La convierto en una app.',
  subtitle:
    'Armo y desarrollo aplicaciones para profesionales de la salud, el fitness y el deporte, listas para instalar desde el navegador (PWA).',
  ctaIdea: 'Contame tu idea',
  ctaExamples: 'Ver apps que ya construí',
  fitsTitle: 'Esto es para vos si…',
  fits: [
    'Tenés una idea o una necesidad que ninguna app resuelve bien',
    'Hoy lo resolvés con planillas, chats o varias herramientas sueltas',
    'Querés darle a tus clientes algo propio, hecho a la medida de tu método',
    'No tenés tiempo, equipo técnico o ganas de armarlo vos',
  ],
  notFitsTitle: 'Quizás no es para vos si…',
  notFits: [
    'Buscás una copia de una app que ya existe',
    'Necesitás un precio antes de contar de qué se trata tu idea',
  ],
  notFitsNote:
    'Cada proyecto se cotiza según lo que necesite y qué tan viable sea. Primero hablamos, después te paso el alcance y el precio.',
  howTitle: 'Cómo trabajo',
  howSubtitle: 'Primero entender tu necesidad real. Después, ver si puedo hacerla realidad.',
  // Pasos de trabajo. Revisá que reflejen cómo trabajás realmente.
  steps: [
    { title: 'Me contás tu idea', desc: 'Completás el formulario con lo que querés crear y para quién.' },
    { title: 'Charla corta', desc: 'Hablamos para entender tu necesidad real y ver si es viable concretarla.' },
    { title: 'Propuesta por escrito', desc: 'Alcance claro y precio, según lo que tu proyecto necesite.' },
    { title: 'Primera versión', desc: 'Armo una versión que podés probar y ajustar antes de seguir.' },
    { title: 'Entrega y mantenimiento', desc: 'Tu app queda lista como PWA. El mantenimiento es opcional, según lo que necesites.' },
  ],
  examplesTitle: 'Así trabajo: mis propias apps',
  examplesSubtitle:
    'Todas las apps de Cultiva las diseñé y desarrollé yo. Probalas para ver el nivel de detalle que puedo darle a tu proyecto.',
  examples: [
    { tag: 'Biomecánica', desc: 'Análisis biomecánico en 3D con 33 puntos anatómicos.' },
    { tag: 'Nutrición', desc: 'Registro de macros, plan personalizado y lista de compras.' },
    { tag: 'Wellness', desc: 'Evaluaciones de salud que generan programas personalizados.' },
    { tag: 'Neurociencia', desc: 'Regulación del sistema nervioso y hábitos saludables.' },
    { tag: 'Running', desc: 'Plan personalizado, análisis de pie con IA y GPS.' },
    { tag: 'Eficiencia', desc: 'Rutinas de 5 a 15 minutos adaptadas a cada persona.' },
    { tag: 'Productividad', desc: 'Microrutinas de movimiento para la jornada laboral.' },
    { tag: 'Longevidad', desc: 'Bienestar físico accesible para adultos mayores.' },
    { tag: 'Educación', desc: 'Educación física gamificada para niños y jóvenes.' },
    { tag: 'Maternidad', desc: 'Embarazo activo con rutinas validadas médicamente.' },
    { tag: 'Utilidad', desc: 'Temporizador inteligente para entrenar.' },
  ],
  pwaTitle: 'Por qué una PWA',
  pwaSubtitle: 'Una app web instalable: más rápida y económica de construir que una app nativa.',
  pwa: [
    { title: 'Sin tiendas de apps', desc: 'Se instala desde el navegador: sin esperar aprobaciones ni pagar comisiones de las tiendas.' },
    { title: 'Un solo desarrollo, todos los dispositivos', desc: 'Funciona en celular, tablet y computadora, con la misma base.' },
    { title: 'Actualizaciones al instante', desc: 'Tus usuarios siempre tienen la última versión, sin descargar nada.' },
    { title: 'Se siente como una app', desc: 'Ícono en la pantalla de inicio, pantalla completa y, según el caso, uso sin conexión.' },
  ],
  pwaNote: 'Si tu idea necesita algo que el navegador no permite, lo evaluamos en la charla antes de comprometer nada.',
  formTitle: 'Contame tu idea',
  formSubtitle:
    'Cuanto más claro lo cuentes, más rápido puedo decirte si es viable y cómo lo encararía. No tomo todos los proyectos: elijo los que puedo hacer bien.',
  optional: '(opcional)',
  fName: 'Tu nombre',
  fField: 'Tu rubro',
  fFieldPick: 'Elegí una opción',
  rubros: [
    'Entrenador/a personal',
    'Kinesiólogo/a / fisioterapeuta',
    'Nutricionista',
    'Profesor/a de Educación Física',
    'Gimnasio o centro de entrenamiento',
    'Club o equipo deportivo',
    'Otro',
  ],
  fIdea: '¿Qué querés crear?',
  fIdeaHint: 'Ej: una app para que mis alumnos registren sus entrenamientos y yo vea su progreso.',
  fFor: '¿Para quién es y qué problema resuelve?',
  fToday: '¿Cómo lo resolvés hoy?',
  fTodayHint: 'Planillas, otra app, a mano…',
  fWhen: '¿Para cuándo la necesitás?',
  fWhenNone: 'Sin definir',
  plazos: ['Sin apuro', 'En 1 a 3 meses', 'Lo antes posible'],
  fContact: 'Tu WhatsApp o email',
  sendWa: 'Enviar por WhatsApp',
  sendEmail: 'Enviar por email',
  formNote: 'Al enviar se abre WhatsApp (o tu correo) con el mensaje ya armado. Este formulario no guarda nada en el sitio.',
  emailSubject: 'Consulta: desarrollo de app a medida',
  msg: {
    intro: 'Hola! Quiero consultar por el desarrollo de una app a medida.',
    name: 'Nombre',
    field: 'Rubro',
    idea: 'Qué quiero crear',
    forWho: 'Para quién y qué problema resuelve',
    today: 'Hoy lo resuelvo con',
    when: 'Plazo',
    contact: 'Contacto',
  },
};

const en: typeof es = {
  seoTitle: 'Custom app development for health, fitness and sports professionals | Cultiva Fitness',
  seoDesc: 'I turn your idea into an app (PWA) for your business or your clients. I build applications for health, fitness and sports professionals.',
  label: 'CUSTOM DEVELOPMENT',
  title: 'Have an idea for your business or your clients? I turn it into an app.',
  subtitle:
    'I design and build applications for health, fitness and sports professionals, ready to install from the browser (PWA).',
  ctaIdea: 'Tell me your idea',
  ctaExamples: 'See apps I’ve already built',
  fitsTitle: 'This is for you if…',
  fits: [
    'You have an idea or a need that no app solves well',
    'Today you handle it with spreadsheets, chats or several loose tools',
    'You want to give your clients something of your own, tailored to your method',
    'You don’t have the time, the technical team or the desire to build it yourself',
  ],
  notFitsTitle: 'Maybe it’s not for you if…',
  notFits: [
    'You’re looking for a copy of an app that already exists',
    'You need a price before telling me what your idea is about',
  ],
  notFitsNote:
    'Each project is quoted based on what it needs and how feasible it is. First we talk, then I send you the scope and the price.',
  howTitle: 'How I work',
  howSubtitle: 'First, understand your real need. Then, see whether I can make it happen.',
  steps: [
    { title: 'You tell me your idea', desc: 'You fill in the form with what you want to create and for whom.' },
    { title: 'Short call', desc: 'We talk to understand your real need and see whether it’s feasible.' },
    { title: 'Written proposal', desc: 'Clear scope and price, based on what your project needs.' },
    { title: 'First version', desc: 'I build a version you can try and adjust before we continue.' },
    { title: 'Delivery and maintenance', desc: 'Your app is ready as a PWA. Maintenance is optional, depending on what you need.' },
  ],
  examplesTitle: 'This is how I work: my own apps',
  examplesSubtitle:
    'I designed and built all the Cultiva apps myself. Try them to see the level of detail I can bring to your project.',
  examples: [
    { tag: 'Biomechanics', desc: '3D biomechanical analysis with 33 anatomical points.' },
    { tag: 'Nutrition', desc: 'Macro tracking, personalized plan and shopping list.' },
    { tag: 'Wellness', desc: 'Health assessments that generate personalized programs.' },
    { tag: 'Neuroscience', desc: 'Nervous system regulation and healthy habits.' },
    { tag: 'Running', desc: 'Personalized plan, AI foot analysis and GPS.' },
    { tag: 'Efficiency', desc: '5 to 15-minute workouts adapted to each person.' },
    { tag: 'Productivity', desc: 'Movement micro-routines for the workday.' },
    { tag: 'Longevity', desc: 'Accessible physical wellbeing for older adults.' },
    { tag: 'Education', desc: 'Gamified physical education for children and young people.' },
    { tag: 'Maternity', desc: 'An active pregnancy with medically validated routines.' },
    { tag: 'Utility', desc: 'A smart timer for training.' },
  ],
  pwaTitle: 'Why a PWA',
  pwaSubtitle: 'An installable web app: faster and cheaper to build than a native app.',
  pwa: [
    { title: 'No app stores', desc: 'It installs from the browser: no waiting for approvals or paying store commissions.' },
    { title: 'One build, every device', desc: 'Works on phone, tablet and computer, from the same codebase.' },
    { title: 'Instant updates', desc: 'Your users always have the latest version, with nothing to download.' },
    { title: 'Feels like an app', desc: 'Home screen icon, full screen and, depending on the case, offline use.' },
  ],
  pwaNote: 'If your idea needs something the browser doesn’t allow, we’ll look at it on the call before committing to anything.',
  formTitle: 'Tell me your idea',
  formSubtitle:
    'The clearer you describe it, the faster I can tell you whether it’s feasible and how I’d approach it. I don’t take every project: I choose the ones I can do well.',
  optional: '(optional)',
  fName: 'Your name',
  fField: 'Your field',
  fFieldPick: 'Choose an option',
  rubros: [
    'Personal trainer',
    'Physiotherapist',
    'Nutritionist',
    'Physical education teacher',
    'Gym or training center',
    'Sports club or team',
    'Other',
  ],
  fIdea: 'What do you want to create?',
  fIdeaHint: 'E.g. an app for my students to log their workouts so I can see their progress.',
  fFor: 'Who is it for and what problem does it solve?',
  fToday: 'How do you solve it today?',
  fTodayHint: 'Spreadsheets, another app, by hand…',
  fWhen: 'When do you need it?',
  fWhenNone: 'Not defined',
  plazos: ['No rush', 'In 1 to 3 months', 'As soon as possible'],
  fContact: 'Your WhatsApp or email',
  sendWa: 'Send via WhatsApp',
  sendEmail: 'Send by email',
  formNote: 'When you send it, WhatsApp (or your email app) opens with the message already written. This form doesn’t store anything on the site.',
  emailSubject: 'Inquiry: custom app development',
  msg: {
    intro: 'Hi! I’d like to ask about custom app development.',
    name: 'Name',
    field: 'Field',
    idea: 'What I want to create',
    forWho: 'Who it’s for and what problem it solves',
    today: 'Today I solve it with',
    when: 'Timeline',
    contact: 'Contact',
  },
};

const COPY = { es, en };
type Copy = typeof es;

const EXAMPLES: { name: string; color: string; url: string }[] = [
  { name: 'BIOMATCH', color: '#7C3AED', url: 'https://biomatch.cultivafitness.app' },
  { name: 'SUPPLY', color: '#2563EB', url: 'https://supply.cultivafitness.app' },
  { name: 'RECKON', color: '#D97706', url: 'https://reckon.cultivafitness.app' },
  { name: 'NEURA', color: '#0D9488', url: 'https://neura.cultivafitness.app' },
  { name: 'RUNNING', color: '#DC2626', url: 'https://running.cultivafitness.app' },
  { name: 'MICROFIT', color: '#EA580C', url: 'https://microfit.cultivafitness.app' },
  { name: 'DESKOUT', color: '#4F46E5', url: 'https://deskout.cultivafitness.app' },
  { name: 'SILVER', color: '#475569', url: 'https://silver.cultivafitness.app' },
  { name: 'JUNIOR', color: '#65A30D', url: 'https://junior.cultivafitness.app' },
  { name: 'PRENATAL', color: '#DB2777', url: 'https://prenatal.cultivafitness.app' },
  { name: 'TIMER', color: '#DB2777', url: 'https://timer.cultivafitness.app' },
];

const PWA_ICONS = [Download, MonitorSmartphone, RefreshCw, Smartphone];

/* ============================================================ */

const inputCls =
  'w-full rounded-xl border border-cultiva-border bg-white px-4 py-3 text-sm text-cultiva-text placeholder:text-cultiva-muted focus:outline-none focus:border-cultiva-green/50 focus:ring-2 focus:ring-cultiva-green/15 transition';

function Field({
  id,
  label,
  required,
  hint,
  optional,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  optional: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-cultiva-text mb-1.5">
        {label}
        {required ? <span className="text-cultiva-green-dark"> *</span> : <span className="text-cultiva-muted font-normal"> {optional}</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-cultiva-muted mt-1.5">{hint}</p>}
    </div>
  );
}

const emptyForm = {
  nombre: '',
  rubro: '',
  idea: '',
  para: '',
  hoy: '',
  plazo: '',
  contacto: '',
};

function buildMessage(f: typeof emptyForm, m: Copy['msg']) {
  const lines = [
    m.intro,
    '',
    `${m.name}: ${f.nombre}`,
    `${m.field}: ${f.rubro}`,
    `${m.idea}: ${f.idea}`,
    `${m.forWho}: ${f.para}`,
  ];
  if (f.hoy.trim()) lines.push(`${m.today}: ${f.hoy}`);
  if (f.plazo) lines.push(`${m.when}: ${f.plazo}`);
  lines.push(`${m.contact}: ${f.contacto}`);
  return lines.join('\n');
}

export default function Desarrollo() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  const [form, setForm] = useState(emptyForm);
  const formRef = useRef<HTMLFormElement>(null);

  const set =
    (k: keyof typeof emptyForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const scrollToId = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const send = (via: 'wa' | 'email') => {
    if (!formRef.current?.reportValidity()) return;
    const msg = buildMessage(form, c.msg);
    if (via === 'wa') {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(c.emailSubject)}&body=${encodeURIComponent(msg)}`;
    }
  };

  return (
    <div className="relative bg-cultiva-bg min-h-screen text-cultiva-text">
      <SeoHead
        title={c.seoTitle}
        description={c.seoDesc}
      />
      <Navbar />

      <main className="pt-32 pb-20">
        {/* Hero */}
        <section className="px-6">
          <div className="site-container">
            <div className="text-center max-w-[820px] mx-auto">
              <span className="font-mono-label text-cultiva-green-dark tracking-[0.2em] block mb-4">
                {c.label}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-5">
                {c.title}
              </h1>
              <p className="text-cultiva-secondary text-lg mb-8">{c.subtitle}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => scrollToId('formulario')}
                  className="inline-flex items-center gap-2 rounded-full bg-cultiva-green px-7 py-3.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(22,163,74,0.25)] hover:bg-cultiva-green-dark hover:-translate-y-0.5 transition-all duration-300"
                >
                  {c.ctaIdea}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  onClick={() => scrollToId('ejemplos')}
                  className="inline-flex items-center gap-2 rounded-full border border-cultiva-border bg-white px-7 py-3.5 text-sm font-semibold text-cultiva-text hover:border-cultiva-green/40 transition-colors"
                >
                  {c.ctaExamples}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Para quién */}
        <section className="px-6 mt-20">
          <div className="site-container">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 max-w-[1100px] mx-auto">
              <div className="md:col-span-3 rounded-3xl border border-[#BBF7D0] bg-[#F0FDF4] p-8">
                <h2 className="text-xl font-semibold mb-5">{c.fitsTitle}</h2>
                <ul className="space-y-3">
                  {c.fits.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-[15px] text-cultiva-secondary">
                      <Check className="w-4 h-4 mt-1 shrink-0 text-cultiva-green" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-2 rounded-3xl border border-cultiva-border bg-cultiva-surface p-8">
                <h2 className="text-xl font-semibold mb-5">{c.notFitsTitle}</h2>
                <ul className="space-y-3">
                  {c.notFits.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-[15px] text-cultiva-secondary">
                      <X className="w-4 h-4 mt-1 shrink-0 text-cultiva-muted" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-cultiva-muted mt-5">{c.notFitsNote}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Cómo trabajo */}
        <section className="px-6 mt-24">
          <div className="site-container">
            <div className="text-center max-w-[640px] mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">{c.howTitle}</h2>
              <p className="text-cultiva-secondary">{c.howSubtitle}</p>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-[1200px] mx-auto">
              {c.steps.map((s, i) => (
                <li key={s.title} className="relative rounded-2xl border border-cultiva-border bg-cultiva-surface p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#166534] text-sm font-bold text-white mb-4">
                    {i + 1}
                  </span>
                  <h3 className="font-semibold mb-1.5">{s.title}</h3>
                  <p className="text-sm text-cultiva-secondary leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Ejemplos */}
        <section id="ejemplos" className="px-6 mt-24 py-16 bg-cultiva-elevated">
          <div className="site-container">
            <div className="text-center max-w-[680px] mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">{c.examplesTitle}</h2>
              <p className="text-cultiva-secondary">{c.examplesSubtitle}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-[1100px] mx-auto">
              {EXAMPLES.map((ex, i) => {
                const a = { ...ex, ...c.examples[i] };
                return (
                <a
                  key={a.name}
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)]"
                  style={{ borderColor: `${a.color}33` }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider"
                      style={{ backgroundColor: `${a.color}15`, color: a.color }}
                    >
                      {a.tag}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-cultiva-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{a.name}</h3>
                  <p className="text-sm text-cultiva-secondary leading-relaxed">{a.desc}</p>
                </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* Por qué PWA */}
        <section className="px-6 mt-24">
          <div className="site-container">
            <div className="text-center max-w-[640px] mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">{c.pwaTitle}</h2>
              <p className="text-cultiva-secondary">{c.pwaSubtitle}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-[1100px] mx-auto">
              {c.pwa.map((p, i) => {
                const Icon = PWA_ICONS[i];
                return (
                  <div key={p.title} className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6">
                    <div className="w-11 h-11 rounded-xl bg-white/80 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
                    </div>
                    <h3 className="font-semibold mb-1.5">{p.title}</h3>
                    <p className="text-sm text-cultiva-secondary leading-relaxed">{p.desc}</p>
                  </div>
                );
              })}
            </div>
            <p className="text-center text-sm text-cultiva-muted mt-6 max-w-[640px] mx-auto">
              {c.pwaNote}
            </p>
          </div>
        </section>

        {/* Formulario */}
        <section id="formulario" className="px-6 mt-24">
          <div className="site-container">
            <div className="max-w-[760px] mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">{c.formTitle}</h2>
                <p className="text-cultiva-secondary">{c.formSubtitle}</p>
              </div>

              <form
                ref={formRef}
                onSubmit={(e) => {
                  e.preventDefault();
                  send('wa');
                }}
                className="rounded-3xl border border-cultiva-border bg-cultiva-surface p-6 sm:p-10 space-y-6 shadow-[0_16px_40px_rgba(0,0,0,0.05)]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Field id="nombre" label={c.fName} required optional={c.optional}>
                    <input id="nombre" required className={inputCls} value={form.nombre} onChange={set('nombre')} autoComplete="name" />
                  </Field>
                  <Field id="rubro" label={c.fField} required optional={c.optional}>
                    <select id="rubro" required className={inputCls} value={form.rubro} onChange={set('rubro')}>
                      <option value="" disabled>
                        {c.fFieldPick}
                      </option>
                      {c.rubros.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field
                  id="idea"
                  label={c.fIdea}
                  required
                  optional={c.optional}
                  hint={c.fIdeaHint}
                >
                  <textarea id="idea" required minLength={20} rows={4} className={inputCls} value={form.idea} onChange={set('idea')} />
                </Field>

                <Field id="para" label={c.fFor} required optional={c.optional}>
                  <textarea id="para" required minLength={10} rows={3} className={inputCls} value={form.para} onChange={set('para')} />
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Field id="hoy" label={c.fToday} hint={c.fTodayHint} optional={c.optional}>
                    <input id="hoy" className={inputCls} value={form.hoy} onChange={set('hoy')} />
                  </Field>
                  <Field id="plazo" label={c.fWhen} optional={c.optional}>
                    <select id="plazo" className={inputCls} value={form.plazo} onChange={set('plazo')}>
                      <option value="">{c.fWhenNone}</option>
                      {c.plazos.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field id="contacto" label={c.fContact} required optional={c.optional}>
                  <input id="contacto" required className={inputCls} value={form.contacto} onChange={set('contacto')} autoComplete="email" />
                </Field>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-cultiva-green px-6 py-3.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(22,163,74,0.25)] hover:bg-cultiva-green-dark transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    {c.sendWa}
                  </button>
                  <button
                    type="button"
                    onClick={() => send('email')}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-cultiva-border bg-white px-6 py-3.5 text-sm font-semibold text-cultiva-text hover:border-cultiva-green/40 transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    {c.sendEmail}
                  </button>
                </div>
                <p className="text-xs text-cultiva-muted text-center">{c.formNote}</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
