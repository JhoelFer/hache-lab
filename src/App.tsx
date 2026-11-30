import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowUp, BookOpenText, Boxes, Building2, Check, ChevronDown, Database, ExternalLink, Eye, Heart, HeartHandshake, Layers, Lock, MousePointerClick, Package, Pause, Play, Search, ShieldCheck, ShoppingBag, SkipForward, Sparkles, Terminal, UserRound, Wallet, Zap } from 'lucide-react';

const sizes = [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45];
type Variant = { colorway: string; stock: number[]; sold: string };
type Model = { name: string; brand: string; variants: Variant[] };

const stockData: Model[] = [
  { name: 'Air Force 1', brand: 'Ejemplo de modelo', variants: [
    { colorway: 'Triple White', stock: [2, 4, 0, 5, 8, 3, 1, 6, 2, 0, 4], sold: 'Talle 40' },
    { colorway: 'Panda', stock: [0, 1, 3, 2, 0, 7, 5, 2, 1, 3, 0], sold: 'Talle 42' },
    { colorway: 'White / Black', stock: [3, 2, 6, 0, 4, 1, 2, 5, 3, 2, 1], sold: 'Talle 37' },
  ]},
  { name: 'Samba OG', brand: 'Ejemplo de modelo', variants: [
    { colorway: 'Cloud White', stock: [5, 3, 2, 0, 1, 4, 6, 2, 0, 3, 2], sold: 'Talle 41' },
    { colorway: 'Panda', stock: [1, 0, 4, 3, 2, 5, 0, 1, 4, 2, 3], sold: 'Talle 38' },
  ]},
  { name: 'Forum Low', brand: 'Ejemplo de modelo', variants: [
    { colorway: 'White / Green', stock: [2, 2, 0, 3, 5, 1, 0, 4, 2, 1, 3], sold: 'Talle 39' },
    { colorway: 'Triple White', stock: [4, 1, 3, 2, 0, 6, 3, 2, 1, 0, 2], sold: 'Talle 40' },
  ]},
];

const laufModules = [
  { icon: <UserRound size={20} />, title: 'Usuarios y Roles', text: 'Alta, edición, baja y listado de usuarios. Login con roles Administrador y Empleado. Cada rol ve y puede hacer solo lo que le corresponde; el acceso restringido evita que un empleado toque configuraciones o datos que no son de su área.' },
  { icon: <Package size={20} />, title: 'Productos', text: 'Cada producto tiene código único, nombre, descripción con modelo, talle y color, categoría, precio, stock y estado Activo / Inactivo. Permite buscar, dar de alta, modificar y dar de baja sin perder el historial.' },
  { icon: <Layers size={20} />, title: 'Categorías', text: 'Organizan los productos por características similares. Sirven para ordenar el catálogo, buscar más rápido y entender qué tipo de mercadería se mueve más.' },
  { icon: <Building2 size={20} />, title: 'Proveedores', text: 'Datos y contacto de cada proveedor, más el historial de abastecimiento. Así queda registro de a quién se le compró, cuándo y qué productos entraron.' },
  { icon: <ShoppingBag size={20} />, title: 'Compras', text: 'Se elige el proveedor, se agregan productos con cantidad y precio de compra, y el total se calcula solo. Al confirmar, el stock sube y se guardan la cabecera y el detalle de la compra.' },
  { icon: <Wallet size={20} />, title: 'Ventas', text: 'Se elige el cliente y se agregan productos. Antes de agregar, el sistema valida que haya stock suficiente. Calcula subtotal y total, registra el pago en efectivo y al confirmar descuenta stock y guarda cabecera + detalle.' },
  { icon: <Boxes size={20} />, title: 'Reportes', text: 'Ventas por período, compras por período, productos más vendidos, ingresos y control de costos. La información deja de depender de la memoria o de una planilla suelta.' },
  { icon: <Database size={20} />, title: 'Base de datos', text: 'Relacional en SQL Server, con DDL y DML. Tablas: Usuario, Rol, Permiso, Cliente, Proveedor, Producto, Categoría, Compra, Detalle_Compra, Venta y Detalle_Venta. Una compra tiene muchos detalles, una venta tiene muchos detalles y un producto pertenece a una categoría.' },
];

const nexusFeatures = [
  'Login en 2 pasos para Súper Admin, con Face ID simulado y bloqueo por intentos fallidos.',
  'Alta de negocio con preguntas Sí / No que definen el plan automáticamente.',
  'Regla de plan: 1 Sí o más = Profesional $90.000/mes · 0 Sí = Básico $40.000/mes.',
  'Cobranza con estados En prueba, Al día, Por vencer y Vencido.',
  'Negocio vencido bloqueado hasta aceptar el pago con comprobante.',
  'Papelera con 30 días para recuperar lo eliminado.',
  'La duración del servicio bloquea turnos superpuestos.',
  'Backup exportable y auditoría de cada acción importante.',
  'Modo claro / oscuro solo en el panel del Súper Admin.',
];

const typewriterPhrases = ['Tu negocio, en piloto automático.', 'Stock exacto por variante.', 'Sin vender lo que no hay.'];
const marqueeWords = ['NEXUS', 'Lauf Store', 'Stock', 'Mi Colección', 'C#', 'SQL', 'PWA', 'Supabase', 'Windows Forms', 'Multi-tenant', 'Roles y permisos', 'Validaciones de stock', 'Cobranza'];
const particles = [
  { left: '8%', top: '18%', size: 5, delay: '0s' }, { left: '18%', top: '62%', size: 3, delay: '0.7s' },
  { left: '34%', top: '12%', size: 4, delay: '1.2s' }, { left: '52%', top: '74%', size: 3, delay: '0.3s' },
  { left: '68%', top: '16%', size: 5, delay: '1.6s' }, { left: '82%', top: '48%', size: 3, delay: '0.9s' },
  { left: '90%', top: '82%', size: 4, delay: '0.2s' }, { left: '44%', top: '38%', size: 2, delay: '1.9s' },
  { left: '12%', top: '88%', size: 3, delay: '1.1s' }, { left: '76%', top: '88%', size: 2, delay: '0.5s' },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const fn = () => setReduced(mq.matches);
    mq.addEventListener?.('change', fn);
    return () => mq.removeEventListener?.('change', fn);
  }, []);
  return reduced;
}

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function Counter({ end, suffix = '', label, sub }: { end: number; suffix?: string; label: string; sub: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); obs.disconnect(); } }, { threshold: 0.4 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!started) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setValue(end); return; }
    const start = performance.now(); const dur = 1300;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setValue(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, end]);
  return (
    <div ref={ref} className="text-center">
      <p className="text-[clamp(2rem,6vw,2.9rem)] font-extrabold leading-none tracking-tight"><span className="gradient-text">{value}{suffix}</span></p>
      <p className="mt-2 text-sm font-bold">{label}</p>
      <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{sub}</p>
    </div>
  );
}

