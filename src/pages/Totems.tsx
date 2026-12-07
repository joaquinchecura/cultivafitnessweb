import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  Check,
  Monitor,
  Camera,
  Footprints,
  Dumbbell,
  Stethoscope,
  Home,
  Activity,
  QrCode,
  FileText,
  Brain,
  ScanLine,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Navbar } from '../sections/Navbar';
import { useLanguage } from '../i18n/LanguageContext';
import { Footer } from '../sections/Footer';
import { SeoHead } from '../components/SeoHead';

/* ============================================================
   TÓTEMS: editá todo desde acá
   Imágenes en  public/images/totems/  (totem-pro.webp, totem-tower.webp, ...)
   OJO: son renders ilustrativos. Cuando tengas fotos reales, reemplazá los archivos con el mismo nombre.
   ============================================================ */

const WHATSAPP_NUMBER = '5491123970926';
const waUrl = (msg: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

/* ---------- Textos (ES / EN) ---------- */
const es = {
  seoTitle: 'Tótems Cultiva: evaluación y entrenamiento con cámara | Cultiva Fitness',
  seoDesc:
    'Tótem con pantalla táctil de 27 o 32 pulgadas, cámara y bodyscan para gimnasios, estudios y hogares. Corre FITCHECK, VIRTUALFIT, VITRUVIO y todas las apps de Cultiva.',
  waGeneral: 'Hola! Quiero información sobre los tótems de Cultiva',
  waModel: (n: string) => `Hola! Quiero información sobre el tótem ${n} de Cultiva`,
  totemWord: 'Tótem',
  // Hero
  heroBadge: 'TÓTEMS CULTIVA',
  heroTitleA: 'Un tótem que evalúa, entrena y ',
  heroTitleB: 'guía a cada persona.',
  heroText:
    'Pantalla táctil de 27″ o 32″, una cámara que te ve de cuerpo entero y una base con bodyscan. Todas las apps de Cultiva, en un solo equipo para gimnasios, estudios y hogares.',
  heroCta: 'Consultar por un tótem',
  heroCta2: 'Ver los 5 modelos',
  heroBullets: ['Pantalla táctil 27″ / 32″', 'Cámara frontal', 'Bodyscan en la base', 'Apps autoguiadas'],
  heroImgAlt: 'Tótem Cultiva Black con pantalla táctil, cámara y base de bodyscan',
  // Anatomía
  anaLabel: 'EL EQUIPO',
  anaTitle: 'Tres piezas, un solo equipo.',
  anaText: 'Todo lo que hace falta para evaluar y entrenar a una persona, sin cables sueltos ni accesorios.',
  anaImgAlt: 'Partes del tótem: pantalla, cámara y base',
  pieces: [
    {
      title: 'Pantalla táctil de 27″ o 32″',
      desc: 'Pensada para usar de pie: botones grandes, teclado en pantalla y resultados que se leen desde lejos.',
    },
    {
      title: 'Cámara frontal',
      desc: 'Te filma de cuerpo entero para contar repeticiones y medir movilidad, equilibrio y postura con visión por computadora. Sin sensores en el cuerpo.',
    },
    {
      title: 'Bodyscan en la base',
      desc: 'Te subís, te medís y los datos pasan a la evaluación, en el mismo lugar donde la hacés.',
    },
  ],
  // Línea
  lineLabel: 'LA LÍNEA',
  lineTitle: 'Cinco diseños para cada lugar.',
  lineText: 'Misma tecnología y mismas apps en todos. Elegí el que mejor se ve en tu sala, tu estudio o tu casa.',
  lineAria: 'Modelos de tótem',
  lineOf: (i: number) => `TÓTEM ${String(i).padStart(2, '0')} / 05`,
  idealFor: 'Ideal para',
  onScreen: 'En pantalla',
  includes: 'Incluye',
  includesList: ['Pantalla táctil 27″ o 32″', 'Cámara frontal', 'Bodyscan en la base', 'Apps de Cultiva'],
  askFor: (n: string) => `Consultar por ${n}`,
  disclaimer: 'Imágenes ilustrativas. Diseño, materiales y medidas finales a confirmar.',
  models: [
    {
      tagline: 'La estación de evaluación.',
      desc: 'Columna negra con manijas laterales y base de bodyscan. Pensado para que cada socio se evalúe solo, de pie, frente a la cámara.',
      onScreen: 'Análisis de movimiento con esqueleto en vivo',
      ideal: ['Gimnasios', 'Estudios de evaluación'],
    },
    {
      tagline: 'Una torre para la sala.',
      desc: 'Torre de pie con acero cepillado y pantalla vertical de gran formato. Se luce en la sala de musculación y se usa sin ayuda.',
      onScreen: 'Test de equilibrio con la cámara',
      ideal: ['Gimnasios', 'Centros deportivos'],
    },
    {
      tagline: 'Pantalla horizontal.',
      desc: 'Pantalla apaisada sobre columna con manijas. Ideal donde el tótem también es el punto de atención: recepciones, consultorios y estudios.',
      onScreen: 'Sentadilla analizada en tiempo real',
      ideal: ['Consultorios', 'Estudios', 'Recepciones'],
    },
    {
      tagline: 'Para tu casa.',
      desc: 'Pie fino y base redonda, de líneas limpias. Se integra al living o al home gym, y sirve a toda la familia.',
      onScreen: 'SUPPLY: calorías y plan de comidas',
      ideal: ['Hogares', 'Home gyms'],
    },
    {
      tagline: 'Pantalla grande, acero y vidrio.',
      desc: 'Pantalla vertical amplia sobre columna de acero, con balanza de vidrio. Para estudios de entrenamiento y consultorios que quieren un equipo premium.',
      onScreen: 'RUNNING: tu plan de entrenamiento',
      ideal: ['Estudios', 'Consultorios', 'Hogares'],
    },
  ],
  // Apps estrella
  starLabel: 'LO QUE CORRE EN EL TÓTEM',
  starTitle: 'Tres apps hechas para esta pantalla.',
  starText: 'Diseñadas para usarse de pie, frente a la cámara y a distancia de brazo.',
  starApps: [
    {
      badge: 'Evaluación',
      tagline: 'Descubrí tu edad funcional.',
      points: [
        'Seis tests: movilidad, equilibrio, fuerza, cardio, composición y cognitivo.',
        'Cámara para movilidad y equilibrio, y Scanner 360º del biotipo.',
        'Resultado en pantalla, PDF de una página y QR para llevártelo al celular.',
      ],
    },
    {
      badge: 'Entrenamiento',
      tagline: 'Entrená guiado por la cámara.',
      points: [
        'Rutinas de fuerza, cardio o mixtas, con repeticiones contadas y validadas con IA.',
        'Series y repeticiones ajustables, con pausa entre series.',
        'Resultados del día y reporte colorido para compartir.',
      ],
    },
    {
      badge: 'Proporciones',
      tagline: 'Compará tu cuerpo con el Hombre de Vitruvio.',
      points: [
        'Cámara en vivo con MediaPipe, sin ropa ni marcadores especiales.',
        'Mide tus proporciones y las compara con las ideales de Vitruvio.',
        'Una experiencia simple, pensada para mostrar y compartir.',
      ],
    },
  ],
  // Para quién
  audLabel: 'PARA QUIÉN',
  audTitle: 'El mismo tótem, tres formas de usarlo.',
  audText: 'Las apps cambian según el lugar. El equipo es el mismo.',
  audAria: 'Tipo de lugar',
  recommended: 'Apps recomendadas',
  audiences: [
    {
      label: 'Gimnasios',
      title: 'Una estación que trabaja sola.',
      desc: 'Tus socios se evalúan y entrenan guiados por el tótem, mientras tus profesionales atienden a quien más los necesita.',
      benefits: [
        'Evaluaciones en minutos, sin ocupar a un profesional.',
        'Un servicio distintivo que se ve y se comenta en la sala.',
        'Cada socio se lleva su resultado en PDF o por QR.',
        'Convive con MANAGER, tu panel de gestión.',
      ],
    },
    {
      label: 'Estudios y consultorios',
      title: 'Mediciones objetivas, informes listos.',
      desc: 'Tu mirada profesional, más datos de movimiento medidos con cámara, para evaluar y mostrar la evolución a cada persona.',
      benefits: [
        'Movilidad, postura y equilibrio medidos con la cámara.',
        'Informes para entregar a cada cliente o paciente.',
        'Evaluaciones con plan de entrenamiento con IA (RECKON).',
        'Herramientas de regulación y bienestar (NEURA).',
      ],
    },
    {
      label: 'Hogares',
      title: 'Tu gimnasio y tu nutrición en casa.',
      desc: 'Un tótem para toda la familia: entrená con guía, revisá lo que comés y seguí tu progreso sin salir del living.',
      benefits: [
        'Registrá tus comidas y revisá calorías y plan con SUPPLY.',
        'Rutinas cortas según tu tiempo y tu energía con MICROFIT.',
        'Planes de running día a día con RUNNING.',
        'Una sola pantalla para todos en casa.',
      ],
    },
  ],
  suiteTitle: 'Y cualquier app de la suite Cultiva.',
  suiteText: 'Si ya existe en cultivafitness.app, puede vivir en el tótem.',
  suite: [
    'Nutrición: calorías, plan y compras.',
    'Rutinas de 3 a 15 minutos.',
    'Planes de running con zonas de FC.',
    'Regulación del sistema nervioso.',
    'Evaluaciones y planes con IA.',
    'Análisis de movimiento con cámara.',
  ],
  // Cómo se usa
  howLabel: 'CÓMO SE USA',
  howTitle: 'Tres pasos, sin manual.',
  steps: [
    { title: 'Te parás frente al tótem', desc: 'Elegís la app, creás tu perfil o entrás como invitado.' },
    { title: 'La cámara te ve y te guía', desc: 'Instrucciones en pantalla, cuenta regresiva y medición automática.' },
    { title: 'Te llevás el resultado', desc: 'PDF de una página y un QR para abrirlo en tu celular.' },
  ],
  howTags: ['Informe de una página', 'QR para el celular', 'Medición con IA'],
  // FAQ (revisá cada respuesta antes de publicar)
  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      q: '¿Qué pantalla tiene el tótem?',
      a: 'Una pantalla táctil de 27″ o 32″, en vertical para que entre el cuerpo entero en la cámara. Hay también un diseño horizontal para consultorios y recepciones.',
    },
    {
      q: '¿Puede usarse sin un profesional presente?',
      a: 'Sí. Las apps son autoguiadas: explican cada paso, cuentan los tiempos y miden con la cámara. El profesional puede mirar los resultados después.',
    },
    {
      q: '¿Cuánto cuesta?',
      a: 'Todavía no publicamos precios. Escribinos contando si es para un gimnasio, un estudio o tu casa, y te pasamos una cotización.',
    },
    {
      q: '¿Necesita conexión a internet?',
      a: 'Las evaluaciones corren en el propio equipo. Para PDF por QR, actualizaciones y apps online conviene tener conexión. [DEFINIR: requisitos exactos]',
    },
    {
      q: '¿Qué pasa con los datos de las personas?',
      a: 'Diseñamos las apps para guardar lo mínimo: por ejemplo, FITCHECK guarda los resultados solo en el equipo, y cada persona se lleva el suyo en PDF. [DEFINIR: política final antes de publicar]',
    },
    {
      q: '¿Puedo pedir una app propia en el tótem?',
      a: 'Sí, desarrollamos apps a medida. Mirá el servicio de desarrollo y escribinos con tu idea.',
      linkLabel: 'Ver desarrollo a medida',
    },
  ],
  // CTA final
  ctaTitle: '¿Querés un tótem en tu gimnasio, tu estudio o tu casa?',
  ctaText: 'Contanos tu caso y te armamos una propuesta con el modelo y las apps que mejor te sirvan.',
  ctaWa: 'Escribinos por WhatsApp',
  ctaApps: 'Ver todas las apps',
};