function Spotlight({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return <div ref={ref} onMouseMove={onMove} className={`spotlight ${className}`}>{children}</div>;
}

function Timeline({ title, steps }: { title: string; steps: { t: string; d: string }[] }) {
  return (
    <article className="card rounded-3xl p-6">
      <h3 className="font-extrabold">{title}</h3>
      <ol className="relative mt-6 space-y-6 border-l-2 border-[var(--border)] pl-6">
        {steps.map((s, i) => (
          <TimelineStep key={s.t} index={i} title={s.t} text={s.d} />
        ))}
      </ol>
      <p className="mt-5 text-xs leading-5 text-[var(--muted)]">La línea se dibuja al scrollear: cada paso se ilumina cuando llega a pantalla.</p>
    </article>
  );
}
function TimelineStep({ index, title, text }: { index: number; title: string; text: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setActive(true); obs.disconnect(); } }, { threshold: 0.5 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return (
    <li ref={ref} className={`timeline-step ${active ? 'is-active' : ''}`} style={{ transitionDelay: `${index * 70}ms` }}>
      <span className="timeline-dot absolute -left-[37px] grid h-7 w-7 place-items-center rounded-full bg-[#232B3D] text-[11px] font-extrabold text-white">{index + 1}</span>
      <p className="font-bold">{title}</p>
      <p className="mt-1 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">{text}</p>
    </li>
  );
}

function SectionHead({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return (
    <div className="max-w-3xl">
      <p className="mono text-[12px] font-bold tracking-[0.18em] uppercase text-[#A5B4FC]">{kicker}</p>
      <h2 className="mt-3 text-[clamp(1.75rem,5vw,2.75rem)] leading-[1.08] font-extrabold tracking-tight">{title}</h2>
      <p className="mt-4 text-[15px] leading-7 text-[var(--muted)] [overflow-wrap:anywhere]">{text}</p>
    </div>
  );
}

function Accordion({ item, open, onToggle }: { item: (typeof laufModules)[number]; open: boolean; onToggle: () => void }) {
  return (
    <article className="card lift overflow-hidden rounded-2xl">
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center gap-3 px-4 py-4 text-left sm:px-5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#6B82F3]/15 text-[#A5B4FC]">{item.icon}</span>
        <span className="min-w-0 flex-1 text-[15px] font-bold [overflow-wrap:anywhere]">{item.title}</span>
        <ChevronDown size={19} className={`acc-arrow shrink-0 text-[var(--muted)] ${open ? 'open' : ''}`} />
      </button>
      <div className={`acc-panel ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="acc-inner"><p className="border-t border-[var(--border)] px-4 py-4 text-sm leading-6 text-[var(--muted)] sm:px-5 [overflow-wrap:anywhere]">{item.text}</p></div>
      </div>
    </article>
  );
}

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <article className="card lift overflow-hidden rounded-2xl">
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center gap-3 px-4 py-4 text-left sm:px-5">
        <span className="min-w-0 flex-1 text-[15px] font-bold [overflow-wrap:anywhere]">{q}</span>
        <ChevronDown size={19} className={`acc-arrow shrink-0 text-[#A5B4FC] ${open ? 'open' : ''}`} />
      </button>
      <div className={`acc-panel ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="acc-inner"><p className="border-t border-[var(--border)] px-4 py-4 text-sm leading-6 text-[var(--muted)] sm:px-5 [overflow-wrap:anywhere]">{a}</p></div>
      </div>
    </article>
  );
}

const faqs = [
  { q: '¿Es una demo donde se puede operar?', a: 'No. Esta página es informativa: explica qué hace cada sistema, para quién es y cómo está armado. Los ejemplos de stock son de ejemplo, de solo lectura, y no se opera desde acá.' },
  { q: '¿Qué base usa cada proyecto?', a: 'NEXUS usa Supabase con reglas por business_id. Lauf Store usa SQL Server relacional. Stock Zapatillas usa una base relacional con variantes únicas por producto + colorway + talle.' },
  { q: '¿Puedo pedir una versión para mi negocio?', a: 'Esta página es el punto de partida para entender los sistemas. Si un proyecto te sirve de referencia, el contacto está al final de la página, junto con el resumen de cada sistema.' },
  { q: '¿Por qué el stock se controla por variante y no por modelo?', a: 'Porque “una zapatilla” sin talle ni colorway genera errores. La unidad que importa es modelo + colorway + talle: así no se vende lo que no hay y el historial queda por variante exacta.' },
  { q: '¿NEXUS ve los datos internos de cada negocio?', a: 'No. El Súper Admin ve negocios, planes, pagos y cobranza, pero no turnos, clientes, caja interna ni notas de cada negocio. Privacidad no negociable.' },
  { q: '¿Mi Colección es para vender?', a: 'No, es para organizar tu colección personal. El que vende es Stock Zapatillas / Lauf Store. Mi Colección es para saber qué pares tenés, cuáles te faltan y cuáles querés conseguir.' },
];

const feelCards = [
  { icon: <ShieldCheck size={22} />, front: 'Sin vender lo que no hay', back: 'La validación frena la venta si el talle tiene 0 pares. El error se evita antes de que pase, no después.' },
  { icon: <Zap size={22} />, front: 'Todo calculado solo', back: 'Subtotales, totales y movimientos de stock se actualizan al confirmar. Menos cuentas a mano y menos planillas sueltas.' },
  { icon: <HeartHandshake size={22} />, front: 'El cliente, sin fricción', back: 'Reservar es elegir servicio, fecha y hora, dejar datos y recibir el código NEX-XXXX. Simple de principio a fin.' },
];

type CodeToken = { text: string; cls: string };
const KW = 'text-[#C4B4FC]';
const FN = 'text-[#93C5FD]';
const ST = 'text-[#86EFAC]';
const CM = 'text-[#86EFAC]';
const PL = 'text-[#E2E8F0]';
const PU = 'text-[#94A3B8]';

const codeBlocks: { id: string; label: string; file: string; lines: CodeToken[][] }[] = [
  {
    id: 'nexus', label: 'NEXUS', file: 'nexus.ts',
    lines: [
      [{ text: '// NEXUS — Crear reserva', cls: CM }],
      [{ text: 'const ', cls: KW }, { text: 'codigo', cls: PL }, { text: ' = ', cls: PU }, { text: 'crearCodigo', cls: FN }, { text: '(', cls: PU }, { text: '"NEX"', cls: ST }, { text: ');', cls: PU }],
      [{ text: 'if ', cls: KW }, { text: '(plan === ', cls: PU }, { text: '"vencido"', cls: ST }, { text: ') {', cls: PU }],
      [{ text: '  return ', cls: KW }, { text: '{ error: ', cls: PU }, { text: '"Plan vencido"', cls: ST }, { text: ' };', cls: PU }],
      [{ text: '}', cls: PU }],
      [{ text: 'const ', cls: KW }, { text: 'reserva', cls: PL }, { text: ' = ', cls: PU }, { text: 'await ', cls: KW }, { text: 'crearReserva', cls: FN }, { text: '({', cls: PU }],
      [{ text: '  codigo, servicio, fecha, hora,', cls: PL }],
      [{ text: '});', cls: PU }],
      [{ text: 'return ', cls: KW }, { text: 'reserva;', cls: PL }],
    ],
  },
  {
    id: 'lauf', label: 'Lauf Store', file: 'lauf.cs',
    lines: [
      [{ text: '// Lauf Store — Venta con validación de stock', cls: CM }],
      [{ text: 'if ', cls: KW }, { text: '(stock < cantidad)', cls: PU }],
      [{ text: '{', cls: PU }],
      [{ text: '  return ', cls: KW }, { text: 'Error', cls: FN }, { text: '(', cls: PU }, { text: '"Sin stock suficiente"', cls: ST }, { text: ');', cls: PU }],
      [{ text: '}', cls: PU }],
      [{ text: 'stock -= cantidad;', cls: PL }],
      [{ text: 'GuardarVenta', cls: FN }, { text: '(venta);', cls: PU }],
      [{ text: 'return ', cls: KW }, { text: '"Venta confirmada"', cls: ST }, { text: ';', cls: PU }],
    ],
  },
  {
    id: 'stock', label: 'Stock Zapatillas', file: 'stock.sql',
    lines: [
      [{ text: '-- Stock por variante', cls: CM }],
      [{ text: 'SELECT ', cls: KW }, { text: 'stock', cls: PL }],
      [{ text: 'FROM ', cls: KW }, { text: 'Variantes', cls: PL }],
      [{ text: 'WHERE ', cls: KW }, { text: 'colorway = ', cls: PL }, { text: "'Panda'", cls: ST }],
      [{ text: '  AND ', cls: KW }, { text: 'talle = ', cls: PL }, { text: '42', cls: PL }, { text: ';', cls: PU }],
      [{ text: 'UPDATE ', cls: KW }, { text: 'Variantes', cls: PL }],
      [{ text: 'SET ', cls: KW }, { text: 'stock = stock - 1', cls: PL }],
      [{ text: 'WHERE ', cls: KW }, { text: 'colorway = ', cls: PL }, { text: "'Panda'", cls: ST }, { text: ' AND ', cls: KW }, { text: 'talle = ', cls: PL }, { text: '42', cls: PL }, { text: ';', cls: PU }],
    ],
  },
];

const terminalLines = [
  '> npm run build ... ✓ Compilado',
  '> Validando stock ... ✓ Stock validado',
  '> Creando reserva NEX-XXXX ... ✓ Reserva creada',
  '> Conectando base de datos ... ✓ Conectada',
];

function CodeLive() {
  const [blockIndex, setBlockIndex] = useState(0);
  const [chars, setChars] = useState(0);
  const [paused, setPaused] = useState(false);
  const [terminalCount, setTerminalCount] = useState(0);
  const reduced = useReducedMotion();
  const block = codeBlocks[blockIndex];
  const total = useMemo(() => block.lines.flat().reduce((sum, t) => sum + t.text.length, 0) + block.lines.length, [block]);

  useEffect(() => {
    if (reduced) { setChars(total); setTerminalCount(terminalLines.length); }
  }, [reduced, total]);

  useEffect(() => {
    if (reduced || paused) return;
    if (chars < total) {
      const t = window.setTimeout(() => setChars((c) => Math.min(total, c + 1)), 26);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => { setBlockIndex((b) => (b + 1) % codeBlocks.length); setChars(0); }, 1500);
    return () => window.clearTimeout(t);
  }, [chars, total, paused, reduced, blockIndex]);

  useEffect(() => {
    if (reduced) return;
    setTerminalCount(0);
    const id = window.setInterval(() => {
      setTerminalCount((c) => {
        if (c >= terminalLines.length) { window.clearInterval(id); return c; }
        return c + 1;
      });
    }, 620);
    return () => window.clearInterval(id);
  }, [blockIndex, reduced]);

  function selectBlock(i: number) { setBlockIndex(i); setChars(0); }
  function nextBlock() { setBlockIndex((b) => (b + 1) % codeBlocks.length); setChars(0); }

  let remaining = chars;
  const renderedLines = block.lines.map((line, li) => {
    const tokens = line.map((tok) => {
      if (remaining <= 0) return { ...tok, text: '' };
      const shown = tok.text.slice(0, remaining);
      remaining -= tok.text.length;
      return { ...tok, text: shown };
    });
    remaining = Math.max(0, remaining - 1);
    return { tokens, key: li };
  });

  return (
    <section id="codeando" className="scroll-mt-24 border-t border-[var(--border)] py-16">
      <Reveal><SectionHead kicker="Codeando en vivo" title="Así se construyó" text="Un vistazo al código que hay detrás de cada sistema: la reserva de NEXUS, la venta de Lauf Store y la consulta de stock por variante. Sin credenciales, sin login: solo la lógica que evita errores." /></Reveal>
      <Reveal delay={100}>
        <div className="mt-8 grid items-start gap-4 lg:grid-cols-[1fr_240px]">
          <div className="min-w-0">
            <article className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[#0B0E14] shadow-[0_24px_50px_rgba(0,0,0,.35)]">
              <div className="flex flex-wrap items-center gap-3 border-b border-[var(--border)] bg-[#151A26] px-4 py-3">
                <span className="flex shrink-0 gap-1.5" aria-hidden="true"><i className="block h-3 w-3 rounded-full bg-[#FB7185]" /><i className="block h-3 w-3 rounded-full bg-[#FBBF24]" /><i className="block h-3 w-3 rounded-full bg-[#34D399]" /></span>
                <div className="flex min-w-0 flex-wrap gap-1.5" role="tablist" aria-label="Archivos de código">
                  {codeBlocks.map((b, i) => (
                    <button key={b.id} role="tab" aria-selected={blockIndex === i} onClick={() => selectBlock(i)} className={`rounded-lg px-3 py-1.5 text-xs font-bold [overflow-wrap:anywhere] ${blockIndex === i ? 'bg-[#6B82F3]/25 text-white' : 'text-[var(--muted)] hover:text-white'}`}>{b.file}</button>
                  ))}
                </div>
                <div className="ml-auto flex shrink-0 gap-2">
                  <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Reanudar escritura de código' : 'Pausar escritura de código'} className="btn-anim flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[#0F1420] px-3 py-2 text-xs font-bold">{paused ? <Play size={14} /> : <Pause size={14} />}{paused ? 'Reanudar' : 'Pausa'}</button>
                  <button type="button" onClick={nextBlock} className="btn-anim flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[#0F1420] px-3 py-2 text-xs font-bold">Siguiente <SkipForward size={14} /></button>
                </div>
              </div>
              <div className="min-h-[290px] p-4 sm:min-h-[270px] sm:p-5" aria-label={`Código de ejemplo de ${block.label}`}>
                <pre className="mono whitespace-pre-wrap text-[13px] leading-6 [overflow-wrap:anywhere] sm:text-sm sm:leading-7"><code>{renderedLines.map((line) => (
                  <span key={line.key} className="block min-h-[1.5rem]">{line.tokens.map((tok, ti) => <span key={ti} className={tok.cls}>{tok.text}</span>)}</span>
                ))}<span className="code-caret" aria-hidden="true" /></code></pre>
                <p className="mt-3 text-xs text-[var(--muted)]">{paused ? 'En pausa — tocá Reanudar para seguir escribiendo.' : reduced ? 'Mostrando el código completo.' : 'Escribiendo en vivo…'}</p>
              </div>
            </article>
            <article className="mt-4 overflow-hidden rounded-3xl border border-[var(--border)] bg-[#0B0E14]">
              <div className="flex items-center gap-2 border-b border-[var(--border)] bg-[#151A26] px-4 py-2.5"><Terminal size={16} className="shrink-0 text-[#A5B4FC]" /><span className="mono text-xs font-bold text-[var(--muted)]">terminal</span><span className="terminal-dot ml-auto h-2 w-2 rounded-full bg-[#34D399]" aria-hidden="true" /></div>
              <div className="min-h-[116px] p-4" aria-live="polite">
                {terminalLines.slice(0, terminalCount).map((line) => <p key={line} className="mono tab-panel text-xs leading-6 text-[#C7D2FE] [overflow-wrap:anywhere] sm:text-[13px]">{line}</p>)}
                {terminalCount === 0 && <p className="mono text-xs leading-6 text-[var(--muted)]">Esperando salida…</p>}
              </div>
            </article>
          </div>
          <aside className="grid grid-cols-3 gap-2 lg:grid-cols-1" aria-label="Bloque que se está escribiendo">
            {codeBlocks.map((b, i) => {
              const active = blockIndex === i;
              return (
                <button key={b.id} type="button" onClick={() => selectBlock(i)} aria-pressed={active} className={`rounded-2xl border p-4 text-left transition-all duration-300 ${active ? 'border-[#6B82F3] bg-[#6B82F3]/15 shadow-[0_0_0_1px_rgba(107,130,243,.35),0_14px_30px_rgba(0,0,0,.25)]' : 'border-[var(--border)] bg-[var(--surface)] hover:border-[#6B82F3]/60'}`}>
                  <span className="flex items-center gap-2"><span className={`h-2.5 w-2.5 shrink-0 rounded-full ${active ? 'bg-[#34D399] terminal-dot' : 'bg-[#3A4358]'}`} aria-hidden="true" /><span className="mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">{b.file}</span></span>
                  <span className="mt-2 block text-sm font-extrabold [overflow-wrap:anywhere]">{b.label}</span>
                  <span className="mt-1 block text-xs leading-5 text-[var(--muted)]">{active ? (paused ? 'En pausa' : 'Escribiendo ahora…') : 'En espera'}</span>
                </button>
              );
            })}
          </aside>
        </div>
      </Reveal>
    </section>
  );
}

const projectTabs = [
  { id: 'nexus', label: 'NEXUS', tag: 'Proyecto 01 · Destacado', title: 'Plataforma multi-rubro, multi-tenant', text: 'Cada negocio tiene su propio sistema. Tres mundos separados: Súper Admin, Negocio y Cliente final. Cobranza por suscripción, turnos por duración y privacidad no negociable entre mundos.', points: ['3 mundos separados', 'Planes Básico $40.000 y Profesional $90.000', 'PWA instalable + modo offline'] },
  { id: 'lauf', label: 'Lauf Store', tag: 'Proyecto 02 · Trabajo académico', title: 'Compra y venta ordenada', text: 'Para un negocio unipersonal de indumentaria y calzado deportivo. Ocho módulos que ordenan el día a día: usuarios, productos, proveedores, compras, ventas y reportes.', points: ['8 módulos', 'Validación de stock antes de vender', 'C# + Windows Forms + SQL Server'] },
  { id: 'stock', label: 'Stock Zapatillas', tag: 'Proyecto 03 · Control de inventario', title: 'Inventario por variante exacta', text: 'El stock no es un número general por modelo: es por modelo + colorway + talle. Alertas de bajo stock, historial por variante y reportes por colorway y talle.', points: ['Variante = producto + colorway + talle', 'Talles del 35 al 45', 'No se puede vender un talle sin stock'] },
  { id: 'coleccion', label: 'Mi Colección', tag: 'Proyecto 04 · Nuevo sistema', title: 'Tu colección, ordenada en un solo lugar', text: 'Organizar las zapatillas que ya tenés: qué pares son, cuáles te faltan y cuáles querés conseguir. No es para vender, es para coleccionar.', points: ['Grilla tipo catálogo con fotos', 'Favoritos, en uso, guardados y wishlist', 'Conteo total y por marca'] },
];

function IntroOverlay({ reduced, onDone, onSkip }: { reduced: boolean; onDone: () => void; onSkip: () => void }) {
  // Intro forzada: 20s reales en modo normal, 3s solo con prefers-reduced-motion.
  // Secuencia con setTimeout encadenados (JS, no solo CSS):
  // 0–4s logo + anillo · 4–7s NEXUS letra por letra + Mis Proyectos · 7–9s código
  // 9–14s checks uno por uno · 14–17s pausa · 17–19s Bienvenido
  // 19–20s cortina DENTRO de los 20s · 20s fin. Total visible + salida = 20s.
  const totalDuration = reduced ? 3000 : 20000;
  const totalSeconds = Math.round(totalDuration / 1000);
  const [elapsed, setElapsed] = useState(0);
  const [phase, setPhase] = useState<'logo' | 'nexus' | 'code' | 'checks' | 'hold' | 'welcome' | 'curtain'>('logo');
  const [letterCount, setLetterCount] = useState(0);
  const [codeChars, setCodeChars] = useState(0);
  const [checkCount, setCheckCount] = useState(0);
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const codeText = '> inicializando proyectos...';
  const checks = ['NEXUS cargado', 'Lauf Store cargado', 'Stock Zapatillas cargado', 'Mi Colección cargado'];

  useEffect(() => {
    const start = Date.now();
    const tick = window.setInterval(() => setElapsed(Math.min(totalDuration, Date.now() - start)), 50);
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => { timers.push(window.setTimeout(fn, ms)); };
    if (reduced) {
      // Versión reducida: todo visible de inmediato, 2s de Bienvenido y 1s de cortina.
      setLetterCount(5);
      setCodeChars(codeText.length);
      setCheckCount(4);
      at(2000, () => setPhase('welcome'));
      at(2500, () => setPhase('curtain'));
      at(3000, () => { window.clearInterval(tick); setElapsed(totalDuration); if (!doneRef.current) { doneRef.current = true; onDoneRef.current(); } });
    } else {
      // Cadena explícita de pasos — ningún paso depende de una animación CSS.
      at(4000, () => setPhase('nexus'));
      // NEXUS letra por letra: 4,5s · 5s · 5,5s · 6s · 6,5s (+ subtítulo con la última).
      [4500, 5000, 5500, 6000, 6500].forEach((ms, i) => at(ms, () => setLetterCount(i + 1)));
      at(7000, () => setPhase('code'));
      // Código escribiéndose 7–9s: un carácter por timeout encadenado.
      for (let i = 1; i <= codeText.length; i += 1) at(7000 + i * 70, () => setCodeChars(i));
      at(9000, () => setPhase('checks'));
      // Checks uno por uno con pausa: 9s · 10,3s · 11,6s · 12,9s.
      [9000, 10300, 11600, 12900].forEach((ms, i) => at(ms, () => setCheckCount(i + 1)));
      at(14000, () => setPhase('hold'));
      at(17000, () => setPhase('welcome'));
      at(19000, () => setPhase('curtain'));
      at(20000, () => { window.clearInterval(tick); setElapsed(totalDuration); if (!doneRef.current) { doneRef.current = true; onDoneRef.current(); } });
    }
    return () => { window.clearInterval(tick); timers.forEach((t) => window.clearTimeout(t)); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, totalDuration]);

  const progress = Math.min(100, Math.round((elapsed / totalDuration) * 100));
  const remaining = Math.max(0, Math.ceil((totalDuration - elapsed) / 1000));
  const showWelcome = phase === 'welcome' || phase === 'curtain';
  const showNexus = reduced || phase !== 'logo';
  const showCode = reduced || phase === 'code' || phase === 'checks' || phase === 'hold';
  const showChecks = reduced || phase === 'checks' || phase === 'hold';
  const exiting = phase === 'curtain';

  return (
    <div className={`intro-overlay ${exiting ? 'is-exiting' : ''}`} role="dialog" aria-modal="true" aria-label="Intro de Mis Proyectos">
      <div className="intro-orb intro-orb-a" aria-hidden="true" />
      <div className="intro-orb intro-orb-b" aria-hidden="true" />
      <span className="intro-dot" style={{ left: '12%', top: '22%', width: 5, height: 5 }} aria-hidden="true" />
      <span className="intro-dot" style={{ left: '82%', top: '30%', width: 4, height: 4, animationDelay: '.6s' }} aria-hidden="true" />
      <span className="intro-dot" style={{ left: '22%', top: '76%', width: 4, height: 4, animationDelay: '1s' }} aria-hidden="true" />
      <span className="intro-dot" style={{ left: '74%', top: '78%', width: 5, height: 5, animationDelay: '.3s' }} aria-hidden="true" />
      <div className="intro-inner">
        {showWelcome ? (
          <>
            <p className="intro-welcome">Bienvenido<span className="gradient-text">.</span></p>
            <p className="mt-4 text-sm font-semibold text-[var(--muted)]">Entrando a Mis Proyectos…</p>
          </>
        ) : (
          <>
            <div className="intro-logo-wrap"><span className="intro-ring" aria-hidden="true" /><span className="intro-logo" aria-hidden="true">N</span></div>
            {showNexus && (
              <>
                <p className="intro-nexus" aria-label="NEXUS">{'NEXUS'.split('').slice(0, letterCount).map((letter, i) => <span key={i} className="intro-letter">{letter}</span>)}</p>
                {letterCount >= 5 && <p className="intro-subtitle">Mis Proyectos</p>}
              </>
            )}
            {showCode && (
              <p className="intro-code" aria-live="off">{codeText.slice(0, codeChars)}<span className="code-caret" aria-hidden="true" /></p>
            )}
            {showChecks && (
              <div className="intro-checks" aria-live="polite">
                {checks.slice(0, checkCount).map((check) => (
                  <span key={check} className="intro-check"><span className="intro-check-icon"><Check size={12} /></span>{check}</span>
                ))}
              </div>
            )}
          </>
        )}
        <div className="intro-progress" aria-label={`Cargando ${progress}% de ${totalSeconds} segundos`}>
          <div className="intro-track"><div className="intro-fill" style={{ width: `${progress}%` }} /></div>
          <span className="intro-pct">{progress}%</span>
        </div>
        <p className="mt-2 text-xs font-bold text-[#A5B4FC] [overflow-wrap:anywhere]" aria-live="off">
          Cargando... {progress}% / {totalSeconds}s · {remaining === 0 ? 'listo' : `quedan ${remaining}s`}
        </p>
      </div>
      <button type="button" onClick={onSkip} className="intro-skip">Saltar intro →</button>
    </div>
  );
}

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const finishIntro = () => setIntroVisible(false);
  const [openModule, setOpenModule] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedModel, setSelectedModel] = useState(stockData[0].name);
  const [selectedColorway, setSelectedColorway] = useState(stockData[0].variants[0].colorway);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('nexus');
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [typed, setTyped] = useState('');
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!introVisible) return;
    const root = document.documentElement;
    const prevRoot = root.style.overflow;
    const prevBody = document.body.style.overflow;
    root.style.overflow = 'clip';
    document.body.style.overflow = 'clip';
    return () => { root.style.overflow = prevRoot; document.body.style.overflow = prevBody; };
  }, [introVisible]);

  const model = stockData.find((m) => m.name === selectedModel) ?? stockData[0];
  const variant = model.variants.find((v) => v.colorway === selectedColorway) ?? model.variants[0];
  const totalStock = variant.stock.reduce((a, b) => a + b, 0);
  const outCount = variant.stock.filter((n) => n === 0).length;
  const lowCount = variant.stock.filter((n) => n > 0 && n <= 2).length;
  const activeProject = projectTabs.find((p) => p.id === activeTab) ?? projectTabs[0];
  const detailQty = selectedSize === null ? null : variant.stock[sizes.indexOf(selectedSize)];
  const detailState = detailQty === null ? '' : detailQty === 0 ? 'Sin stock' : detailQty <= 2 ? 'Bajo stock (1–2)' : 'Disponible';

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);
      setScrolled(h.scrollTop > 24);
      setShowTop(h.scrollTop > 650);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (introVisible) { setTyped(''); return; }
    if (reduced) { setTyped(typewriterPhrases[0]); return; }
    let phrase = 0, char = 0, deleting = false, timer = 0;
    const step = () => {
      const current = typewriterPhrases[phrase];
      if (!deleting) {
        char += 1; setTyped(current.slice(0, char));
        if (char >= current.length) { deleting = true; timer = window.setTimeout(step, 1900); return; }
        timer = window.setTimeout(step, 52);
      } else {
        char -= 1; setTyped(current.slice(0, char));
        if (char <= 0) { deleting = false; phrase = (phrase + 1) % typewriterPhrases.length; timer = window.setTimeout(step, 320); return; }
        timer = window.setTimeout(step, 22);
      }
    };
    timer = window.setTimeout(step, 350);
    return () => window.clearTimeout(timer);
  }, [reduced, introVisible]);

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return stockData.flatMap((m) => m.variants.filter((v) => `${m.name} ${v.colorway}`.toLowerCase().includes(q)).map((v) => ({ model: m.name, colorway: v.colorway })));
  }, [search]);

  function pickVariant(modelName: string, colorway: string) {
    setSelectedModel(modelName); setSelectedColorway(colorway); setSelectedSize(null); setSearch('');
    document.getElementById('matriz-ejemplo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div data-safe-area-inset-root style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }} className={`min-h-screen overflow-clip bg-[var(--bg)] text-[var(--text)] ${introVisible ? 'intro-active' : ''}`}>
      {introVisible && <IntroOverlay reduced={reduced} onDone={finishIntro} onSkip={finishIntro} />}
      <header data-safe-area-sticky-top style={{ top: 'var(--safe-area-inset-top)' }} className={`sticky inset-x-0 z-40 border-b backdrop-blur-md transition-all duration-300 ${scrolled ? 'border-[var(--border)] bg-[#0B0E14]/95 py-1 shadow-[0_10px_30px_rgba(0,0,0,.35)]' : 'border-transparent bg-[#0B0E14]/80'}`}>
        {/* Reading progress */}
        <div className="h-[3px] bg-white/5" aria-hidden="true">
          <div className="h-full bg-gradient-to-r from-[#6B82F3] via-[#8B5CF6] to-[#3B82F6] transition-[width] duration-150" style={{ width: `${progress}%` }} />
        </div>
        <div className={`mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-3 px-4 sm:px-6 transition-all duration-300 ${scrolled ? 'py-2' : 'py-3'}`}>
          <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
            <span className="gradient-btn grid h-9 w-9 shrink-0 place-items-center rounded-lg text-sm font-extrabold">JH</span>
            <span className="leading-none"><span className="block text-[15px] font-extrabold">Mis Proyectos</span><span className="mt-1 block text-[11px] text-[var(--muted)]">Jhoel Fernando Albornoz</span></span>
          </a>
          <nav className="ml-auto flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-semibold text-[var(--muted)]" aria-label="Navegación principal">
            <a className="hover:text-white" href="#inicio">Inicio</a>
            <a className="hover:text-white" href="#explorar">Explorar</a>
            <a className="hover:text-white" href="#nexus">NEXUS</a>
            <a className="hover:text-white" href="#lauf">Lauf Store</a>
            <a className="hover:text-white" href="#stock">Stock Zapatillas</a>
            <a className="hover:text-white" href="#coleccion">Mi Colección</a>
            <a className="hover:text-white" href="#sentir">Así se siente</a>
            <a className="hover:text-white" href="#faq">Preguntas</a>
            <a className="hover:text-white" href="#contacto">Contacto</a>
          </nav>
        </div>
      </header>
      <main id="inicio" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        {/* HERO */}
        <section className="relative grid gap-10 overflow-hidden py-12 sm:py-16 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div className="orb orb-a left-[-80px] top-[-60px] h-72 w-72 bg-[#6B82F3]/35" aria-hidden="true" />
          <div className="orb orb-b right-[-60px] bottom-[-40px] h-80 w-80 bg-[#3B82F6]/30" aria-hidden="true" />
          <div className="orb left-[38%] top-[55%] h-56 w-56 bg-[#8B5CF6]/20" style={{ animation: 'floatSlow 13s ease-in-out infinite' }} aria-hidden="true" />
          {particles.map((p, i) => <span key={i} className="particle" style={{ left: p.left, top: p.top, width: p.size, height: p.size, animationDelay: p.delay }} aria-hidden="true" />)}
          <div className="relative">
            <p className="hero-anim mono text-[12px] font-bold uppercase tracking-[0.18em] text-[#A5B4FC]" style={{ animationDelay: '0.05s' }}>Tecnicatura Superior en Desarrollo de Software</p>
            <h1 className="hero-anim mt-4 text-[clamp(2.8rem,9vw,5.2rem)] font-extrabold leading-[0.96] tracking-tight" style={{ animationDelay: '0.15s' }}>Mis <span className="gradient-text">Proyectos</span></h1>
            <p className="hero-anim mt-6 max-w-xl text-lg leading-8 text-[var(--muted)] [overflow-wrap:anywhere]" style={{ animationDelay: '0.3s' }}>4 proyectos que construí para resolver problemas reales: gestión de negocios, ventas, stock y tu colección de zapatillas.</p>
            <p className="hero-anim mt-4 flex min-h-[2rem] items-center text-[15px] font-bold text-[#C7D2FE] [overflow-wrap:anywhere]" style={{ animationDelay: '0.4s' }} aria-live="polite">
              <span className="mr-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[#A5B4FC]" aria-hidden="true" />{typed}<span className="type-caret" aria-hidden="true" />
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['NEXUS', 'Lauf Store', 'Stock Zapatillas', 'Mi Colección'].map((x, i) => <span key={x} className="hero-anim chip rounded-full px-3 py-1.5 text-xs font-bold" style={{ animationDelay: `${0.45 + i * 0.12}s` }}>{x}</span>)}
            </div>
            <div className="hero-anim mt-8 flex flex-wrap gap-3" style={{ animationDelay: '0.85s' }}>
              <a href="#nexus" className="btn-anim pulse-btn gradient-btn rounded-xl px-4 py-3 text-sm font-bold">Ver NEXUS</a>
              <a href="#lauf" className="btn-anim card rounded-xl px-4 py-3 text-sm font-bold">Ver Lauf Store</a>
              <a href="#stock" className="btn-anim card rounded-xl px-4 py-3 text-sm font-bold">Ver Stock Zapatillas</a>
              <a href="#coleccion" className="btn-anim card rounded-xl px-4 py-3 text-sm font-bold">Ver Mi Colección</a>
            </div>
            <div className="hero-anim mt-8 flex gap-3 rounded-2xl border border-[#6B82F3]/30 bg-[#6B82F3]/[0.07] p-4 text-sm leading-6 text-[#C7D2FE]" style={{ animationDelay: '1s' }}>
              <Eye className="mt-0.5 shrink-0" size={19} />
              <p className="[overflow-wrap:anywhere]"><strong className="text-white">Página informativa —</strong> acá se explica qué hace cada sistema, no se opera desde acá.</p>
            </div>
          </div>
          <Reveal delay={150} className="relative">
            <Spotlight className="card lift overflow-hidden rounded-[26px]">
              <div className="relative border-b border-[var(--border)] p-5">
                <p className="mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--faint)]">En esta página</p>
                <p className="mt-2 text-xl font-extrabold leading-7">No es una demo. Es la documentación viva de lo que ya construí.</p>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {[
                  ['01', 'NEXUS', 'Plataforma multi-rubro y multi-tenant para negocios, clientes y cobranza.'],
                  ['02', 'Lauf Store', 'Gestión de compra y venta para indumentaria y calzado deportivo.'],
                  ['03', 'Stock Zapatillas', 'Inventario por variante exacta: modelo + colorway + talle.'],
                  ['04', 'Mi Colección', 'Organizador personal de zapatillas: qué tenés, qué te falta y qué querés conseguir.'],
                ].map(([n, t, d]) => (
                  <div key={t} className="flex gap-4 p-5">
                    <span className="mono text-sm font-bold text-[#A5B4FC]">{n}</span>
                    <div><p className="font-bold">{t}</p><p className="mt-1 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">{d}</p></div>
                  </div>
                ))}
              </div>
              <div className="bg-[#0F1420] p-5 text-sm leading-6 text-[var(--muted)]">Cada proyecto explica <strong className="text-white">qué problema resuelve</strong>, qué hace, cómo se usa y cómo está armado por dentro.</div>
            </Spotlight>
          </Reveal>
        </section>

        {/* MARQUEE */}
        <div className="overflow-hidden border-y border-[var(--border)] py-3" aria-label="Palabras clave de los proyectos">
          <div className="marquee-track gap-0">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                {marqueeWords.map((w) => <span key={`${copy}-${w}`} className="flex items-center whitespace-nowrap px-4 text-sm font-bold text-[var(--muted)]">{w}<span className="ml-8 text-[#6B82F3]">•</span></span>)}
              </div>
            ))}
          </div>
        </div>

        {/* STATS / CONTADORES */}
        <section className="py-14" aria-label="Números de los proyectos">
          <Reveal><div className="grid grid-cols-2 gap-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-4 py-8 sm:px-8 lg:grid-cols-4">
            <Counter end={4} label="Proyectos" sub="NEXUS, Lauf Store, Stock Zapatillas y Mi Colección." />
            <Counter end={3} label="Mundos NEXUS" sub="Súper Admin, Negocio y Cliente final." />
            <Counter end={8} label="Módulos Lauf Store" sub="De usuarios y roles a reportes." />
            <Counter end={100} suffix="%" label="Stock por variante" sub="Modelo + colorway + talle exactos." />
          </div></Reveal>
        </section>

        {/* CÓMO LEER */}
        <section className="pb-20">
          <Reveal><SectionHead kicker="Cómo leer esta página" title="Tres preguntas para entender cada sistema" text="La estructura se repite en cada proyecto para que puedas comparar sin perderte: primero el contexto, después lo que hace y por último cómo está construido." /></Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { icon: <BookOpenText />, t: 'Qué es', d: 'De qué consiste el sistema, para quién está pensado y en qué contexto nació. Sin vueltas y sin jerga innecesaria.' },
              { icon: <Sparkles />, t: 'Qué hace', d: 'Las funciones principales, los módulos y el recorrido real de una persona que lo usa: qué toca, qué decide y qué pasa después.' },
              { icon: <Layers />, t: 'Cómo está armado', d: 'El stack, la arquitectura y el modelo de datos. Lo suficiente para entender las decisiones técnicas detrás de cada pantalla.' },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 110}><Spotlight className="card lift h-full rounded-3xl p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#6B82F3]/15 text-[#A5B4FC]">{c.icon}</span>
                <h3 className="mt-4 text-lg font-extrabold">{c.t}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">{c.d}</p>
              </Spotlight></Reveal>
            ))}
          </div>
        </section>

        {/* EXPLORAR / TABS */}
        <section id="explorar" className="scroll-mt-24 border-t border-[var(--border)] py-16">
          <Reveal><SectionHead kicker="Explorador" title="Elegí un proyecto y compará en segundos" text="Las pestañas cambian el resumen sin recargar la página. Después, más abajo está el detalle completo de cada sistema." /></Reveal>
          <Reveal delay={120}>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Proyectos">
              {projectTabs.map((p) => (
                <button key={p.id} role="tab" aria-selected={activeTab === p.id} onClick={() => setActiveTab(p.id)} className={`rounded-full px-4 py-2.5 text-sm font-bold transition-all duration-300 ${activeTab === p.id ? 'gradient-btn text-white shadow-lg' : 'card text-[var(--muted)] hover:text-white'}`}>{p.label}</button>
              ))}
            </div>
            <div key={activeTab} className="tab-panel mt-4 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
              <article className="card rounded-3xl p-6 sm:p-7">
                <p className="mono text-xs font-bold uppercase tracking-[0.16em] text-[#A5B4FC]">{activeProject.tag}</p>
                <h3 className="mt-3 text-2xl font-extrabold leading-8">{activeProject.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">{activeProject.text}</p>
                <a href={`#${activeTab === 'stock' ? 'stock' : activeTab}`} className="btn-anim mt-5 inline-block rounded-xl border border-[var(--border)] bg-[#0F1420] px-4 py-2.5 text-sm font-bold">Ir al detalle completo →</a>
              </article>
              <article className="card rounded-3xl p-6">
                <p className="font-extrabold">Lo esencial</p>
                <ul className="mt-4 space-y-3">{activeProject.points.map((pt) => <li key={pt} className="flex gap-3 text-sm leading-6 text-[var(--muted)]"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#6B82F3]/20 text-[#A5B4FC]"><Check size={12} /></span><span className="[overflow-wrap:anywhere]">{pt}</span></li>)}</ul>
              </article>
            </div>
          </Reveal>
        </section>

        <CodeLive />

        {/* NEXUS */}
        <section id="nexus" className="scroll-mt-24 border-t border-[var(--border)] py-16">
          <Reveal><div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead kicker="Proyecto 01 · Destacado" title="NEXUS" text="PWA multi-rubro, multi-tenant, tipo SaaS. Cada negocio tiene su propio sistema. El creador cobra una suscripción mensual por negocio. No es APK: se instala como PWA en Android y iPhone. Funciona offline con IndexedDB y sincronización." />
            <span className="gradient-btn rounded-full px-3 py-1.5 text-xs font-extrabold">EL MÁS GRANDE</span>
          </div></Reveal>

          <div className="mt-9 grid gap-4 lg:grid-cols-3">
            {[
              { icon: <ShieldCheck />, color: 'bg-[#6B82F3]/15 text-[#A5B4FC]', mundo: 'MUNDO 1', title: 'Súper Admin (Hache)', body: 'Ve negocios, planes, pagos, vencimientos, cobranza, usuarios, auditoría, caja propia y configuración general.', note: true },
              { icon: <Building2 />, color: 'bg-[#3B82F6]/20 text-[#93C5FD]', mundo: 'MUNDO 2', title: 'Negocio', body: 'Gestiona su propio negocio: Dashboard, Agenda, Clientes CRM, Servicios, Caja propia, Empleados y Configuración. Turnos por duración, membresías, clases con cupo, alquiler por bloque con seña, orden de trabajo, historia / ficha, stock y QR de acceso.', note: false },
              { icon: <UserRound />, color: 'bg-[#34D399]/15 text-emerald-300', mundo: 'MUNDO 3', title: 'Cliente final', body: 'Reserva sin clave: elige servicio, fecha y hora, paga seña y recibe un código tipo NEX-XXXX más aviso por WhatsApp. Puede buscar su reserva por código.', note: false },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 110}><Spotlight className={`card lift h-full rounded-3xl p-6 ${i === 1 ? 'lg:-translate-y-2 lg:border-[#6B82F3]/50' : ''}`}>
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${c.color}`}>{c.icon}</span>
                <p className="mono mt-4 text-xs font-bold text-[#A5B4FC]">{c.mundo}</p>
                <h3 className="mt-2 text-xl font-extrabold">{c.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">{c.body}</p>
                {c.note && <div className="mt-4 rounded-xl border border-[#FB7185]/25 bg-[#FB7185]/[0.06] p-3 text-sm leading-6"><strong>NO ve</strong> turnos, clientes, caja interna ni notas de cada negocio. <strong>Privacidad no negociable.</strong></div>}
              </Spotlight></Reveal>
            ))}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
            <Reveal><article className="card h-full rounded-3xl p-6 sm:p-7">
              <h3 className="text-lg font-extrabold">Funciones clave</h3>
              <ul className="mt-5 space-y-3.5">
                {nexusFeatures.map((f) => <li key={f} className="flex gap-3 text-sm leading-6 text-[var(--muted)]"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#6B82F3]/20 text-[#A5B4FC]"><Check size={12} /></span><span className="[overflow-wrap:anywhere]">{f}</span></li>)}
              </ul>
            </article></Reveal>
            <Reveal delay={120}><Timeline title="Flujo del cliente" steps={[
              { t: 'Servicio', d: 'Elige qué quiere reservar.' },
              { t: 'Fecha / Hora', d: 'Elige un horario realmente disponible.' },
              { t: 'Datos', d: 'Deja sus datos y la seña.' },
              { t: 'Confirmar', d: 'Recibe el código NEX-XXXX y el aviso por WhatsApp.' },
            ]} /></Reveal>
          </div>
          <Reveal><p className="mt-4 rounded-xl bg-[#0F1420] p-3 text-sm text-[var(--muted)]">Cancelar vuelve a <strong className="text-white">Todos</strong>: no deja al cliente atrapado en un paso.</p></Reveal>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Reveal><article className="card lift h-full rounded-3xl p-6">
              <h3 className="flex items-center gap-2 font-extrabold"><Database size={19} className="text-[#A5B4FC]" /> Base de datos</h3>
              <div className="mt-4 flex flex-wrap gap-2">{['businesses', 'nexus_users', 'clients', 'services', 'appointments', 'memberships', 'cash_movements', 'plan_payments', 'hache_money', 'audit_log'].map((t) => <code key={t} className="mono rounded-lg bg-[#0F1420] px-2.5 py-1.5 text-xs text-[#C7D2FE] [overflow-wrap:anywhere]">{t}</code>)}</div>
              <p className="mt-4 flex gap-2 text-sm leading-6 text-[var(--muted)]"><Lock size={17} className="mt-0.5 shrink-0" /> Regla RLS por <code className="mono text-white">business_id</code>: cada negocio solo accede a sus propios datos.</p>
            </article></Reveal>
            <Reveal delay={110}><article className="card lift h-full rounded-3xl p-6">
              <h3 className="font-extrabold">Stack</h3>
              <div className="mt-4 flex flex-wrap gap-2">{['Next.js 14', 'Tailwind', 'PWA', 'Supabase', 'Vercel', 'MercadoPago', 'WhatsApp API'].map((s) => <span key={s} className="rounded-full border border-[var(--border)] bg-[#0F1420] px-3 py-1.5 text-xs font-bold">{s}</span>)}</div>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)]">La PWA se instala sin pasar por tiendas de apps y el modo offline permite seguir trabajando aunque se corte la conexión.</p>
            </article></Reveal>
          </div>
        </section>

        {/* LAUF */}
        <section id="lauf" className="scroll-mt-24 border-t border-[var(--border)] py-16">
          <Reveal><SectionHead kicker="Proyecto 02 · Trabajo académico" title="Lauf Store" text="Sistema de gestión de compra y venta para un negocio ficticio de indumentaria y calzado deportivo, tienda unipersonal. Trabajo académico del Instituto 9 de Julio, 2026. App de escritorio en Windows Forms." /></Reveal>
          <div className="mt-8 grid gap-4 lg:grid-cols-[.85fr_1.15fr]">
            <Reveal><article className="card h-full rounded-3xl p-6 sm:p-7">
              <p className="mono text-xs font-bold uppercase tracking-[0.16em] text-[#A5B4FC]">Problema que resuelve</p>
              <h3 className="mt-3 text-2xl font-extrabold leading-8">Dejar de llevar todo a mano, en planillas, con errores y sin control.</h3>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">Cuando ventas, compras y stock viven en papeles sueltos, es fácil vender lo que no hay, olvidar una compra o no saber cuánto se ganó. Lauf Store ordena ese día a día en un solo lugar.</p>
              <div className="mt-5 space-y-3">
                <div className="rounded-xl bg-[#0F1420] p-4"><p className="font-bold">Antes</p><p className="mt-1 text-sm leading-6 text-[var(--muted)]">Planillas dispersas, stock dudoso y cuentas que no cierran.</p></div>
                <div className="rounded-xl border border-[#6B82F3]/30 bg-[#6B82F3]/[0.07] p-4"><p className="font-bold">Con Lauf Store</p><p className="mt-1 text-sm leading-6 text-[var(--muted)]">Cada movimiento queda registrado, el stock se actualiza solo y los reportes muestran el panorama.</p></div>
              </div>
            </article></Reveal>
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1"><h3 className="font-extrabold">Módulos</h3><span className="text-xs text-[var(--muted)]">Tocá un módulo para leer qué hace</span></div>
              {laufModules.map((m, i) => <Reveal key={m.title} delay={i * 55}><Accordion item={m} open={openModule === i} onToggle={() => setOpenModule(openModule === i ? -1 : i)} /></Reveal>)}
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <Reveal><Timeline title="Flujo de una venta" steps={[
              { t: 'Elegir el cliente', d: 'Se elige el cliente de la venta.' },
              { t: 'Agregar productos', d: 'Se agregan los productos que quiere comprar.' },
              { t: 'Validar stock', d: 'Antes de agregar, se valida que haya stock suficiente.' },
              { t: 'Calcular', d: 'Se calculan subtotal y total.' },
              { t: 'Registrar el pago', d: 'Se registra el pago en efectivo.' },
              { t: 'Confirmar', d: 'Al confirmar, descuenta stock y guarda cabecera + detalle.' },
            ]} /></Reveal>
            <Reveal delay={120}><Timeline title="Flujo de una compra" steps={[
              { t: 'Elegir el proveedor', d: 'Se elige el proveedor de la compra.' },
              { t: 'Agregar productos', d: 'Se agregan productos con cantidad y precio de compra.' },
              { t: 'Revisar el total', d: 'El total se calcula de forma automática.' },
              { t: 'Confirmar', d: 'Al confirmar, suma stock y guarda cabecera + detalle.' },
              { t: 'Historial', d: 'Queda el historial de abastecimiento para consultar después.' },
            ]} /></Reveal>
          </div>
          <Reveal><article className="card mt-4 rounded-3xl p-6">
            <h3 className="font-extrabold">Stack y arquitectura</h3>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]"><strong className="text-white">C# + Windows Forms</strong>, con base de datos relacional SQL. Arquitectura en capas: <strong className="text-white">Presentación</strong>, <strong className="text-white">Lógica de Negocio</strong> y <strong className="text-white">Acceso a Datos</strong>. Cada capa tiene su responsabilidad y el sistema queda más ordenado para mantener y corregir.</p>
          </article></Reveal>
        </section>

        {/* STOCK */}
        <section id="stock" className="scroll-mt-24 border-t border-[var(--border)] py-16">
          <Reveal><SectionHead kicker="Proyecto 03 · Control de inventario" title="Sistema de Stock de Zapatillas" text="Control de inventario enfocado 100% en zapatillas. El stock NO es un número general por modelo: es por variante exacta. La unidad que importa es modelo + colorway + talle." /></Reveal>
          <Reveal><div className="mt-8 rounded-3xl border border-[#FB7185]/25 bg-[#FB7185]/[0.05] p-5 text-sm leading-6 sm:p-6">
            <p className="font-extrabold text-white">Por qué importa</p>
            <p className="mt-1 text-[var(--muted)] [overflow-wrap:anywhere]">Vender “una zapatilla” sin talle ni colorway genera errores. Vender la variante exacta evita vender lo que no hay.</p>
          </div></Reveal>

          <div id="matriz-ejemplo" className="mt-4 grid gap-4 lg:grid-cols-[.9fr_1.1fr]">
            <Reveal><article className="card h-full rounded-3xl p-5 sm:p-6">
              <p className="mono text-xs font-bold uppercase tracking-[0.16em] text-[#A5B4FC]">Ejemplo de lectura</p>
              <h3 className="mt-3 text-xl font-extrabold">La matriz de variantes</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">Los datos mostrados son de ejemplo para entender la lógica. No es stock real ni se puede operar desde acá.</p>
              <label className="mt-6 block text-xs font-bold text-[var(--muted)]" htmlFor="buscador">Buscador de ejemplo</label>
              <div className="relative mt-2">
                <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--faint)]" />
                <input id="buscador" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por modelo o colorway…" className="w-full rounded-xl border border-[var(--border)] bg-[#0F1420] py-3 pl-10 pr-3 text-sm text-white placeholder:text-[var(--faint)]" />
              </div>
              {search.trim() && (
                <div className="mt-3 space-y-2" aria-live="polite">
                  {searchResults.length === 0 ? <p className="text-sm text-[var(--muted)]">Sin coincidencias en los datos de ejemplo.</p> : searchResults.map((r) => <button key={`${r.model}-${r.colorway}`} onClick={() => pickVariant(r.model, r.colorway)} className="block w-full rounded-xl border border-[var(--border)] bg-[#0F1420] px-3 py-2.5 text-left text-sm font-bold hover:border-[#6B82F3]"><span className="text-[#A5B4FC]">{r.model}</span> · {r.colorway}</button>)}
                </div>
              )}
              <p className="mt-6 text-xs font-bold text-[var(--muted)]">1 · Elegí un modelo</p>
              <div className="mt-2 flex flex-wrap gap-2">{stockData.map((m) => <button key={m.name} onClick={() => { setSelectedModel(m.name); setSelectedColorway(m.variants[0].colorway); setSelectedSize(null); }} className={`rounded-full px-3 py-2 text-xs font-bold ${selectedModel === m.name ? 'gradient-btn text-white' : 'card text-[var(--muted)]'}`}>{m.name}</button>)}</div>
              <p className="mt-5 text-xs font-bold text-[var(--muted)]">2 · Elegí un colorway</p>
              <div className="mt-2 flex flex-wrap gap-2">{model.variants.map((v) => <button key={v.colorway} onClick={() => { setSelectedColorway(v.colorway); setSelectedSize(null); }} className={`rounded-full px-3 py-2 text-xs font-bold ${selectedColorway === v.colorway ? 'gradient-btn text-white' : 'card text-[var(--muted)]'}`}>{v.colorway}</button>)}</div>
              <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-[#0F1420] p-3"><p className="text-xl font-extrabold">{totalStock}</p><p className="text-[11px] text-[var(--muted)]">Pares en total</p></div>
                <div className="rounded-xl bg-[#0F1420] p-3"><p className="text-xl font-extrabold text-[#FB7185]">{outCount}</p><p className="text-[11px] text-[var(--muted)]">Talles sin stock</p></div>
                <div className="rounded-xl bg-[#0F1420] p-3"><p className="text-xl font-extrabold text-[#FB923C]">{lowCount}</p><p className="text-[11px] text-[var(--muted)]">Talles en bajo stock</p></div>
              </div>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)]">Colorway que más se vende en este ejemplo: <strong className="text-white">{variant.sold}</strong>.</p>
            </article></Reveal>

            <Reveal delay={110}><article className="card h-full rounded-3xl p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-xl font-extrabold [overflow-wrap:anywhere]">{model.name} · {variant.colorway}</h3><p className="mt-1 text-sm text-[var(--muted)]">Cantidad por talle · 35 al 45</p></div><span className="rounded-full bg-[#6B82F3]/15 px-3 py-1 text-xs font-bold text-[#A5B4FC]">Solo lectura</span></div>
              <p className="mt-3 flex items-center gap-2 text-xs text-[var(--muted)]"><MousePointerClick size={14} className="text-[#A5B4FC]" /> Tocá un talle para ver su detalle de ejemplo abajo.</p>
              <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4" role="list" aria-label="Talles disponibles">
                {sizes.map((size, i) => {
                  const qty = variant.stock[i];
                  const state = qty === 0 ? 'Sin stock' : qty <= 2 ? 'Bajo stock' : 'Disponible';
                  const cls = qty === 0 ? 'border-[#FB7185]/30 bg-[#FB7185]/[0.06] text-[#FDA4AF]' : qty <= 2 ? 'border-[#FB923C]/30 bg-[#FB923C]/[0.08] text-orange-200' : 'border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-200';
                  return <button key={size} type="button" aria-pressed={selectedSize === size} onClick={() => setSelectedSize(selectedSize === size ? null : size)} className={`size-cell rounded-2xl border p-3 text-center ${cls} ${selectedSize === size ? 'active' : ''}`}><span className="block text-[11px] font-bold uppercase tracking-wide opacity-80">Talle {size}</span><span className="mt-1 block text-2xl font-extrabold">{qty}</span><span className="mt-1 block text-[11px] font-bold">{state}</span></button>;
                })}
              </div>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-[var(--muted)]"><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Disponible</span><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-orange-400" /> Bajo stock (1–2)</span><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-rose-400" /> Sin stock</span></div>
              {selectedSize !== null && detailQty !== null ? (
                <div key={`${model.name}-${variant.colorway}-${selectedSize}`} className="tab-panel mt-5 rounded-2xl border border-[#6B82F3]/40 bg-[#0F1420] p-4" aria-live="polite">
                  <p className="mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5B4FC]">Detalle de ejemplo · Solo lectura</p>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                    <div><p className="text-[11px] text-[var(--muted)]">Modelo</p><p className="mt-1 font-bold [overflow-wrap:anywhere]">{model.name}</p></div>
                    <div><p className="text-[11px] text-[var(--muted)]">Colorway</p><p className="mt-1 font-bold [overflow-wrap:anywhere]">{variant.colorway}</p></div>
                    <div><p className="text-[11px] text-[var(--muted)]">Talle</p><p className="mt-1 font-bold">{selectedSize}</p></div>
                    <div><p className="text-[11px] text-[var(--muted)]">Stock</p><p className="mt-1 font-bold">{detailQty} {detailQty === 1 ? 'par' : 'pares'}</p></div>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Estado: <strong className="text-white">{detailState}</strong>. {detailQty === 0 ? 'En el sistema real, una venta de este talle se frena: no se puede vender lo que no hay.' : 'En el sistema real, al vender se descuenta de forma automática y queda registrado en el historial de la variante.'}</p>
                  <button type="button" onClick={() => setSelectedSize(null)} className="mt-3 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-bold">Cerrar detalle</button>
                </div>
              ) : (
                <p className="mt-5 rounded-xl bg-[#0F1420] p-4 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">Si alguien quiere vender un talle con <strong className="text-white">0 pares</strong>, el sistema lo frena: no se puede vender lo que no hay. Al vender, el descuento es automático y queda registrado en el historial de la variante.</p>
              )}
            </article></Reveal>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <Reveal><article className="card h-full rounded-3xl p-6">
              <h3 className="font-extrabold">Funciones</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[var(--muted)]">{['Alta de modelo + colorway.', 'Carga de stock por talle.', 'Búsqueda por modelo, colorway y talle.', 'Alertas de bajo stock y sin stock.', 'Entrada de mercadería por compra a proveedor.', 'Salida por venta, con descuento automático.', 'Historial de movimientos por variante.', 'Validación: no se puede vender un talle sin stock.', 'Ajuste de inventario.', 'Reportes: qué colorway y qué talle se vende más, stock total por modelo vs. por variante.'].map((f) => <li key={f} className="flex gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#6B82F3]/20 text-[#A5B4FC]"><Check size={12} /></span><span className="[overflow-wrap:anywhere]">{f}</span></li>)}</ul>
            </article></Reveal>
            <Reveal delay={110}><article className="card h-full rounded-3xl p-6">
              <h3 className="flex items-center gap-2 font-extrabold"><Database size={19} className="text-[#A5B4FC]" /> Modelo de datos</h3>
              <div className="mt-5 space-y-2 text-left">
                <div className="rounded-xl border border-[var(--border)] bg-[#0F1420] p-3"><p className="mono text-sm font-bold text-[#A5B4FC]">Productos</p><p className="mt-1 text-xs leading-5 text-[var(--muted)]">El modelo: por ejemplo, Air Force 1.</p></div>
                <p className="text-center text-[#A5B4FC]">↓</p>
                <div className="rounded-xl border border-[#6B82F3]/50 bg-[#6B82F3]/[0.08] p-3"><p className="mono text-sm font-bold text-white">Variantes</p><p className="mt-1 text-xs leading-5 text-[var(--muted)]">producto_id + colorway + talle. UNIQUE para no duplicar la misma variante.</p></div>
                <p className="text-center text-[#A5B4FC]">↓</p>
                <div className="rounded-xl border border-[var(--border)] bg-[#0F1420] p-3"><p className="mono text-sm font-bold text-[#A5B4FC]">Stock_Movimientos</p><p className="mt-1 text-xs leading-5 text-[var(--muted)]">Entrada / salida / ajuste, cantidad, fecha y motivo.</p></div>
              </div>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]"><strong className="text-white">Producto → Variante → Movimiento.</strong> Las Ventas y el Detalle_Venta apuntan a la variante, no al producto genérico.</p>
            </article></Reveal>
          </div>
        </section>

        {/* MI COLECCIÓN */}
        <section id="coleccion" className="scroll-mt-24 border-t border-[var(--border)] py-16">
          <Reveal><div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead kicker="Proyecto 04 · Nuevo sistema" title="Mi Colección - Organizador de Zapatillas" text="Sistema para organizar tu colección de zapatillas, no para vender. Para saber qué pares tenés, cuáles te faltan, y tener todo ordenado en un solo lugar." />
            <span className="flex flex-wrap gap-2"><span className="gradient-btn rounded-full px-3 py-1.5 text-xs font-extrabold">NUEVO SISTEMA</span><span className="chip rounded-full px-3 py-1.5 text-xs font-extrabold">COLECCIÓN PERSONAL</span></span>
          </div></Reveal>

          <Reveal><div className="mt-8 rounded-3xl border border-[#6B82F3]/40 bg-[#6B82F3]/[0.07] p-5 sm:p-6">
            <p className="flex items-center gap-2 font-extrabold"><ExternalLink size={19} className="shrink-0 text-[#A5B4FC]" /> Sistema real, en vivo</p>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">Este link es el sistema real, separado de esta página informativa. Esta página solo lo presenta; el sistema vive en su propio link y se abre en una pestaña nueva.</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a href="https://micoleccionpage-nine.vercel.app/" target="_blank" rel="noopener" className="btn-anim pulse-btn gradient-btn inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold">Ver sistema en vivo <ExternalLink size={16} /></a>
              <a href="https://micoleccionpage-nine.vercel.app/" target="_blank" rel="noopener" className="text-sm font-bold text-[#A5B4FC] underline underline-offset-4 [overflow-wrap:anywhere]">https://micoleccionpage-nine.vercel.app/</a>
            </div>
            <p className="mt-3 text-xs leading-5 text-[var(--muted)]">Desplegado en Vercel - Link en vivo arriba. Sin credenciales, sin login desde esta página.</p>
          </div></Reveal>

          <div className="mt-4 grid gap-4 lg:grid-cols-[.9fr_1.1fr]">
            <Reveal><article className="card h-full rounded-3xl p-6 sm:p-7">
              <p className="mono text-xs font-bold uppercase tracking-[0.16em] text-[#A5B4FC]">Qué es</p>
              <h3 className="mt-3 text-2xl font-extrabold leading-8">Tu colección, sin depender de la memoria.</h3>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">Cuando los pares se acumulan, es fácil olvidar qué tenés, qué talle es cada uno o cuál querías conseguir. Mi Colección ordena eso en un solo lugar: cada par con su marca, modelo, colorway, talle y estado.</p>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">No es una tienda ni un sistema de ventas: es tu estante digital, para coleccionista.</p>
            </article></Reveal>
            <Reveal delay={110}><article className="card h-full rounded-3xl p-6 sm:p-7">
              <h3 className="text-lg font-extrabold">Funciones</h3>
              <ul className="mt-5 space-y-3.5">
                {[
                  'Agregar un par a tu colección con marca, modelo, colorway, talle y estado.',
                  'Ver tu colección en grilla tipo catálogo con fotos.',
                  'Buscar y filtrar por marca / modelo / colorway / talle / estado.',
                  'Marcar pares como favoritos, en uso, guardados o wishlist / los que querés conseguir.',
                  'Ver cuántos pares tenés en total y por marca.',
                  'Editar o eliminar un par.',
                  'Notas por par (dónde lo compraste, precio, fecha).',
                ].map((f) => <li key={f} className="flex gap-3 text-sm leading-6 text-[var(--muted)]"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#6B82F3]/20 text-[#A5B4FC]"><Check size={12} /></span><span className="[overflow-wrap:anywhere]">{f}</span></li>)}
              </ul>
              <p className="mt-5 text-xs leading-5 text-[var(--muted)]">Funciones descriptas tal como están pensadas para el sistema. Sin inventar datos de usuario real: acá no se muestra ninguna colección de una persona real.</p>
            </article></Reveal>
          </div>

          <div className="mt-4">
            <Reveal><h3 className="font-extrabold">Diferencia clave vs los otros sistemas</h3></Reveal>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {[
                { icon: <Boxes size={22} />, t: 'Stock Zapatillas', d: 'Para negocio, controla stock para vender. La unidad es variante exacta y la venta se frena si no hay stock.' },
                { icon: <ShoppingBag size={22} />, t: 'Lauf Store', d: 'Compra y venta general. Ordena proveedores, compras, ventas y reportes de un negocio de indumentaria y calzado.' },
                { icon: <Heart size={22} />, t: 'Mi Colección', d: 'Personal, para coleccionista, para organizar lo que ya tenés. No vende: ordena, marca favoritos y wishlist.' },
              ].map((c, i) => (
                <Reveal key={c.t} delay={i * 110}><Spotlight className="card lift h-full rounded-3xl p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#6B82F3]/15 text-[#A5B4FC]">{c.icon}</span>
                  <h3 className="mt-4 text-xl font-extrabold">{c.t}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">{c.d}</p>
                </Spotlight></Reveal>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
            <Reveal><Timeline title="Flujo de uso" steps={[
              { t: '1 · Agregar par', d: 'Sumás un par con marca, modelo, colorway, talle y estado.' },
              { t: '2 · Ordenar con filtros', d: 'Buscás y filtrás por marca, modelo, colorway, talle o estado.' },
              { t: '3 · Marcar wishlist', d: 'Marcás favoritos, en uso, guardados o los que querés conseguir.' },
              { t: '4 · Ver tu colección', d: 'Mirás tu colección en grilla tipo catálogo, con totales por marca.' },
            ]} /></Reveal>
            <Reveal delay={120}><article className="card h-full rounded-3xl p-6">
              <h3 className="font-extrabold">Stack / nota</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">Desplegado en Vercel - Link en vivo arriba.</p>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">Como esta página, el sistema está desplegado en Vercel. No se inventa stack de código si no se conoce.</p>
              <p className="mt-4 rounded-xl bg-[#0F1420] p-4 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">Si querés, podés pedir que se agreguen más detalles reales de ese sistema después.</p>
              <a href="https://micoleccionpage-nine.vercel.app/" target="_blank" rel="noopener" className="btn-anim mt-4 inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[#0F1420] px-4 py-2.5 text-sm font-bold">Ver sistema en vivo <ExternalLink size={15} /></a>
            </article></Reveal>
          </div>
        </section>

        {/* ASÍ SE SIENTE */}
        <section id="sentir" className="scroll-mt-24 border-t border-[var(--border)] py-16">
          <Reveal><SectionHead kicker="Así se siente usarlo" title="Tres sensaciones que se repiten en cada sistema" text="Cada tarjeta muestra su beneficio completo, sin volteos ni contenido oculto." /></Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {feelCards.map((c, i) => (
              <Reveal key={c.front} delay={i * 110}>
                <article className="card lift h-full rounded-3xl p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#6B82F3]/15 text-[#A5B4FC]">{c.icon}</span>
                  <h3 className="mt-4 text-xl font-extrabold leading-7 [overflow-wrap:anywhere]">{c.front}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">{c.back}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* COMPARATIVA + APRENDÍ */}
        <section id="stack" className="scroll-mt-24 border-t border-[var(--border)] py-16">
          <Reveal><SectionHead kicker="Stack / Comparativa" title="Los cuatro proyectos, lado a lado" text="La misma base —orden, validaciones y datos bien modelados— aplicada a cuatro problemas distintos." /></Reveal>
          <Reveal delay={100}><div className="mt-8 overflow-x-auto rounded-3xl border border-[var(--border)]">
            <table className="w-full min-w-[880px] border-collapse bg-[var(--surface)] text-left text-sm">
              <thead><tr className="bg-[#0F1420] text-xs uppercase tracking-wider text-[var(--muted)]"><th className="p-4">Aspecto</th><th className="p-4">NEXUS</th><th className="p-4">Lauf Store</th><th className="p-4">Stock Zapatillas</th><th className="p-4">Mi Colección</th></tr></thead>
              <tbody className="divide-y divide-[var(--border)] leading-6">
                {[['Tipo', 'Plataforma SaaS multi-tenant', 'Gestión de negocio unipersonal', 'Control de inventario especializado', 'Organizador personal'], ['Plataforma', 'Web / PWA en Android y iPhone', 'App de escritorio Windows', 'Sistema de inventario', 'Web · Desplegado en Vercel'], ['Usuarios', 'Súper Admin, negocios y clientes finales', 'Administrador y Empleado', 'Quien gestiona el stock', 'Coleccionista'], ['Base de datos', 'Supabase · RLS por business_id', 'SQL Server relacional', 'Relacional · variantes únicas', 'Desplegado en Vercel — Link en vivo arriba'], ['Enfoque', 'Turnos, clientes, caja y cobranza', 'Compra, venta y reportes', 'Variante exacta: colorway + talle', 'Organizar lo que ya tenés: no vende']].map(([a, b, c, d, e]) => <tr key={a}><th className="p-4 font-bold">{a}</th><td className="p-4 text-[var(--muted)]">{b}</td><td className="p-4 text-[var(--muted)]">{c}</td><td className="p-4 text-[var(--muted)]">{d}</td><td className="p-4 text-[var(--muted)]">{e}</td></tr>)}
              </tbody>
            </table>
          </div></Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
            <Reveal><article className="card h-full rounded-3xl p-6 sm:p-7">
              <p className="mono text-xs font-bold uppercase tracking-[0.16em] text-[#A5B4FC]">Qué aprendí</p>
              <h3 className="mt-3 text-2xl font-extrabold">Qué sé hacer</h3>
              <div className="mt-5 flex flex-wrap gap-2">{['C#', 'Windows Forms', 'SQL y modelado relacional', 'PWA / Next.js', 'Multi-tenant', 'Roles y permisos', 'Validaciones de stock', 'Cobranza y planes'].map((s) => <span key={s} className="rounded-full border border-[var(--border)] bg-[#0F1420] px-3 py-1.5 text-xs font-bold">{s}</span>)}</div>
              <p className="mt-5 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">Aprendí a pensar primero el problema y la regla del negocio, y recién después la pantalla. Un buen sistema no es el que tiene más botones: es el que evita errores antes de que pasen.</p>
            </article></Reveal>
            <Reveal delay={110}><article id="contacto" className="scroll-mt-24 overflow-hidden rounded-3xl border border-[#6B82F3]/40 bg-gradient-to-br from-[#6B82F3]/20 via-[#151A26] to-[#0B0E14] p-6 sm:p-7">
              <p className="mono text-xs font-bold uppercase tracking-[0.16em] text-[#A5B4FC]">Contacto</p>
              <h3 className="mt-3 text-2xl font-extrabold leading-8">¿Querés conocer más de alguno de estos proyectos?</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">Esta página es el punto de partida: acá se entiende qué hace cada sistema, para quién es y cómo está armado.</p>
              <p className="mt-5 text-sm font-bold">Jhoel Fernando Albornoz</p>
              <p className="text-sm text-[var(--muted)]">Tucumán, Argentina — 2026</p>
            </article></Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 border-t border-[var(--border)] py-16">
          <Reveal><SectionHead kicker="Preguntas rápidas" title="Dudas frecuentes, en claro" text="Las respuestas cortas a lo que más se pregunta al ver estos proyectos por primera vez." /></Reveal>
          <div className="mt-8 grid gap-3 lg:grid-cols-2">
            {faqs.map((f, i) => <Reveal key={f.q} delay={i * 60}><FaqItem q={f.q} a={f.a} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} /></Reveal>)}
          </div>
        </section>

        {/* CTA */}
        <Reveal><section className="cta-animated overflow-hidden rounded-[28px] p-[1px]">
          <div className="rounded-[27px] bg-[#0B0E14]/80 px-6 py-10 text-center sm:px-10 sm:py-12">
            <p className="mono text-xs font-bold uppercase tracking-[0.18em] text-[#A5B4FC]">Mis Proyectos · 2026</p>
            <h2 className="mx-auto mt-3 max-w-2xl text-[clamp(1.8rem,5vw,2.8rem)] font-extrabold leading-[1.1] tracking-tight">Orden, validaciones y datos bien modelados. <span className="gradient-text">En los cuatro proyectos.</span></h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">Volvé a NEXUS, Lauf Store, Stock Zapatillas o Mi Colección y mirá cómo cada sistema evita errores antes de que pasen.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href="#nexus" className="btn-anim pulse-btn gradient-btn rounded-xl px-5 py-3 text-sm font-bold">Ver NEXUS</a>
              <a href="#lauf" className="btn-anim card rounded-xl px-5 py-3 text-sm font-bold">Ver Lauf Store</a>
              <a href="#stock" className="btn-anim card rounded-xl px-5 py-3 text-sm font-bold">Ver Stock</a>
              <a href="#coleccion" className="btn-anim card rounded-xl px-5 py-3 text-sm font-bold">Ver Mi Colección</a>
            </div>
          </div>
        </section></Reveal>
      </main>

      <footer className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-7 sm:px-6">
          <p className="text-sm text-[var(--muted)] [overflow-wrap:anywhere]">Jhoel Fernando Albornoz — Tucumán, Argentina — 2026</p>
          <button onClick={scrollTop} className="btn-anim card flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"><ArrowUp size={16} /> Volver arriba</button>
        </div>
      </footer>

      {showTop && (
        <button type="button" onClick={scrollTop} aria-label="Volver arriba" className="back-top-show btn-anim pulse-btn gradient-btn fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full shadow-xl">
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