const en: typeof es = {
  seoTitle: 'Cultiva Totems: camera-based assessment and training | Cultiva Fitness',
  seoDesc:
    'Totem with a 27 or 32-inch touchscreen, camera and bodyscan for gyms, studios and homes. Runs FITCHECK, VIRTUALFIT, VITRUVIO and all the Cultiva apps.',
  waGeneral: "Hi! I'd like information about the Cultiva totems",
  waModel: (n) => `Hi! I'd like information about the Cultiva ${n} totem`,
  totemWord: 'Totem',
  heroBadge: 'CULTIVA TOTEMS',
  heroTitleA: 'A totem that assesses, trains and ',
  heroTitleB: 'guides every person.',
  heroText:
    'A 27″ or 32″ touchscreen, a camera that sees you head to toe and a base with bodyscan. All the Cultiva apps in a single unit for gyms, studios and homes.',
  heroCta: 'Ask about a totem',
  heroCta2: 'See the 5 models',
  heroBullets: ['27″ / 32″ touchscreen', 'Front camera', 'Bodyscan in the base', 'Self-guided apps'],
  heroImgAlt: 'Cultiva Black totem with touchscreen, camera and bodyscan base',
  anaLabel: 'THE UNIT',
  anaTitle: 'Three pieces, one unit.',
  anaText: 'Everything you need to assess and train a person, with no loose cables or accessories.',
  anaImgAlt: 'Parts of the totem: screen, camera and base',
  pieces: [
    {
      title: '27″ or 32″ touchscreen',
      desc: 'Designed for standing use: big buttons, on-screen keyboard and results you can read from a distance.',
    },
    {
      title: 'Front camera',
      desc: 'Films you head to toe to count reps and measure mobility, balance and posture with computer vision. No sensors on your body.',
    },
    {
      title: 'Bodyscan in the base',
      desc: 'Step on, get measured, and the data goes into the assessment, in the same place where you do it.',
    },
  ],
  lineLabel: 'THE LINEUP',
  lineTitle: 'Five designs for every place.',
  lineText: 'Same technology and same apps in all of them. Pick the one that looks best in your gym, your studio or your home.',
  lineAria: 'Totem models',
  lineOf: (i) => `TOTEM ${String(i).padStart(2, '0')} / 05`,
  idealFor: 'Ideal for',
  onScreen: 'On screen',
  includes: 'Includes',
  includesList: ['27″ or 32″ touchscreen', 'Front camera', 'Bodyscan in the base', 'Cultiva apps'],
  askFor: (n) => `Ask about ${n}`,
  disclaimer: 'Illustrative images. Final design, materials and dimensions to be confirmed.',
  models: [
    {
      tagline: 'The assessment station.',
      desc: 'Black column with side handles and a bodyscan base. Built so each member can assess themselves, standing, in front of the camera.',
      onScreen: 'Movement analysis with a live skeleton',
      ideal: ['Gyms', 'Assessment studios'],
    },
    {
      tagline: 'A tower for the gym floor.',
      desc: 'Freestanding tower in brushed steel with a large vertical screen. It looks great on the weights floor and works without help.',
      onScreen: 'Balance test with the camera',
      ideal: ['Gyms', 'Sports centers'],
    },
    {
      tagline: 'Horizontal screen.',
      desc: 'Landscape screen on a column with handles. Ideal where the totem is also a focal point: receptions, clinics and studios.',
      onScreen: 'Squat analyzed in real time',
      ideal: ['Clinics', 'Studios', 'Receptions'],
    },
    {
      tagline: 'For your home.',
      desc: 'Slim stand and round base with clean lines. Blends into the living room or home gym, and works for the whole family.',
      onScreen: 'SUPPLY: calories and meal plan',
      ideal: ['Homes', 'Home gyms'],
    },
    {
      tagline: 'Big screen, steel and glass.',
      desc: 'Wide vertical screen on a steel column, with a glass scale. For training studios and clinics that want a premium unit.',
      onScreen: 'RUNNING: your training plan',
      ideal: ['Studios', 'Clinics', 'Homes'],
    },
  ],
  starLabel: 'WHAT RUNS ON THE TOTEM',
  starTitle: 'Three apps made for this screen.',
  starText: 'Designed to be used standing up, in front of the camera and at arm’s length.',
  starApps: [
    {
      badge: 'Assessment',
      tagline: 'Discover your functional age.',
      points: [
        'Six tests: mobility, balance, strength, cardio, composition and cognitive.',
        'Camera for mobility and balance, plus a 360º body-type scanner.',
        'Result on screen, a one-page PDF and a QR to take it to your phone.',
      ],
    },
    {
      badge: 'Training',
      tagline: 'Train guided by the camera.',
      points: [
        'Strength, cardio or mixed routines, with AI-counted and validated reps.',
        'Adjustable sets and reps, with rest between sets.',
        'Daily results and a colorful report to share.',
      ],
    },
    {
      badge: 'Proportions',
      tagline: 'Compare your body with Vitruvian Man.',
      points: [
        'Live camera with MediaPipe, no special clothing or markers.',
        'Measures your proportions and compares them with Vitruvius’ ideal ones.',
        'A simple experience, made to show off and share.',
      ],
    },
  ],
  audLabel: 'WHO IT’S FOR',
  audTitle: 'The same totem, three ways to use it.',
  audText: 'The apps change depending on the place. The unit is the same.',
  audAria: 'Type of place',
  recommended: 'Recommended apps',
  audiences: [
    {
      label: 'Gyms',
      title: 'A station that works on its own.',
      desc: 'Your members assess and train guided by the totem, while your professionals attend to whoever needs them most.',
      benefits: [
        'Assessments in minutes, without tying up a professional.',
        'A distinctive service that people see and talk about on the floor.',
        'Each member takes their result as a PDF or via QR.',
        'Works alongside MANAGER, your management panel.',
      ],
    },
    {
      label: 'Studios and clinics',
      title: 'Objective measurements, reports ready to go.',
      desc: 'Your professional eye, plus movement data measured by camera, to assess and show each person’s progress.',
      benefits: [
        'Mobility, posture and balance measured with the camera.',
        'Reports to hand to each client or patient.',
        'Assessments with an AI training plan (RECKON).',
        'Regulation and wellbeing tools (NEURA).',
      ],
    },
    {
      label: 'Homes',
      title: 'Your gym and your nutrition at home.',
      desc: 'A totem for the whole family: train with guidance, check what you eat and follow your progress without leaving the living room.',
      benefits: [
        'Log your meals and check calories and plan with SUPPLY.',
        'Short routines to fit your time and energy with MICROFIT.',
        'Day-by-day running plans with RUNNING.',
        'One screen for everyone at home.',
      ],
    },
  ],
  suiteTitle: 'And any app in the Cultiva suite.',
  suiteText: 'If it already exists on cultivafitness.app, it can live on the totem.',
  suite: [
    'Nutrition: calories, plan and shopping.',
    '3 to 15-minute routines.',
    'Running plans with HR zones.',
    'Nervous system regulation.',
    'Assessments and AI plans.',
    'Movement analysis with a camera.',
  ],
  howLabel: 'HOW IT WORKS',
  howTitle: 'Three steps, no manual.',
  steps: [
    { title: 'Step up to the totem', desc: 'Pick the app, create your profile or continue as a guest.' },
    { title: 'The camera sees you and guides you', desc: 'On-screen instructions, countdown and automatic measurement.' },
    { title: 'Take your result with you', desc: 'A one-page PDF and a QR to open it on your phone.' },
  ],
  howTags: ['One-page report', 'QR for your phone', 'AI measurement'],
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'What screen does the totem have?',
      a: 'A 27″ or 32″ touchscreen, vertical so your whole body fits in the camera. There is also a horizontal design for clinics and receptions.',
    },
    {
      q: 'Can it be used without a professional present?',
      a: 'Yes. The apps are self-guided: they explain each step, time everything and measure with the camera. The professional can review the results afterwards.',
    },
    {
      q: 'How much does it cost?',
      a: 'We haven’t published prices yet. Message us and tell us if it’s for a gym, a studio or your home, and we’ll send you a quote.',
    },
    {
      q: 'Does it need an internet connection?',
      a: 'Assessments run on the unit itself. For PDF via QR, updates and online apps, a connection is recommended. [DEFINIR: exact requirements]',
    },
    {
      q: 'What happens to people’s data?',
      a: 'We design the apps to store the bare minimum: for example, FITCHECK keeps results only on the unit, and each person takes theirs as a PDF. [DEFINIR: final policy before publishing]',
    },
    {
      q: 'Can I request my own app on the totem?',
      a: 'Yes, we build custom apps. Check out the development service and message us with your idea.',
      linkLabel: 'See custom development',
    },
  ],
  ctaTitle: 'Want a totem in your gym, your studio or your home?',
  ctaText: 'Tell us about your case and we’ll put together a proposal with the model and apps that suit you best.',
  ctaWa: 'Message us on WhatsApp',
  ctaApps: 'See all the apps',
};

const COPY = { es, en };

/* ---------- Datos que no dependen del idioma ---------- */
const MODEL_BASE: { id: string; name: string; img: string }[] = [
  { id: 'pro', name: 'Black', img: '/images/totems/totem-pro.webp' },
  { id: 'tower', name: 'Tower', img: '/images/totems/totem-tower.webp' },
  { id: 'horizon', name: 'Horizon', img: '/images/totems/totem-horizon.webp' },
  { id: 'home', name: 'Home', img: '/images/totems/totem-home.webp' },
  { id: 'studio', name: 'Studio', img: '/images/totems/totem-studio.webp' },
];

const PIECE_BASE: { icon: LucideIcon; x: number; y: number }[] = [
  { icon: Monitor, x: 50, y: 31.5 },
  { icon: Camera, x: 50, y: 45.4 },
  { icon: Footprints, x: 50, y: 82 },
];

const STAR_BASE: { name: string; color: string; icon: LucideIcon }[] = [
  { name: 'FITCHECK', color: '#22C55E', icon: ScanLine },
  { name: 'VIRTUALFIT', color: '#A855F7', icon: Dumbbell },
  { name: 'VITRUVIO', color: '#F59E0B', icon: Activity },
];

const AUDIENCE_BASE: { id: string; icon: LucideIcon; apps: string[] }[] = [
  { id: 'gyms', icon: Dumbbell, apps: ['FITCHECK', 'VIRTUALFIT', 'VITRUVIO', 'BIOMATCH', 'MANAGER'] },
  { id: 'studios', icon: Stethoscope, apps: ['BIOMATCH', 'RECKON', 'FITCHECK', 'NEURA'] },
  { id: 'homes', icon: Home, apps: ['SUPPLY', 'MICROFIT', 'RUNNING', 'VIRTUALFIT', 'NEURA'] },
];

const SUITE_BASE: { name: string; color: string; bg: string; border: string }[] = [
  { name: 'SUPPLY', color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0' },
  { name: 'MICROFIT', color: '#4F46E5', bg: '#EEF2FF', border: '#C7D2FE' },
  { name: 'RUNNING', color: '#65A30D', bg: '#F7FEE7', border: '#D9F99D' },
  { name: 'NEURA', color: '#B45309', bg: '#FFFBEB', border: '#FDE68A' },
  { name: 'RECKON', color: '#0F766E', bg: '#F0FDFA', border: '#99F6E4' },
  { name: 'BIOMATCH', color: '#0369A1', bg: '#F0F9FF', border: '#BAE6FD' },
];

const STEP_ICONS: LucideIcon[] = [Footprints, Camera, QrCode];
const HOW_ICONS: LucideIcon[] = [FileText, QrCode, Brain];

/* ============================================================ */

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        on ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`font-mono-label tracking-[0.2em] block mb-4 ${dark ? 'text-[#86EFAC]' : 'text-cultiva-green-dark'}`}
    >
      {children}
    </span>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#16191B] to-[#0B0F10] pt-32 pb-16 lg:pb-0 text-white">
      <div className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-[#16A34A]/20 blur-[140px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[460px] w-[460px] rounded-full bg-[#2563EB]/15 blur-[140px]" />

      <div className="site-container relative z-10 px-6">
        <div className="grid items-center gap-8 lg:min-h-[760px] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-mono-label text-[11px] tracking-[0.2em] text-[#86EFAC] sm:text-xs">
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              {c.heroBadge}
            </span>

            <h1 className="text-balance mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl xl:text-[3.6rem]">
              {c.heroTitleA}
              <span className="gradient-text">{c.heroTitleB}</span>
            </h1>

            <p className="mx-auto mt-6 max-w-[560px] text-lg leading-relaxed text-white/75 lg:mx-0">
              {c.heroText}
            </p>

            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:justify-start justify-center">
              <a
                href={waUrl(c.waGeneral)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cultiva-green px-7 py-4 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(22,163,74,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(22,163,74,0.5)]"
              >
                {c.heroCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#modelos"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {c.heroCta2}
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/60 lg:justify-start">
              {c.heroBullets.map((t, i) => (
                <li key={t} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: ['#22C55E', '#3B82F6', '#FACC15', '#A855F7'][i] }}
                  />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Tótem destacado */}
          <div className="relative mx-auto w-full max-w-[420px] lg:max-w-[520px]">
            <img
              src="/images/totems/totem-pro.webp"
              alt={c.heroImgAlt}
              width={768}
              height={1376}
              className="h-auto w-full"
              style={{
                WebkitMaskImage: 'radial-gradient(ellipse 62% 58% at 50% 50%, #000 62%, transparent 100%)',
                maskImage: 'radial-gradient(ellipse 62% 58% at 50% 50%, #000 62%, transparent 100%)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- ANATOMÍA ---------------- */
function Anatomy() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  const [active, setActive] = useState(0);

  return (
    <section className="bg-cultiva-bg px-6 py-24">
      <div className="site-container">
        <Reveal className="mx-auto mb-14 max-w-[720px] text-center">
          <Eyebrow>{c.anaLabel}</Eyebrow>
          <h2 className="text-balance mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {c.anaTitle}
          </h2>
          <p className="text-lg text-cultiva-secondary">{c.anaText}</p>
        </Reveal>

        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,440px)_1fr] lg:gap-20">
          <Reveal className="mx-auto w-full max-w-[400px] lg:max-w-none">
            <div className="relative aspect-[768/1376] overflow-hidden rounded-[32px] bg-[#16191B] shadow-[0_30px_80px_rgba(15,23,42,0.35)]">
              <img
                src="/images/totems/totem-pro.webp"
                alt={c.anaImgAlt}
                width={768}
                height={1376}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {PIECE_BASE.map((p, i) => (
                <button
                  key={c.pieces[i].title}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={c.pieces[i].title}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                >
                  <span
                    className={`absolute inset-0 rounded-full bg-[#22C55E] ${
                      active === i ? 'animate-ping opacity-60' : 'opacity-0'
                    }`}
                  />
                  <span
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-bold transition-all duration-300 ${
                      active === i
                        ? 'scale-110 border-white bg-[#16A34A] text-white shadow-[0_0_24px_rgba(34,197,94,0.8)]'
                        : 'border-white/70 bg-black/50 text-white backdrop-blur'
                    }`}
                  >
                    {i + 1}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>

          <div className="flex flex-col gap-4">
            {PIECE_BASE.map((pb, i) => {
              const p = { ...pb, ...c.pieces[i] };
              const Icon = p.icon;
              const on = active === i;
              return (
                <Reveal key={p.title} delay={i * 90}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className={`flex w-full items-start gap-5 rounded-3xl border p-6 text-left transition-all duration-300 ${
                      on
                        ? 'border-[#BBF7D0] bg-[#F0FDF4] shadow-[0_16px_40px_rgba(22,163,74,0.12)]'
                        : 'border-cultiva-border bg-cultiva-surface hover:border-[#BBF7D0]'
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                        on ? 'bg-[#16A34A] text-white' : 'bg-cultiva-green/10 text-cultiva-green-dark'
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="mb-1 block font-mono-label text-[11px] tracking-[0.2em] text-cultiva-green-dark">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="mb-1.5 block text-xl font-semibold">{p.title}</span>
                      <span className="block leading-relaxed text-cultiva-secondary">{p.desc}</span>
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- LÍNEA DE MODELOS (galería a pantalla completa) ---------------- */
function Lineup() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  const [i, setI] = useState(0);
  const m = { ...MODEL_BASE[i], ...c.models[i] };
  const waModel = waUrl(c.waModel(m.name));

  return (
    <section id="modelos" className="relative scroll-mt-20 overflow-hidden bg-[#0B1210] px-6 py-24 text-white">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-[#16A34A]/15 blur-[140px]" />

      <div className="site-container relative">
        <Reveal className="mx-auto mb-12 max-w-[720px] text-center">
          <Eyebrow dark>{c.lineLabel}</Eyebrow>
          <h2 className="text-balance mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {c.lineTitle}
          </h2>
          <p className="text-lg text-white/70">{c.lineText}</p>
        </Reveal>

        {/* Escritorio: galería acordeón */}
        <Reveal>
          <div
            role="tablist"
            aria-label={c.lineAria}
            className="mx-auto hidden aspect-[1240/760] w-full max-w-[1240px] gap-3 md:flex"
          >
            {MODEL_BASE.map((mm, idx) => {
              const on = idx === i;
              return (
                <button
                  key={mm.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-label={`${c.totemWord} ${mm.name}`}
                  onClick={() => setI(idx)}
                  className={`group relative min-w-0 overflow-hidden rounded-[28px] border text-left outline-none transition-[flex-grow,border-color,box-shadow] duration-700 ease-out focus-visible:ring-2 focus-visible:ring-[#86EFAC] ${
                    on
                      ? 'border-white/30 shadow-[0_30px_80px_rgba(0,0,0,0.6)]'
                      : 'border-white/10 hover:border-white/30'
                  }`}
                  style={{ flex: `${on ? 2.26 : 1} 1 0%` }}
                >
                  <img
                    src={mm.img}
                    alt={`${c.totemWord} ${mm.name}`}
                    width={768}
                    height={1376}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out ${
                      on ? 'scale-100' : 'scale-105 group-hover:scale-110'
                    }`}
                  />
                  <span
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      on ? 'opacity-0' : 'bg-black/35 opacity-100 group-hover:opacity-60'
                    }`}
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-5 pb-5 pt-16">
                    <span className="block font-mono-label text-[10px] tracking-[0.2em] text-[#86EFAC]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className={`block font-bold ${on ? 'text-2xl' : 'text-lg'}`}>{mm.name}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Celular: carrusel */}
        <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:hidden">
          {MODEL_BASE.map((mm, idx) => (
            <button
              key={mm.id}
              type="button"
              onClick={() => setI(idx)}
              aria-label={`${c.totemWord} ${mm.name}`}
              aria-pressed={idx === i}
              className={`relative aspect-[768/1376] w-[62%] shrink-0 snap-center overflow-hidden rounded-3xl border transition-all ${
                idx === i ? 'border-white/60 shadow-[0_20px_50px_rgba(0,0,0,0.6)]' : 'border-white/10 opacity-70'
              }`}
            >
              <img src={mm.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-4 pt-12 text-left text-lg font-bold">
                {mm.name}
              </span>
            </button>
          ))}
        </div>

        {/* Detalle del modelo elegido */}
        <div
          key={m.id}
          className="totem-fade mx-auto mt-10 grid max-w-[1240px] gap-8 rounded-[28px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur md:grid-cols-[1.2fr_1fr_1fr] md:p-10"
        >
          <div>
            <span className="font-mono-label text-[11px] tracking-[0.2em] text-[#86EFAC]">
              {c.lineOf(i + 1)}
            </span>
            <h3 className="mt-2 text-4xl font-bold tracking-tight">{m.name}</h3>
            <p className="mt-1 text-lg font-medium text-[#86EFAC]">{m.tagline}</p>
            <p className="mt-4 leading-relaxed text-white/70">{m.desc}</p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/50">{c.idealFor}</h4>
            <div className="mb-6 flex flex-wrap gap-2">
              {m.ideal.map((t) => (
                <span key={t} className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm text-white/90">
                  {t}
                </span>
              ))}
            </div>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-white/50">{c.onScreen}</h4>
            <p className="text-white/80">{m.onScreen}</p>
          </div>

          <div className="flex flex-col">
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/50">{c.includes}</h4>
            <ul className="mb-6 space-y-2.5">
              {c.includesList.map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-white/85">
                  <Check className="h-4 w-4 shrink-0 text-[#86EFAC]" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <a
              href={waModel}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#166534] transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-50"
            >
              {c.askFor(m.name)}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-white/40">
          {c.disclaimer}
        </p>
      </div>
    </section>
  );
}

/* ---------------- APPS ESTRELLA ---------------- */
function StarApps() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  return (
    <section className="bg-cultiva-bg px-6 py-24">
      <div className="site-container">
        <Reveal className="mx-auto mb-14 max-w-[760px] text-center">
          <Eyebrow>{c.starLabel}</Eyebrow>
          <h2 className="text-balance mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {c.starTitle}
          </h2>
          <p className="text-lg text-cultiva-secondary">{c.starText}</p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {STAR_BASE.map((ab, idx) => {
          const a = { ...ab, ...c.starApps[idx] };
            const Icon = a.icon;
            return (
              <Reveal key={a.name} delay={idx * 110}>
                <article
                  className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#0E1614] p-8 text-white shadow-[0_24px_60px_rgba(15,23,42,0.25)] transition-transform duration-300 hover:-translate-y-1"
                  style={{ '--c': a.color } as CSSProperties}
                >
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-40 blur-[70px]"
                    style={{ backgroundColor: a.color }}
                  />
                  <div className="relative mb-6 flex items-center justify-between">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${a.color} 22%, transparent)`,
                        boxShadow: `0 0 28px color-mix(in srgb, ${a.color} 45%, transparent)`,
                      }}
                    >
                      <Icon className="h-6 w-6" style={{ color: a.color }} aria-hidden="true" />
                    </span>
                    <span
                      className="rounded-full border px-3 py-1 font-mono-label text-[10px] tracking-[0.18em]"
                      style={{ borderColor: `color-mix(in srgb, ${a.color} 55%, transparent)`, color: a.color }}
                    >
                      {a.badge.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="relative text-3xl font-extrabold tracking-tight">{a.name}</h3>
                  <p className="relative mt-2 text-lg font-medium" style={{ color: a.color }}>
                    {a.tagline}
                  </p>

                  <ul className="relative mt-6 space-y-3.5">
                    {a.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-[15px] leading-relaxed text-white/75">
                        <Check className="mt-1 h-4 w-4 shrink-0" style={{ color: a.color }} aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PARA QUIÉN ---------------- */
function Audiences() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  const [id, setId] = useState(AUDIENCE_BASE[0].id);
  const aIdx = Math.max(0, AUDIENCE_BASE.findIndex((x) => x.id === id));
  const a = { ...AUDIENCE_BASE[aIdx], ...c.audiences[aIdx] };

  return (
    <section className="bg-[#F0FDF4] px-6 py-24">
      <div className="site-container">
        <Reveal className="mx-auto mb-10 max-w-[720px] text-center">
          <Eyebrow>{c.audLabel}</Eyebrow>
          <h2 className="text-balance mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {c.audTitle}
          </h2>
          <p className="text-lg text-cultiva-secondary">{c.audText}</p>
        </Reveal>

        <div
          role="tablist"
          aria-label={c.audAria}
          className="mx-auto mb-10 flex w-fit max-w-full flex-wrap justify-center gap-2 rounded-3xl border border-cultiva-border bg-white p-1.5 shadow-sm"
        >
          {AUDIENCE_BASE.map((xb, xi) => {
            const x = { ...xb, ...c.audiences[xi] };
            const Icon = x.icon;
            const on = x.id === id;
            return (
              <button
                key={x.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setId(x.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  on ? 'bg-[#166534] text-white shadow' : 'text-cultiva-secondary hover:text-cultiva-text'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {x.label}
              </button>
            );
          })}
        </div>

        <div
          key={a.id}
          className="totem-fade mx-auto grid max-w-[1100px] gap-10 rounded-[28px] border border-[#BBF7D0] bg-white p-8 shadow-[0_20px_60px_rgba(22,101,52,0.08)] md:grid-cols-2 md:p-12"
        >
          <div>
            <h3 className="mb-3 text-3xl font-bold tracking-tight">{a.title}</h3>
            <p className="mb-8 leading-relaxed text-cultiva-secondary">{a.desc}</p>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-cultiva-muted">
              {c.recommended}
            </h4>
            <div className="flex flex-wrap gap-2">
              {a.apps.map((app) => (
                <span
                  key={app}
                  className="rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-3.5 py-1.5 text-sm font-semibold text-cultiva-green-dark"
                >
                  {app}
                </span>
              ))}
            </div>
          </div>
          <ul className="flex flex-col justify-center gap-4">
            {a.benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 rounded-2xl bg-[#F0FDF4] p-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#16A34A]">
                  <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                </span>
                <span className="leading-relaxed text-cultiva-text">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Toda la suite */}
        <div className="mx-auto mt-20 max-w-[1100px]">
          <h3 className="mb-2 text-center text-2xl font-bold tracking-tight sm:text-3xl">
            {c.suiteTitle}
          </h3>
          <p className="mb-8 text-center text-cultiva-secondary">{c.suiteText}</p>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            {SUITE_BASE.map((s, idx) => (
              <Reveal key={s.name} delay={idx * 60}>
                <div
                  className="h-full rounded-2xl border p-5"
                  style={{ backgroundColor: s.bg, borderColor: s.border }}
                >
                  <span className="mb-2 block text-lg font-bold" style={{ color: s.color }}>
                    {s.name}
                  </span>
                  <span className="text-sm leading-relaxed text-cultiva-secondary">{c.suite[idx]}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CÓMO SE VIVE ---------------- */
function HowItWorks() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  return (
    <section className="bg-cultiva-bg px-6 py-24">
      <div className="site-container">
        <Reveal className="mx-auto mb-14 max-w-[680px] text-center">
          <Eyebrow>{c.howLabel}</Eyebrow>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{c.howTitle}</h2>
        </Reveal>

        <div className="mx-auto grid max-w-[1000px] gap-6 md:grid-cols-3">
          {c.steps.map((s, idx) => {
            const Icon = STEP_ICONS[idx];
            return (
              <Reveal key={s.title} delay={idx * 110}>
                <div className="relative h-full rounded-3xl border border-cultiva-border bg-cultiva-surface p-7">
                  <span className="absolute right-6 top-5 text-5xl font-extrabold text-cultiva-green/15">
                    {idx + 1}
                  </span>
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cultiva-green/10">
                    <Icon className="h-6 w-6 text-cultiva-green-dark" aria-hidden="true" />
                  </span>
                  <h3 className="mb-2 text-xl font-semibold">{s.title}</h3>
                  <p className="leading-relaxed text-cultiva-secondary">{s.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mx-auto mt-10 flex max-w-[1000px] flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-cultiva-muted">
          <span className="inline-flex items-center gap-2">
            <FileText className="h-4 w-4 text-cultiva-green-dark" aria-hidden="true" /> {c.howTags[0]}
          </span>
          <span className="inline-flex items-center gap-2">
            <QrCode className="h-4 w-4 text-cultiva-green-dark" aria-hidden="true" /> {c.howTags[1]}
          </span>
          <span className="inline-flex items-center gap-2">
            <Brain className="h-4 w-4 text-cultiva-green-dark" aria-hidden="true" /> {c.howTags[2]}
          </span>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
function Faq() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  return (
    <section className="bg-cultiva-bg px-6 pb-24">
      <div className="mx-auto max-w-[760px]">
        <h2 className="text-balance mb-10 text-center text-3xl font-bold tracking-tight sm:text-4xl">{c.faqTitle}</h2>
        <div className="flex flex-col gap-3">
          {c.faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-cultiva-border bg-cultiva-surface open:border-cultiva-green/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  className="shrink-0 text-2xl leading-none text-cultiva-green-dark transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <div className="px-6 pb-5 leading-relaxed text-cultiva-secondary">
                <p>{item.a}</p>
                {item.linkLabel && (
                  <Link to="/desarrollo" className="mt-2 inline-block font-medium text-cultiva-green-dark hover:underline">
                    {item.linkLabel} →
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA FINAL ---------------- */
function FinalCta() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  return (
    <section className="px-6 pb-24">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#166534] to-[#15803D] px-8 py-14 text-center text-white shadow-[0_30px_80px_rgba(22,101,52,0.35)] sm:px-14 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#4ADE80]/30 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-[#FACC15]/20 blur-[90px]" />
          <div className="relative">
            <h2 className="text-balance mx-auto mb-4 max-w-[720px] text-3xl font-extrabold tracking-tight sm:text-5xl">
              {c.ctaTitle}
            </h2>
            <p className="mx-auto mb-9 max-w-[560px] text-lg text-white/85">{c.ctaText}</p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={waUrl(c.waGeneral)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#166534] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.2)]"
              >
                {c.ctaWa}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/#apps"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {c.ctaApps}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Totems() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  return (
    <div className="relative min-h-screen bg-cultiva-bg text-cultiva-text">
      <SeoHead
        title={c.seoTitle}
        description={c.seoDesc}
      />
      <style>{`
        @keyframes totem-fade { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        .totem-fade { animation: totem-fade 0.55s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .totem-fade { animation: none; } }
      `}</style>
      <Navbar />
      <main>
        <Hero />
        <Anatomy />
        <Lineup />
        <StarApps />
        <Audiences />
        <HowItWorks />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
