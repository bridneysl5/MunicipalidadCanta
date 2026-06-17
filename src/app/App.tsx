import { useState, useRef, useEffect } from "react";
import {
  Menu, X, ChevronRight, MapPin, Phone, Mail,
  Facebook, Youtube, Instagram, Search, Bell,
  FileText, Calendar, Users, TrendingUp, Plus,
  Edit3, Trash2, Eye, Upload, Grid, LogOut,
  BarChart2, ArrowRight, Clock, Star, Globe,
  Landmark, Utensils, Hotel, Map, Download,
  Home, Mountain, Newspaper, Image as ImageIcon,
  Bold, Italic, Link, List, AlignLeft, Paperclip,
  CheckCircle, AlertTriangle, Filter,
  Building2, TreePine, Droplets, Zap, Car, BookOpen,
  Play, Pause, Volume2, Maximize, ChevronDown, ChevronUp,
  Award, Target, BookMarked, MessageSquare, Send,
  GraduationCap, UserCheck, LayoutDashboard, Settings,
  FileVideo, FileAudio, Layers, PieChart as PieChartIcon,
  AlertCircle, ThumbsUp, Reply, Mic, Video, FileCheck,
  RotateCcw, Timer, HelpCircle, QrCode, BadgeCheck,
  Clipboard, UserPlus, BarChart, TrendingDown
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoImg from "@/imports/image.png";
import {
  AreaChart, Area, BarChart as ReBarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";

// ─── Types ────────────────────────────────────────────────────────────────────
type PublicView = "home" | "tourism" | "news" | "news-detail" | "events";
type CMSView = "cms-login" | "cms-dashboard" | "cms-editor" | "cms-media" | "cms-events";
type LMSView =
  | "lms-login"
  | "lms-catalog" | "lms-dashboard" | "lms-lesson" | "lms-quiz" | "lms-certificate"
  | "lms-teacher" | "lms-teacher-builder" | "lms-teacher-grades" | "lms-teacher-forum"
  | "lms-admin" | "lms-admin-courses" | "lms-admin-enrollment";
type View = PublicView | CMSView | LMSView;
type LMSRole = "student" | "teacher" | "admin";

// ─── Brand Colors ─────────────────────────────────────────────────────────────
const C = {
  red: "#C8102E",
  dark: "#1C1C1C",
  gold: "#D4A017",
  sky: "#5BA4CF",
  olive: "#6B7C2E",
  wine: "#6B2D3E",
  cream: "#F7F5F2",
  white: "#FFFFFF",
};

// ─── Image URLs ───────────────────────────────────────────────────────────────
const IMG = {
  hero: "https://images.unsplash.com/photo-1568729670692-0d2de9a3c027?w=1400&h=900&fit=crop&auto=format",
  heroVert: "https://images.unsplash.com/photo-1578362646678-a1b282e43ff8?w=1080&h=1350&fit=crop&auto=format",
  mountain1: "https://images.unsplash.com/photo-1603820629413-490cd9c98cd6?w=1080&h=1350&fit=crop&auto=format",
  mountain2: "https://images.unsplash.com/photo-1658755623132-583772afa1c3?w=800&h=600&fit=crop&auto=format",
  aerial: "https://images.unsplash.com/photo-1473455811944-fdd1b0f282f3?w=1080&h=1350&fit=crop&auto=format",
  culture: "https://images.unsplash.com/photo-1519074598089-6436475c7f8f?w=800&h=1000&fit=crop&auto=format",
  food1: "https://images.unsplash.com/photo-1761314036709-f6f68a3d7cf1?w=1080&h=1350&fit=crop&auto=format",
  food2: "https://images.unsplash.com/photo-1761314037182-8ea3363cf3a3?w=800&h=1000&fit=crop&auto=format",
};

// ─── Mock Data: Portal ────────────────────────────────────────────────────────
const NEWS = [
  { id: 1, title: "Municipalidad lanza programa de reforestación en cuencas del río Canta", date: "12 Jun 2025", category: "Medio Ambiente", summary: "Con una inversión de S/ 280,000 el proyecto busca recuperar 150 hectáreas de ecosistema andino en los próximos tres años.", img: IMG.mountain2, author: "Oficina de Prensa" },
  { id: 2, title: "Festival Gastronómico 'Sabores de Canta' convoca a más de 40 expositores", date: "8 Jun 2025", category: "Cultura", summary: "El evento celebra la diversidad culinaria de la provincia con platos tradicionales como el cuy al horno y la pachamanca.", img: IMG.food2, author: "Oficina de Turismo" },
  { id: 3, title: "Obras de mejoramiento vial en la carretera Canta-Obrajillo avanzan al 78%", date: "5 Jun 2025", category: "Infraestructura", summary: "El proyecto de asfaltado beneficiará a más de 12 comunidades rurales y reducirá el tiempo de traslado en un 40%.", img: IMG.aerial, author: "Gerencia de Obras" },
  { id: 4, title: "Nuevos módulos de atención ciudadana operan desde la próxima semana", date: "1 Jun 2025", category: "Servicios", summary: "Los módulos digitales permitirán tramitar licencias, constancias y pagos de tributos sin necesidad de formación presencial.", img: IMG.culture, author: "Gerencia Municipal" },
  { id: 5, title: "Canta integra la Red de Municipios Saludables del Ministerio de Salud", date: "28 May 2025", category: "Salud", summary: "La incorporación permitirá acceder a fondos de cooperación técnica para mejorar la infraestructura sanitaria de la provincia.", img: IMG.mountain2, author: "Oficina de Salud" },
  { id: 6, title: "Concurso de fotografía 'Paisajes de Canta' recibe más de 300 postulantes", date: "24 May 2025", category: "Cultura", summary: "La convocatoria nacional atrajo fotógrafos de todo el país.", img: IMG.heroVert, author: "Oficina de Cultura" },
];
const EVENTS = [
  { id: 1, title: "Aniversario de la Provincia de Canta", date: "4 Jul 2025", time: "09:00", place: "Plaza de Armas, Canta", type: "Cívico" },
  { id: 2, title: "Feria Agropecuaria Regional", date: "19 Jul 2025", time: "08:00", place: "Campo Ferial Municipal", type: "Económico" },
  { id: 3, title: "Festival del Agua - Yarqa Aspiy", date: "26 Jul 2025", time: "10:00", place: "Canal de Riego Pampas", type: "Cultural" },
  { id: 4, title: "Sesión Solemne del Concejo Municipal", date: "28 Jul 2025", time: "11:00", place: "Salón de Sesiones Municipal", type: "Institucional" },
  { id: 5, title: "Maratón Ecológica 'Corre por Canta'", date: "3 Ago 2025", time: "07:00", place: "Circuito Canta-Obrajillo", type: "Deportivo" },
  { id: 6, title: "Taller de Tejido Andino Tradicional", date: "9 Ago 2025", time: "15:00", place: "Casa de la Cultura Municipal", type: "Cultural" },
];
const HOTELS = [
  { name: "Hostal El Mirador de Canta", stars: 3, price: "S/ 120/noche", phone: "01-534-7821", address: "Jr. Lima 245, Canta" },
  { name: "Albergue Turístico Obrajillo", stars: 2, price: "S/ 80/noche", phone: "01-534-6200", address: "Av. Principal s/n, Obrajillo" },
  { name: "Hotel Valle Sagrado", stars: 3, price: "S/ 150/noche", phone: "01-534-9010", address: "Carretera Central km 98, Canta" },
];
const ROUTES = [
  { name: "Ruta Obrajillo - Lachaqui", duration: "4h", difficulty: "Moderada", distance: "18 km", highlight: "Cataratas y paisaje andino" },
  { name: "Circuito Huancahuasi", duration: "6h", difficulty: "Difícil", distance: "32 km", highlight: "Nevado Rajuntay y lagunas altoandinas" },
  { name: "Camino Inca - Raquia", duration: "3h", difficulty: "Fácil", distance: "10 km", highlight: "Andenerías prehispánicas y flora nativa" },
];
const CMS_ARTICLES = [
  { id: 1, title: "Municipalidad lanza programa de reforestación", category: "Medio Ambiente", date: "12 Jun 2025", status: "Publicado", views: 1843 },
  { id: 2, title: "Festival Gastronómico 'Sabores de Canta'", category: "Cultura", date: "8 Jun 2025", status: "Publicado", views: 2210 },
  { id: 3, title: "Obras viales avanzan al 78%", category: "Infraestructura", date: "5 Jun 2025", status: "Publicado", views: 987 },
  { id: 4, title: "Convocatoria: técnico en obras civiles", category: "RRHH", date: "3 Jun 2025", status: "Borrador", views: 0 },
  { id: 5, title: "Presupuesto participativo 2026", category: "Gobierno", date: "1 Jun 2025", status: "Revisión", views: 0 },
];

// ─── Mock Data: LMS ───────────────────────────────────────────────────────────
const COURSES = [
  { id: 1, title: "Gestión Pública Municipal para Funcionarios", category: "Funcionarios", instructor: "Lic. Rosa Mendoza", duration: "24h", modules: 8, enrolled: 145, progress: 65, rating: 4.8, img: IMG.mountain2, level: "Intermedio", color: C.red },
  { id: 2, title: "Guía Turístico Certificado de Canta", category: "Extensión", instructor: "Prof. Juan Quispe", duration: "40h", modules: 12, enrolled: 89, progress: 30, rating: 4.9, img: IMG.heroVert, level: "Básico", color: C.sky },
  { id: 3, title: "Tejido Andino Tradicional — Nivel I", category: "Artesanía", instructor: "Sra. Carmen Flores", duration: "16h", modules: 6, enrolled: 67, progress: 100, rating: 5.0, img: IMG.culture, level: "Básico", color: C.gold },
  { id: 4, title: "Emprendimiento Rural y Agroturismo", category: "Extensión", instructor: "Ing. Pedro Soto", duration: "32h", modules: 10, enrolled: 112, progress: 0, rating: 4.7, img: IMG.food1, level: "Básico", color: C.olive },
  { id: 5, title: "Contrataciones del Estado (OSCE)", category: "Funcionarios", instructor: "Dr. Luis Paredes", duration: "20h", modules: 7, enrolled: 98, progress: 20, rating: 4.6, img: IMG.aerial, level: "Avanzado", color: C.wine },
  { id: 6, title: "Gastronomía Andina y Cocina Cantense", category: "Artesanía", instructor: "Chef María Rojas", duration: "28h", modules: 9, enrolled: 134, progress: 0, rating: 4.9, img: IMG.food2, level: "Básico", color: C.gold },
];
const LESSON_MODULES = [
  { id: 1, title: "Introducción a la Gestión Municipal", lessons: ["Marco normativo del gobierno local", "Estructura orgánica municipal", "Funciones del alcalde y regidores"], done: [true, true, false] },
  { id: 2, title: "Presupuesto Participativo", lessons: ["Fases del PP", "Agentes participantes", "Taller: elaboración de proyectos"], done: [false, false, false] },
  { id: 3, title: "Transparencia y Acceso a la Información", lessons: ["Portal de transparencia estándar", "Ley N° 27806", "Casos prácticos"], done: [false, false, false] },
];
const QUIZ_QUESTIONS = [
  { id: 1, text: "¿Cuál es el instrumento normativo que regula la gestión presupuestaria de los gobiernos locales en el Perú?", options: ["Ley Orgánica de Municipalidades N° 27972", "Ley General del Sistema Nacional de Presupuesto N° 28411", "Decreto Legislativo N° 1440", "Ley de Bases de la Descentralización N° 27783"], correct: 1 },
  { id: 2, text: "¿Qué sistema informático utiliza el MEF para el seguimiento de la ejecución presupuestal?", options: ["SEACE", "SIGA", "SIAF", "RENIEC"], correct: 2 },
  { id: 3, text: "El Plan de Desarrollo Concertado (PDC) de una municipalidad tiene un horizonte de:", options: ["2 años", "4 años", "5 años", "10 años"], correct: 2 },
  { id: 4, text: "¿Cuál es el período ordinario de sesiones del Concejo Municipal?", options: ["Dos veces por semana", "Una vez por semana", "Dos veces al mes", "Una vez al mes"], correct: 1 },
  { id: 5, text: "El presupuesto participativo se rige principalmente por la:", options: ["Ley N° 28056 — Ley Marco del Presupuesto Participativo", "Ley N° 27972 — Ley Orgánica de Municipalidades", "Ley N° 27783 — Ley de Bases de la Descentralización", "Ley N° 29151 — Ley General del Sistema Nacional de Bienes Estatales"], correct: 0 },
];
const LMS_STUDENTS = [
  { id: 1, name: "Ana Lucía Ramírez", email: "a.ramirez@canta.gob.pe", progress: 82, grade: 16.5, lastActive: "Hoy, 10:20am", status: "Activo" },
  { id: 2, name: "Carlos Mamani Quispe", email: "c.mamani@gmail.com", progress: 45, grade: 13.0, lastActive: "Ayer, 3:45pm", status: "Activo" },
  { id: 3, name: "Lucía Torres Huanca", email: "l.torres@canta.gob.pe", progress: 100, grade: 18.0, lastActive: "12 Jun", status: "Completado" },
  { id: 4, name: "Miguel Ángel Quispe", email: "m.quispe@gmail.com", progress: 10, grade: null, lastActive: "5 Jun", status: "Inactivo" },
  { id: 5, name: "Rosa Delia Flores", email: "r.flores@canta.gob.pe", progress: 67, grade: 15.0, lastActive: "Hoy, 08:10am", status: "Activo" },
  { id: 6, name: "Fernando Soto Chávez", email: "f.soto@gmail.com", progress: 90, grade: 17.5, lastActive: "Ayer, 9:00pm", status: "Activo" },
];
const FORUM_THREADS = [
  { id: 1, author: "Carlos Mamani", avatar: "CM", date: "11 Jun 2025", text: "¿El SIAF es el mismo sistema que se usa para el SIGA? Tengo confusión con las siglas.", replies: 2, likes: 4, resolved: true },
  { id: 2, author: "Ana Ramírez", avatar: "AR", date: "10 Jun 2025", text: "No pude acceder al video de la lección 3. El enlace aparece como roto. ¿Alguien más tiene el mismo problema?", replies: 1, likes: 2, resolved: false },
  { id: 3, author: "Rosa Flores", avatar: "RF", date: "9 Jun 2025", text: "En la actividad del módulo 2 dice que debemos subir un archivo PDF, pero el sistema solo acepta .docx. ¿Cómo lo resuelvo?", replies: 3, likes: 6, resolved: true },
];
const MONTHLY_ENROLLMENT = [
  { month: "Ene", usuarios: 38 }, { month: "Feb", usuarios: 55 }, { month: "Mar", usuarios: 72 },
  { month: "Abr", usuarios: 91 }, { month: "May", usuarios: 124 }, { month: "Jun", usuarios: 158 },
];
const COMPLETION_BY_CAT = [
  { cat: "Func.", completados: 78, activos: 22 },
  { cat: "Extensión", completados: 65, activos: 35 },
  { cat: "Artesanía", completados: 88, activos: 12 },
];
const ROLE_DIST = [
  { name: "Funcionarios", value: 145, color: C.red },
  { name: "Ciudadanos", value: 213, color: C.sky },
  { name: "Docentes", value: 12, color: C.gold },
];

// ─── Shared ───────────────────────────────────────────────────────────────────
function AndeanStripe({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full h-1.5 ${className}`} style={{ background: `repeating-linear-gradient(90deg,${C.red} 0px,${C.red} 12px,${C.gold} 12px,${C.gold} 24px,${C.white} 24px,${C.white} 36px,${C.sky} 36px,${C.sky} 48px,${C.olive} 48px,${C.olive} 60px,${C.gold} 60px,${C.gold} 72px,${C.wine} 72px,${C.wine} 84px,${C.white} 84px,${C.white} 96px)` }} />
  );
}
function CategoryBadge({ label, color = C.sky }: { label: string; color?: string }) {
  return <span className="text-xs font-semibold uppercase tracking-widest px-2.5 py-1 rounded" style={{ background: color + "18", color }}>{label}</span>;
}
function ProgressBar({ value, color = C.red }: { value: number; color?: string }) {
  return (
    <div className="w-full bg-muted rounded-full h-2">
      <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${value}%`, background: value === 100 ? C.olive : color }} />
    </div>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────
function Header({ menuOpen, setMenuOpen, navigate, currentView }: { menuOpen: boolean; setMenuOpen: (v: boolean) => void; navigate: (v: View) => void; currentView: View }) {
  const navLinks: { label: string; view: PublicView }[] = [
    { label: "Inicio", view: "home" }, { label: "Turismo", view: "tourism" },
    { label: "Prensa", view: "news" }, { label: "Agenda", view: "events" },
  ];
  return (
    <>
      <div className="hidden md:block text-xs py-1.5 px-6 text-white" style={{ background: C.wine }}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span>Municipalidad Provincial de Canta — Lima, Perú</span>
          <div className="flex gap-5 items-center">
            <a href="#" className="hover:text-amber-300 transition-colors flex items-center gap-1"><Globe size={11} /> Transparencia</a>
            <a href="#" className="hover:text-amber-300 transition-colors flex items-center gap-1"><Download size={11} /> Descargas</a>
            <button onClick={() => navigate("cms-login")} className="hover:text-amber-300 transition-colors flex items-center gap-1"><Landmark size={11} /> Intranet</button>
            <button onClick={() => navigate("lms-login")} className="hover:text-amber-300 transition-colors flex items-center gap-1"><GraduationCap size={11} /> Aula Virtual</button>
          </div>
        </div>
      </div>
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <button onClick={() => navigate("home")} className="flex items-center gap-2 group">
              <ImageWithFallback src={logoImg} alt="Escudo Municipalidad Provincial de Canta" className="w-10 h-10 md:w-12 md:h-12 object-contain shrink-0 drop-shadow-sm" />
              <div className="text-left leading-tight">
                <p className="text-[10px] md:text-xs font-semibold uppercase tracking-widest" style={{ color: C.wine }}>Municipalidad Provincial de</p>
                <p className="text-lg md:text-2xl font-black tracking-tight" style={{ color: C.dark, fontFamily: "'Montserrat', sans-serif" }}>CANTA</p>
              </div>
            </button>
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((l) => (
                <button key={l.view} onClick={() => navigate(l.view)} className="px-3 py-2 rounded text-sm font-semibold transition-all hover:bg-red-50" style={{ color: currentView === l.view ? C.red : C.dark, borderBottom: currentView === l.view ? `2px solid ${C.red}` : "2px solid transparent" }}>
                  {l.label}
                </button>
              ))}
            </nav>
            <div className="hidden md:flex items-center gap-2">
              <button className="p-2 rounded hover:bg-muted transition-colors"><Search size={18} /></button>
              <button className="px-4 py-2 rounded text-sm font-bold text-white transition-opacity hover:opacity-90" style={{ background: C.red }}>Servicios en Línea</button>
            </div>
            <button className="md:hidden p-2 rounded hover:bg-muted transition-colors" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-border bg-white">
            <AndeanStripe />
            <nav className="flex flex-col py-2">
              {navLinks.map((l) => (
                <button key={l.view} onClick={() => navigate(l.view)} className="flex items-center justify-between px-5 py-3.5 text-sm font-semibold hover:bg-red-50 transition-colors text-left" style={{ color: currentView === l.view ? C.red : C.dark }}>
                  {l.label} <ChevronRight size={16} />
                </button>
              ))}
              <div className="px-5 py-2.5 border-t border-border">
                <button className="w-full py-2.5 rounded text-sm font-bold text-white" style={{ background: C.red }}>Servicios en Línea</button>
              </div>
              <button onClick={() => navigate("lms-login")} className="flex items-center gap-2 px-5 py-3 text-xs text-muted-foreground hover:text-foreground transition-colors">
                <GraduationCap size={13} /> Aula Virtual
              </button>
            </nav>
          </div>
        )}
      </header>
      <AndeanStripe />
    </>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer({ navigate }: { navigate: (v: View) => void }) {
  return (
    <footer style={{ background: C.dark, color: "#E0DDD8" }}>
      <AndeanStripe />
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <ImageWithFallback src={logoImg} alt="Escudo Municipalidad Provincial de Canta" className="w-12 h-12 object-contain shrink-0" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">Municipalidad Provincial de</p>
                <p className="text-xl font-black tracking-tight text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>CANTA</p>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">Sirviendo a los ciudadanos de la Provincia de Canta con transparencia, compromiso y vocación de servicio público.</p>
            <div className="flex gap-3">{[Facebook, Youtube, Instagram].map((Icon, i) => (<a key={i} href="#" className="w-8 h-8 rounded flex items-center justify-center text-gray-400 hover:text-white transition-colors" style={{ background: "rgba(255,255,255,0.07)" }}><Icon size={15} /></a>))}</div>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Servicios</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {["Licencias y permisos", "Pagos y tributos", "Mesa de partes virtual", "SEACE - Licitaciones", "Portal de empleo", "Rentas municipales"].map(s => (<li key={s}><a href="#" className="hover:text-white transition-colors">{s}</a></li>))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Transparencia</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {["Presupuesto municipal", "Plan de desarrollo concertado", "Resoluciones de alcaldía", "Actas del concejo", "INFOBRAS", "SIAF - Ejecución"].map(s => (<li key={s}><a href="#" className="hover:text-white transition-colors">{s}</a></li>))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Contacto</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0" style={{ color: C.gold }} />Jr. Ucayali 100, Plaza de Armas, Canta — Lima 15600</li>
              <li className="flex items-center gap-2"><Phone size={14} style={{ color: C.gold }} />(01) 534 - 7000</li>
              <li className="flex items-center gap-2"><Mail size={14} style={{ color: C.gold }} />municipalidad@municanta.gob.pe</li>
              <li className="flex items-center gap-2"><Clock size={14} style={{ color: C.gold }} />Lun–Vie: 8:00 am – 5:00 pm</li>
            </ul>
            <div className="mt-5">
              <button onClick={() => navigate("lms-login")} className="w-full py-2 rounded-lg text-xs font-bold text-white flex items-center justify-center gap-2 mt-3" style={{ background: `linear-gradient(135deg, ${C.sky}, ${C.wine})` }}>
                <GraduationCap size={13} /> Acceder al Aula Virtual
              </button>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <p>© 2025 Municipalidad Provincial de Canta. Todos los derechos reservados.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gray-300 transition-colors">Política de privacidad</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Aviso legal</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Accesibilidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Public Pages ─────────────────────────────────────────────────────────────
function HomePage({ navigate }: { navigate: (v: View) => void }) {
  const services = [
    { icon: FileText, label: "Trámites en Línea", desc: "Licencias y constancias" },
    { icon: Zap, label: "Pagos y Tributos", desc: "Autovalúo y predial" },
    { icon: Building2, label: "Licencias de Obra", desc: "Construcción y demolición" },
    { icon: Car, label: "Papeletas", desc: "Consulta y pago" },
    { icon: BookOpen, label: "Mesa de Partes", desc: "Registro virtual" },
    { icon: GraduationCap, label: "Aula Virtual", desc: "Cursos y capacitación", isLMS: true },
  ];
  return (
    <>
      <section className="relative overflow-hidden" style={{ minHeight: "90vh" }}>
        <div className="absolute inset-0">
          <img src={IMG.hero} alt="Paisaje de la Provincia de Canta" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(135deg,rgba(28,28,28,0.85) 0%,rgba(107,45,62,0.6) 50%,rgba(28,28,28,0.3) 100%)` }} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 flex items-center" style={{ minHeight: "90vh" }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full py-16">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded mb-5" style={{ background: C.gold + "22", color: C.gold, border: `1px solid ${C.gold}44` }}><Star size={11} /> Provincia Turística de Lima</div>
              <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4" style={{ fontFamily: "'Montserrat', sans-serif", textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}>Bienvenidos a<br /><span style={{ color: C.gold }}>CANTA</span></h1>
              <p className="text-base md:text-lg text-gray-200 leading-relaxed mb-8 max-w-lg">Tierra de montañas sagradas, cultura viva y paisajes que inspiran. La Municipalidad Provincial de Canta trabaja para el desarrollo y bienestar de todos sus ciudadanos.</p>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => navigate("tourism")} className="flex items-center gap-2 px-6 py-3 rounded font-bold text-white transition-all hover:opacity-90" style={{ background: C.red }}>Descubre Canta <ArrowRight size={16} /></button>
                <button onClick={() => navigate("lms-login")} className="flex items-center gap-2 px-6 py-3 rounded font-bold text-white transition-all hover:opacity-90" style={{ background: `linear-gradient(135deg, ${C.sky}, ${C.wine})` }}><GraduationCap size={16} /> Aula Virtual</button>
              </div>
              <div className="flex gap-6 mt-10 pt-8 border-t border-white/20">
                {[{ value: "12,500+", label: "Habitantes" }, { value: "2,834m", label: "Altitud" }, { value: "10", label: "Distritos" }].map(s => (
                  <div key={s.label}><p className="text-2xl font-black text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>{s.value}</p><p className="text-xs text-gray-400 uppercase tracking-wider">{s.label}</p></div>
                ))}
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative ml-auto" style={{ width: 280 }}>
                <div className="rounded-lg overflow-hidden shadow-2xl" style={{ aspectRatio: "4/5" }}>
                  <img src={IMG.heroVert} alt="Llama en los Andes de Canta" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-4 -left-6 bg-white rounded-lg shadow-xl p-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: C.red + "15" }}><Mountain size={18} style={{ color: C.red }} /></div>
                  <div><p className="text-xs font-bold text-foreground">Destino Natural</p><p className="text-xs text-muted-foreground">Andes de Lima</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 px-5 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div><p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: C.red }}>Servicios Municipales</p><h2 className="text-3xl md:text-4xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>¿Qué necesitas hoy?</h2></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {services.map((s) => (
              <button key={s.label} onClick={(s as any).isLMS ? () => navigate("lms-login") : undefined}
                className="group flex flex-col items-center text-center p-5 rounded-xl border hover:shadow-md transition-all duration-200 bg-white"
                style={{ borderColor: (s as any).isLMS ? C.sky + "60" : undefined }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-colors" style={{ background: (s as any).isLMS ? C.sky + "18" : C.cream }}>
                  <s.icon size={22} style={{ color: (s as any).isLMS ? C.sky : C.red }} />
                </div>
                <p className="text-sm font-bold text-foreground leading-tight mb-1">{s.label}</p>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LMS Promo Strip */}
      <section className="py-12 px-5 md:px-8" style={{ background: `linear-gradient(135deg, ${C.dark} 0%, ${C.wine} 50%, ${C.sky}44 100%)` }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.1)" }}>
              <GraduationCap size={30} className="text-white" />
            </div>
            <div>
              <p className="text-white font-black text-xl md:text-2xl mb-1" style={{ fontFamily: "'Montserrat', sans-serif" }}>Aula Virtual Municipal</p>
              <p className="text-gray-300 text-sm">Capacitación continua para funcionarios y talleres de extensión para la ciudadanía de Canta.</p>
              <div className="flex flex-wrap gap-4 mt-2">
                {[{ n: "6", l: "Cursos activos" }, { n: "370+", l: "Matriculados" }, { n: "100%", l: "Gratuito" }].map(s => (
                  <div key={s.l} className="flex items-center gap-1.5"><span className="font-black text-white" style={{ color: C.gold }}>{s.n}</span><span className="text-xs text-gray-400">{s.l}</span></div>
                ))}
              </div>
            </div>
          </div>
          <button onClick={() => navigate("lms-login")} className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white shrink-0 transition-all hover:opacity-90 hover:scale-105" style={{ background: `linear-gradient(135deg, ${C.sky}, ${C.wine})` }}>
            <GraduationCap size={18} /> Ingresar al Aula <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <section className="py-14 md:py-20 px-5 md:px-8" style={{ background: C.cream }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="relative flex gap-4">
            <div className="rounded-xl overflow-hidden shadow-xl flex-1" style={{ aspectRatio: "4/5" }}><img src={IMG.mountain1} alt="Montaña andina de Canta" className="w-full h-full object-cover" /></div>
            <div className="flex flex-col gap-4 w-1/2 pt-8">
              <div className="rounded-xl overflow-hidden shadow-lg" style={{ aspectRatio: "4/5" }}><img src={IMG.food1} alt="Gastronomía de Canta" className="w-full h-full object-cover" /></div>
              <div className="rounded-xl p-4 text-white" style={{ background: `linear-gradient(135deg, ${C.red}, ${C.wine})` }}>
                <p className="text-3xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>150+</p>
                <p className="text-xs font-semibold opacity-80">Atractivos turísticos</p>
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: C.gold }}>Turismo & Cultura</p>
            <h2 className="text-3xl md:text-4xl font-black mb-5 leading-tight" style={{ fontFamily: "'Montserrat', sans-serif" }}>Descubre la magia<br />de los Andes</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">Canta es una provincia de extraordinaria belleza natural y rica tradición cultural. Desde las imponentes cumbres nevadas hasta los valles floridos, cada rincón ofrece una experiencia única.</p>
            <ul className="space-y-3 mb-8">
              {[{ icon: Mountain, label: "Nevados y lagunas altoandinas", color: C.sky }, { icon: Utensils, label: "Gastronomía andina tradicional", color: C.gold }, { icon: TreePine, label: "Ecoturismo y rutas de trekking", color: C.olive }, { icon: Droplets, label: "Cataratas y manantiales sagrados", color: C.sky }].map(f => (
                <li key={f.label} className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: f.color + "18" }}><f.icon size={16} style={{ color: f.color }} /></div><span className="text-sm font-medium text-foreground">{f.label}</span></li>
              ))}
            </ul>
            <button onClick={() => navigate("tourism")} className="flex items-center gap-2 px-6 py-3 rounded font-bold text-white transition-all hover:opacity-90" style={{ background: C.red }}>Explorar destinos <ArrowRight size={16} /></button>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 px-5 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div><p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: C.red }}>Sala de Prensa</p><h2 className="text-3xl md:text-4xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>Últimas Noticias</h2></div>
            <button onClick={() => navigate("news")} className="text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all" style={{ color: C.red }}>Ver todas <ChevronRight size={16} /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {NEWS.slice(0, 3).map((article, i) => (
              <button key={article.id} onClick={() => navigate("news-detail")} className={`group rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 text-left bg-white`}>
                <div className="overflow-hidden" style={{ aspectRatio: i === 0 ? "4/5" : "16/9" }}><img src={article.img} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
                <div className="p-4 md:p-5">
                  <div className="flex items-center gap-2 mb-2"><CategoryBadge label={article.category} color={C.red} /><span className="text-xs text-muted-foreground">{article.date}</span></div>
                  <h3 className="font-bold text-foreground leading-snug hover:text-primary transition-colors line-clamp-2">{article.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      <div className="py-5 px-5 md:px-8" style={{ background: C.wine }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3"><AlertTriangle size={20} style={{ color: C.gold }} /><p className="text-sm text-white font-semibold"><span className="font-bold" style={{ color: C.gold }}>AVISO:</span> Atención al ciudadano los sábados de 8am a 1pm durante julio 2025.</p></div>
          <button className="text-xs font-bold uppercase tracking-wider px-4 py-2 rounded text-white border border-white/40 hover:bg-white/10 transition-colors shrink-0">Más información</button>
        </div>
      </div>
    </>
  );
}

function TourismPage({ navigate }: { navigate: (v: View) => void }) {
  const [activeTab, setActiveTab] = useState<"hoteles" | "gastronomia" | "rutas">("hoteles");
  return (
    <>
      <section className="relative" style={{ height: 420 }}>
        <img src={IMG.mountain1} alt="Paisaje montañoso de Canta" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(28,28,28,0.85))" }} />
        <div className="absolute inset-0 flex flex-col justify-end px-5 md:px-8 pb-12 max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: C.gold }}>Turismo y Cultura</p>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>Descubre la Provincia<br />de Canta</h1>
        </div>
      </section>
      <section className="py-14 md:py-20 px-5 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: C.gold }}>Historia e Identidad</p>
            <h2 className="text-3xl font-black mb-5" style={{ fontFamily: "'Montserrat', sans-serif" }}>Tierra milenaria en el corazón andino</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">La Provincia de Canta fue creada en el período colonial, con raíces que se remontan a las civilizaciones preincaicas. Su nombre proviene del quechua <em>"Kanta"</em>, que significa "El que canta".</p>
            <p className="text-muted-foreground leading-relaxed">Ubicada a 2,834 msnm, alberga paisajes que van desde los exuberantes valles del río Chillón hasta los glaciares del nevado Rajuntay (5,352 msnm).</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden shadow-md" style={{ aspectRatio: "3/4" }}><img src={IMG.aerial} alt="Vista aérea" className="w-full h-full object-cover" /></div>
            <div className="flex flex-col gap-4">
              <div className="rounded-xl p-5 text-white" style={{ background: `linear-gradient(135deg, ${C.sky}, ${C.sky}bb)` }}><p className="text-3xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>5,352m</p><p className="text-xs font-semibold opacity-80 mt-1">Nevado Rajuntay</p></div>
              <div className="rounded-xl overflow-hidden shadow-md flex-1"><img src={IMG.culture} alt="Cultura andina" className="w-full h-full object-cover" /></div>
            </div>
          </div>
        </div>
      </section>
      <AndeanStripe />
      <section className="py-14 md:py-20 px-5 md:px-8" style={{ background: C.cream }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10"><p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: C.red }}>Directorio Turístico</p><h2 className="text-3xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>Todo para tu visita</h2></div>
          <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
            {(["hoteles", "gastronomia", "rutas"] as const).map(tab => {
              const labels = { hoteles: "Hospedaje", gastronomia: "Gastronomía", rutas: "Rutas" };
              const icons = { hoteles: Hotel, gastronomia: Utensils, rutas: Map };
              const Icon = icons[tab];
              return (<button key={tab} onClick={() => setActiveTab(tab)} className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shrink-0" style={activeTab === tab ? { background: C.red, color: C.white } : { background: C.white, color: C.dark, border: `1px solid ${C.dark}18` }}><Icon size={15} />{labels[tab]}</button>);
            })}
          </div>
          {activeTab === "hoteles" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {HOTELS.map(h => (<div key={h.name} className="bg-white rounded-xl border border-border p-5 hover:shadow-md transition-all"><div className="flex items-start justify-between mb-3"><div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: C.sky + "18" }}><Hotel size={18} style={{ color: C.sky }} /></div><div className="flex gap-0.5">{Array.from({ length: h.stars }).map((_, i) => (<Star key={i} size={12} fill={C.gold} style={{ color: C.gold }} />))}</div></div><h3 className="font-bold text-foreground mb-1">{h.name}</h3><p className="text-xs text-muted-foreground mb-3 flex items-center gap-1"><MapPin size={11} />{h.address}</p><div className="flex items-center justify-between pt-3 border-t border-border"><span className="text-sm font-bold" style={{ color: C.red }}>{h.price}</span><span className="text-xs text-muted-foreground">{h.phone}</span></div></div>))}
            </div>
          )}
          {activeTab === "gastronomia" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl overflow-hidden shadow-md" style={{ aspectRatio: "4/3" }}><img src={IMG.food1} alt="Gastronomía de Canta" className="w-full h-full object-cover" /></div>
              <div className="space-y-3">{[{ name: "Cuy al horno", desc: "Plato bandera de la sierra limeña.", tag: "Tradicional" }, { name: "Pachamanca", desc: "Cocción ancestral en hoyo bajo tierra.", tag: "Ceremonial" }, { name: "Carnero al palo", desc: "Carne de ovino asada sobre brasas.", tag: "Parrilla" }, { name: "Mazamorra de calabaza", desc: "Postre con zapallo andino y miel.", tag: "Postre" }].map(d => (<div key={d.name} className="bg-white rounded-xl border border-border p-4 flex gap-4 items-start"><div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: C.gold + "18" }}><Utensils size={16} style={{ color: C.gold }} /></div><div><div className="flex items-center gap-2 mb-0.5"><p className="font-bold text-sm">{d.name}</p><CategoryBadge label={d.tag} color={C.gold} /></div><p className="text-xs text-muted-foreground">{d.desc}</p></div></div>))}</div>
            </div>
          )}
          {activeTab === "rutas" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {ROUTES.map(r => { const dc = r.difficulty === "Fácil" ? C.olive : r.difficulty === "Moderada" ? C.gold : C.red; return (<div key={r.name} className="bg-white rounded-xl border border-border p-5 hover:shadow-md transition-all"><div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ background: C.olive + "18" }}><Map size={18} style={{ color: C.olive }} /></div><h3 className="font-bold text-foreground mb-2">{r.name}</h3><p className="text-xs text-muted-foreground mb-4 flex items-center gap-1"><Star size={11} style={{ color: C.gold }} />{r.highlight}</p><div className="flex flex-wrap gap-2 pt-3 border-t border-border"><span className="text-xs font-semibold px-2 py-1 rounded" style={{ background: C.sky + "18", color: C.sky }}>{r.duration}</span><span className="text-xs font-semibold px-2 py-1 rounded" style={{ background: dc + "18", color: dc }}>{r.difficulty}</span><span className="text-xs font-semibold px-2 py-1 rounded" style={{ background: C.dark + "0D", color: C.dark }}>{r.distance}</span></div></div>); })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function NewsPage({ navigate }: { navigate: (v: View) => void }) {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const categories = ["Todos", "Cultura", "Infraestructura", "Medio Ambiente", "Servicios", "Salud"];
  const filtered = activeCategory === "Todos" ? NEWS : NEWS.filter(n => n.category === activeCategory);
  return (
    <section className="py-12 md:py-16 px-5 md:px-8 min-h-screen" style={{ background: C.cream }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-10"><p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: C.red }}>Sala de Prensa</p><h1 className="text-4xl font-black mb-5" style={{ fontFamily: "'Montserrat', sans-serif" }}>Noticias y Comunicados</h1><div className="flex gap-2 flex-wrap">{categories.map(c => (<button key={c} onClick={() => setActiveCategory(c)} className="px-4 py-1.5 rounded-full text-sm font-semibold transition-all" style={activeCategory === c ? { background: C.red, color: C.white } : { background: C.white, color: C.dark, border: `1px solid ${C.dark}18` }}>{c}</button>))}</div></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {filtered.map(article => (<button key={article.id} onClick={() => navigate("news-detail")} className="group rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 text-left bg-white"><div className="overflow-hidden" style={{ aspectRatio: "16/9" }}><img src={article.img} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div><div className="p-5"><div className="flex items-center gap-2 mb-3"><CategoryBadge label={article.category} color={C.red} /><span className="text-xs text-muted-foreground flex items-center gap-1"><Clock size={11} />{article.date}</span></div><h3 className="font-bold text-foreground leading-snug mb-2 group-hover:text-primary transition-colors">{article.title}</h3><p className="text-xs text-muted-foreground line-clamp-2 mb-3">{article.summary}</p></div></button>))}
        </div>
      </div>
    </section>
  );
}

function NewsDetailPage({ navigate }: { navigate: (v: View) => void }) {
  return (
    <div className="py-10 px-5 md:px-8 min-h-screen" style={{ background: C.cream }}>
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate("news")} className="flex items-center gap-1 text-sm font-semibold mb-6" style={{ color: C.red }}>← Volver a Noticias</button>
        <article className="bg-white rounded-2xl overflow-hidden shadow-sm border border-border">
          <div style={{ aspectRatio: "16/9", overflow: "hidden" }}><img src={IMG.mountain2} alt={NEWS[0].title} className="w-full h-full object-cover" /></div>
          <div className="p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-3 mb-5"><CategoryBadge label={NEWS[0].category} color={C.red} /><span className="text-xs text-muted-foreground flex items-center gap-1"><Clock size={11} />{NEWS[0].date}</span></div>
            <h1 className="text-2xl md:text-3xl font-black mb-5 leading-tight" style={{ fontFamily: "'Montserrat', sans-serif" }}>{NEWS[0].title}</h1>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed font-medium border-l-4 pl-4" style={{ borderColor: C.red }}>{NEWS[0].summary}</p>
            <div className="space-y-4 text-sm leading-relaxed text-foreground">
              <p>La Municipalidad Provincial de Canta dio inicio formal al programa de reforestación en las cuencas del río Chillón, una iniciativa que busca recuperar la biodiversidad andina y proteger las fuentes hídricas.</p>
              <p>El proyecto contempla la plantación de más de 80,000 ejemplares de especies nativas como el queuña, la tara y el molle durante los próximos 36 meses.</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

function EventsPage({ navigate }: { navigate: (v: View) => void }) {
  const typeColors: Record<string, string> = { Cívico: C.red, Cultural: C.gold, Económico: C.olive, Institucional: C.wine, Deportivo: C.sky };
  return (
    <section className="py-12 md:py-16 px-5 md:px-8 min-h-screen" style={{ background: C.cream }}>
      <div className="max-w-5xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: C.red }}>Agenda Municipal</p>
        <h1 className="text-4xl font-black mb-8" style={{ fontFamily: "'Montserrat', sans-serif" }}>Calendario de Eventos</h1>
        <div className="space-y-4">
          {EVENTS.map(ev => { const color = typeColors[ev.type] || C.sky; return (<div key={ev.id} className="bg-white rounded-xl border border-border p-5 flex gap-5 items-center hover:shadow-md transition-all"><div className="shrink-0 w-14 h-14 rounded-xl flex flex-col items-center justify-center text-white" style={{ background: color }}><p className="text-xl font-black leading-none">{ev.date.split(" ")[0]}</p><p className="text-[9px] font-bold uppercase">{ev.date.split(" ")[1]}</p></div><div className="flex-1 min-w-0"><div className="flex items-center gap-2 mb-0.5"><CategoryBadge label={ev.type} color={color} /></div><h3 className="font-bold text-foreground leading-snug">{ev.title}</h3><div className="flex flex-wrap gap-3 mt-1"><span className="text-xs text-muted-foreground flex items-center gap-1"><Clock size={11} />{ev.time}</span><span className="text-xs text-muted-foreground flex items-center gap-1"><MapPin size={11} />{ev.place}</span></div></div></div>); })}
        </div>
      </div>
    </section>
  );
}

// ─── CMS ─────────────────────────────────────────────────────────────────────
function CMSLogin({ onLogin }: { onLogin: () => void }) {
  const [loading, setLoading] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setLoading(true); setTimeout(() => { setLoading(false); onLogin(); }, 1000); };
  return (
    <div className="min-h-screen flex" style={{ background: C.dark }}>
      <div className="hidden md:flex flex-col justify-between w-1/2 relative overflow-hidden p-10">
        <img src={IMG.hero} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${C.wine}99, ${C.dark}cc)` }} />
        <AndeanStripe className="relative z-10" />
        <div className="relative z-10 flex-1 flex flex-col justify-center">
          <ImageWithFallback src={logoImg} alt="Escudo Municipalidad Provincial de Canta" className="w-24 h-24 object-contain mb-6 drop-shadow-lg" />
          <h2 className="text-4xl font-black text-white mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>Sistema de Gestión<br />de Contenidos</h2>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm">Portal administrativo exclusivo para el personal autorizado de la Municipalidad Provincial de Canta.</p>
        </div>
        <div className="relative z-10 flex items-center gap-2 text-xs text-gray-500"><Landmark size={12} />Municipalidad Provincial de Canta — Intranet v2.1</div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <ImageWithFallback src={logoImg} alt="Escudo Municipalidad Provincial de Canta" className="w-20 h-20 object-contain mx-auto mb-4" />
            <h1 className="text-2xl font-black mb-1" style={{ fontFamily: "'Montserrat', sans-serif" }}>Acceso al CMS</h1>
            <p className="text-sm text-muted-foreground">Solo personal autorizado</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><label className="block text-xs font-bold uppercase tracking-wider mb-1.5">Usuario</label><input type="text" placeholder="nombre.apellido@municanta.gob.pe" className="w-full px-4 py-3 rounded-lg border border-border text-sm focus:outline-none" style={{ background: C.cream }} /></div>
            <div><label className="block text-xs font-bold uppercase tracking-wider mb-1.5">Contraseña</label><input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-lg border border-border text-sm focus:outline-none" style={{ background: C.cream }} /></div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-70" style={{ background: C.red }}>{loading ? "Verificando..." : "Ingresar al sistema"}</button>
          </form>
        </div>
      </div>
    </div>
  );
}

function CMSLayout({ view, navigate, onLogout }: { view: View; navigate: (v: View) => void; onLogout: () => void }) {
  const navItems = [
    { icon: BarChart2, label: "Dashboard", view: "cms-dashboard" as View },
    { icon: Newspaper, label: "Contenidos", view: "cms-editor" as View },
    { icon: ImageIcon, label: "Multimedia", view: "cms-media" as View },
    { icon: Calendar, label: "Eventos", view: "cms-events" as View },
    { icon: Users, label: "Usuarios", view: "cms-dashboard" as View },
  ];
  return (
    <div className="min-h-screen flex" style={{ background: "#F0EDE9" }}>
      {/* Sidebar */}
      <aside className="w-16 md:w-56 flex flex-col shrink-0" style={{ background: C.dark }}>
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ImageWithFallback src={logoImg} alt="Escudo Municipalidad Provincial de Canta" className="w-9 h-9 object-contain shrink-0" />
            <div className="hidden md:block">
              <p className="text-white text-xs font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>CANTA</p>
              <p className="text-gray-500 text-[10px]">Panel Administrativo</p>
            </div>
          </div>
        </div>
        <AndeanStripe />
        <nav className="flex-1 py-4 px-2 space-y-0.5">
          {navItems.map(item => (
            <button key={item.label} onClick={() => navigate(item.view)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all"
              style={view === item.view ? { background: C.red, color: C.white } : { color: "#9CA3AF" }}
              onMouseEnter={e => { if (view !== item.view) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)"; }}
              onMouseLeave={e => { if (view !== item.view) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >
              <item.icon size={17} />
              <span className="hidden md:block">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <div className="hidden md:block mb-3 px-2">
            <p className="text-white text-xs font-bold">María Quispe C.</p>
            <p className="text-gray-500 text-[10px]">Editor Senior</p>
          </div>
          <button onClick={onLogout} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-gray-500 hover:text-white hover:bg-white/10 transition-all">
            <LogOut size={15} /><span className="hidden md:block">Salir</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <div className="bg-white border-b border-border px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
            {view === "cms-dashboard" ? "Dashboard" : view === "cms-editor" ? "Editor de Contenidos" : view === "cms-events" ? "Gestión de Eventos" : "Gestor Multimedia"}
          </p>
          <div className="flex items-center gap-3">
            <button className="p-1.5 rounded hover:bg-muted transition-colors relative"><Bell size={16} /><span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full" style={{ background: C.red }} /></button>
            <button onClick={() => navigate("home")} className="text-xs font-semibold flex items-center gap-1 px-3 py-1.5 rounded hover:bg-muted transition-colors" style={{ color: C.red }}><Home size={13} /> Ver portal</button>
          </div>
        </div>

        <div className="p-6">
          {/* ── Dashboard ── */}
          {view === "cms-dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Eye, label: "Visitas este mes", value: "24,832", delta: "+12.4%", color: C.sky },
                  { icon: FileText, label: "Artículos publicados", value: "148", delta: "+8 este mes", color: C.olive },
                  { icon: Users, label: "Ciudadanos registrados", value: "3,210", delta: "+3.1%", color: C.gold },
                  { icon: TrendingUp, label: "Trámites en línea", value: "876", delta: "+22%", color: C.red },
                ].map(m => (
                  <div key={m.label} className="bg-white rounded-xl border border-border p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: m.color + "18" }}><m.icon size={17} style={{ color: m.color }} /></div>
                      <span className="text-xs font-bold" style={{ color: C.olive }}>↑ {m.delta}</span>
                    </div>
                    <p className="text-2xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>{m.value}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <button onClick={() => navigate("cms-editor")} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white" style={{ background: C.red }}><Plus size={16} /> Nueva Noticia</button>
                <button onClick={() => navigate("cms-media")} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold border border-border hover:bg-muted transition-colors"><Upload size={16} /> Subir Imagen</button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold border border-border hover:bg-muted transition-colors"><Calendar size={16} /> Nuevo Evento</button>
              </div>

              <div className="bg-white rounded-xl border border-border overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                  <h3 className="font-bold text-sm">Publicaciones recientes</h3>
                  <button className="text-xs font-semibold flex items-center gap-1" style={{ color: C.red }}>Ver todas <ChevronRight size={13} /></button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border" style={{ background: C.cream }}>
                        {["Título", "Categoría", "Fecha", "Estado", "Visitas", ""].map(h => (
                          <th key={h} className="text-left px-4 py-2.5 text-xs font-bold text-muted-foreground uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {CMS_ARTICLES.map(a => {
                        const sc = ({ Publicado: C.olive, Borrador: C.gold, Revisión: C.sky } as Record<string,string>)[a.status] || C.dark;
                        return (
                          <tr key={a.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                            <td className="px-4 py-3 font-medium max-w-xs truncate">{a.title}</td>
                            <td className="px-4 py-3"><CategoryBadge label={a.category} color={C.red} /></td>
                            <td className="px-4 py-3 text-xs text-muted-foreground">{a.date}</td>
                            <td className="px-4 py-3"><span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: sc + "18", color: sc }}>{a.status}</span></td>
                            <td className="px-4 py-3 text-xs text-muted-foreground">{a.views > 0 ? a.views.toLocaleString() : "—"}</td>
                            <td className="px-4 py-3">
                              <div className="flex gap-2">
                                <button className="p-1 hover:text-primary rounded transition-colors"><Edit3 size={13} /></button>
                                <button className="p-1 hover:text-primary rounded transition-colors"><Eye size={13} /></button>
                                <button className="p-1 text-red-400 hover:text-red-600 rounded transition-colors"><Trash2 size={13} /></button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ── Editor ── */}
          {view === "cms-editor" && <CMSEditor navigate={navigate} />}

          {/* ── Media ── */}
          {view === "cms-media" && <CMSMedia />}

          {/* ── Eventos ── */}
          {view === "cms-events" && <CMSEvents />}
        </div>
      </main>
    </div>
  );
}

function CMSEvents() {
  const typeColors: Record<string, string> = {
    Cívico: C.red, Cultural: C.gold, Económico: C.olive, Institucional: C.wine, Deportivo: C.sky,
  };
  const [events, setEvents] = useState(EVENTS.map(e => ({ ...e })));
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<typeof EVENTS[0] | null>(null);
  const [form, setForm] = useState({ title: "", date: "", time: "", place: "", type: "Cultural" });

  const openNew = () => { setForm({ title: "", date: "", time: "", place: "", type: "Cultural" }); setEditing(null); setModal(true); };
  const openEdit = (ev: typeof EVENTS[0]) => { setForm({ title: ev.title, date: ev.date, time: ev.time, place: ev.place, type: ev.type }); setEditing(ev); setModal(true); };
  const handleSave = () => {
    if (!form.title.trim()) return;
    if (editing) {
      setEvents(es => es.map(e => e.id === editing.id ? { ...e, ...form } : e));
    } else {
      setEvents(es => [...es, { id: Date.now(), ...form }]);
    }
    setModal(false);
  };
  const handleDelete = (id: number) => setEvents(es => es.filter(e => e.id !== id));

  return (
    <div className="max-w-4xl space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>Gestión de Eventos</h2>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white" style={{ background: C.red }}>
          <Plus size={15} /> Nuevo Evento
        </button>
      </div>

      {/* List */}
      <div className="space-y-3">
        {events.map(ev => {
          const color = typeColors[ev.type] || C.sky;
          return (
            <div key={ev.id} className="bg-white rounded-xl border border-border p-4 flex items-center gap-4 hover:shadow-sm transition-all">
              <div className="shrink-0 w-12 h-12 rounded-xl flex flex-col items-center justify-center text-white text-center" style={{ background: color }}>
                <p className="text-lg font-black leading-none" style={{ fontFamily: "'Montserrat', sans-serif" }}>{ev.date.split(" ")[0]}</p>
                <p className="text-[9px] font-bold uppercase">{ev.date.split(" ")[1]}</p>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <CategoryBadge label={ev.type} color={color} />
                </div>
                <p className="font-bold text-sm leading-snug">{ev.title}</p>
                <div className="flex flex-wrap gap-3 mt-0.5">
                  <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock size={10} />{ev.time}</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1"><MapPin size={10} />{ev.place}</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(ev)} className="p-1.5 rounded hover:bg-muted transition-colors"><Edit3 size={14} /></button>
                <button onClick={() => handleDelete(ev.id)} className="p-1.5 rounded text-red-400 hover:bg-red-50 transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
          );
        })}
        {events.length === 0 && (
          <div className="bg-white rounded-xl border border-dashed border-border p-10 text-center">
            <Calendar size={28} className="mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm font-semibold text-muted-foreground">No hay eventos programados</p>
            <button onClick={openNew} className="mt-3 text-xs font-bold px-4 py-2 rounded-lg text-white" style={{ background: C.red }}>Crear primer evento</button>
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>{editing ? "Editar evento" : "Nuevo evento"}</h3>
              <button onClick={() => setModal(false)} className="p-1 rounded hover:bg-muted transition-colors"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">Título del evento</label>
                <input type="text" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Ej. Feria Agropecuaria Regional" className="w-full px-4 py-2.5 rounded-xl border border-border text-sm outline-none" style={{ background: C.cream }} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">Fecha</label>
                  <input type="text" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} placeholder="Ej. 19 Jul 2025" className="w-full px-4 py-2.5 rounded-xl border border-border text-sm outline-none" style={{ background: C.cream }} />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">Hora</label>
                  <input type="time" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-border text-sm outline-none" style={{ background: C.cream }} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">Lugar</label>
                <input type="text" value={form.place} onChange={e => setForm(f => ({ ...f, place: e.target.value }))} placeholder="Ej. Plaza de Armas, Canta" className="w-full px-4 py-2.5 rounded-xl border border-border text-sm outline-none" style={{ background: C.cream }} />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">Tipo</label>
                <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-border text-sm outline-none" style={{ background: C.cream }}>
                  {["Cívico", "Cultural", "Económico", "Institucional", "Deportivo"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              {/* Preview badge */}
              {form.type && (
                <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: (typeColors[form.type] || C.sky) + "10" }}>
                  <div className="w-10 h-10 rounded-lg flex flex-col items-center justify-center text-white text-center shrink-0" style={{ background: typeColors[form.type] || C.sky }}>
                    <p className="text-sm font-black leading-none">{form.date.split(" ")[0] || "—"}</p>
                    <p className="text-[8px] font-bold uppercase">{form.date.split(" ")[1] || ""}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold">{form.title || "Sin título"}</p>
                    <p className="text-[10px] text-muted-foreground">{form.place || "Sin lugar"}</p>
                  </div>
                </div>
              )}
              <div className="flex gap-3 pt-1">
                <button onClick={() => setModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold border border-border hover:bg-muted transition-colors">Cancelar</button>
                <button onClick={handleSave} className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: C.red }}>{editing ? "Guardar cambios" : "Crear evento"}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CMSEditor({ navigate }: { navigate: (v: View) => void }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Cultura");
  const [body, setBody] = useState("");
  const [saved, setSaved] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 3000); };
  return (
    <div className="max-w-5xl space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>Nueva Publicación</h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 text-sm font-semibold rounded-lg border border-border hover:bg-muted transition-colors">Guardar borrador</button>
          <button onClick={handleSave} className="px-4 py-2 text-sm font-bold rounded-lg text-white flex items-center gap-2 transition-opacity hover:opacity-90" style={{ background: saved ? C.olive : C.red }}>
            {saved ? <><CheckCircle size={14} /> Publicado</> : "Publicar"}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Editor */}
        <div className="md:col-span-2 space-y-4">
          <div className="bg-white rounded-xl border border-border p-5">
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-muted-foreground">Título</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Escribe el título de la publicación..." className="w-full text-xl font-bold border-0 outline-none placeholder:text-muted-foreground/40" style={{ fontFamily: "'Montserrat', sans-serif" }} />
          </div>
          <div className="bg-white rounded-xl border border-border overflow-hidden">
            <div className="flex items-center gap-1 px-4 py-2.5 border-b border-border flex-wrap">
              {[Bold, Italic, Link, List, AlignLeft].map((Icon, i) => (<button key={i} className="p-1.5 rounded hover:bg-muted transition-colors"><Icon size={15} /></button>))}
              <div className="h-4 w-px bg-border mx-1" />
              {["H1", "H2", "H3"].map(h => (<button key={h} className="px-2 py-1 text-xs rounded hover:bg-muted transition-colors font-semibold">{h}</button>))}
            </div>
            <textarea value={body} onChange={e => setBody(e.target.value)} placeholder="Redacta el cuerpo de la noticia aquí..." className="w-full min-h-64 px-5 py-4 text-sm leading-relaxed outline-none resize-none" />
          </div>
          <div className="bg-white rounded-xl border-2 border-dashed border-border hover:border-primary transition-colors p-8 text-center cursor-pointer" onClick={() => fileRef.current?.click()}>
            <input ref={fileRef} type="file" multiple accept="image/*,.pdf" className="hidden" />
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: C.sky + "18" }}><Upload size={22} style={{ color: C.sky }} /></div>
            <p className="font-bold text-sm mb-1">Arrastra y suelta archivos aquí</p>
            <p className="text-xs text-muted-foreground mb-3">Imágenes JPG/PNG/WEBP o documentos PDF — máx. 10 MB</p>
            <button className="text-xs font-bold px-4 py-2 rounded-lg text-white" style={{ background: C.sky }}>Seleccionar archivos</button>
          </div>
        </div>
        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-border p-5">
            <h4 className="font-bold text-sm mb-4">Configuración</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">Categoría</label>
                <select value={category} onChange={e => setCategory(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-border text-sm outline-none" style={{ background: C.cream }}>
                  {["Cultura", "Infraestructura", "Medio Ambiente", "Servicios", "Salud", "Gobierno"].map(c => (<option key={c}>{c}</option>))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">Fecha de publicación</label>
                <input type="date" defaultValue="2025-06-17" className="w-full px-3 py-2 rounded-lg border border-border text-sm outline-none" style={{ background: C.cream }} />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">Estado</label>
                <select className="w-full px-3 py-2 rounded-lg border border-border text-sm outline-none" style={{ background: C.cream }}>
                  <option>Borrador</option><option>Revisión</option><option>Publicado</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">Autor</label>
                <input type="text" defaultValue="María Quispe C." className="w-full px-3 py-2 rounded-lg border border-border text-sm outline-none" style={{ background: C.cream }} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-border p-5">
            <h4 className="font-bold text-sm mb-3">Imagen destacada</h4>
            <div className="rounded-lg overflow-hidden mb-3 cursor-pointer" style={{ aspectRatio: "4/5" }} onClick={() => fileRef.current?.click()}>
              <img src={IMG.mountain2} alt="Imagen destacada" className="w-full h-full object-cover" />
            </div>
            <button className="w-full text-xs font-semibold py-2 rounded-lg border border-border hover:bg-muted transition-colors flex items-center justify-center gap-2" onClick={() => fileRef.current?.click()}>
              <ImageIcon size={13} /> Cambiar imagen
            </button>
          </div>
          <div className="bg-white rounded-xl border border-border p-5">
            <h4 className="font-bold text-sm mb-3">Adjuntos PDF</h4>
            <button className="w-full text-xs font-semibold py-2 rounded-lg border border-dashed border-border hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2" onClick={() => fileRef.current?.click()}>
              <Paperclip size={13} /> Adjuntar documento PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CMSMedia() {
  const [selected, setSelected] = useState<number[]>([]);
  const toggle = (id: number) => setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  const mediaItems = [
    { id: 1, name: "paisaje-canta-01.jpg", size: "2.4 MB", date: "12 Jun 2025", img: IMG.mountain1, type: "image" },
    { id: 2, name: "llama-andes.jpg", size: "1.8 MB", date: "11 Jun 2025", img: IMG.heroVert, type: "image" },
    { id: 3, name: "gastronomia-ceviche.jpg", size: "3.1 MB", date: "10 Jun 2025", img: IMG.food1, type: "image" },
    { id: 4, name: "cultura-andina.jpg", size: "1.5 MB", date: "9 Jun 2025", img: IMG.culture, type: "image" },
    { id: 5, name: "aerial-andes.jpg", size: "4.2 MB", date: "8 Jun 2025", img: IMG.aerial, type: "image" },
    { id: 6, name: "festival-canta.jpg", size: "2.9 MB", date: "7 Jun 2025", img: IMG.food2, type: "image" },
    { id: 7, name: "presupuesto-2025.pdf", size: "1.1 MB", date: "5 Jun 2025", img: null, type: "pdf" },
    { id: 8, name: "plan-desarrollo-concertado.pdf", size: "3.4 MB", date: "2 Jun 2025", img: null, type: "pdf" },
  ];
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>Biblioteca Multimedia</h2>
        <div className="flex items-center gap-2">
          {selected.length > 0 && (
            <button className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors flex items-center gap-1">
              <Trash2 size={13} /> Eliminar ({selected.length})
            </button>
          )}
          <button className="px-4 py-2 text-sm font-bold rounded-lg text-white flex items-center gap-2" style={{ background: C.red }}><Upload size={14} /> Subir archivos</button>
        </div>
      </div>
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input type="text" placeholder="Buscar archivo..." className="w-full pl-9 pr-4 py-2 rounded-lg border border-border text-sm outline-none bg-white" />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-sm hover:bg-muted transition-colors"><Filter size={15} /> Filtrar</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {mediaItems.map(item => (
          <button key={item.id} onClick={() => toggle(item.id)} className="group relative rounded-xl overflow-hidden border-2 transition-all text-left" style={{ borderColor: selected.includes(item.id) ? C.red : "transparent" }}>
            {item.img
              ? <div style={{ aspectRatio: "1/1", overflow: "hidden" }}><img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /></div>
              : <div className="flex items-center justify-center" style={{ aspectRatio: "1/1", background: C.wine + "18" }}><FileText size={36} style={{ color: C.wine }} /></div>
            }
            <div className={`absolute top-2 left-2 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${selected.includes(item.id) ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
              style={selected.includes(item.id) ? { background: C.red, borderColor: C.red } : { background: "white", borderColor: C.dark + "40" }}>
              {selected.includes(item.id) && <CheckCircle size={12} color="white" />}
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
              <p className="text-white text-xs font-semibold truncate">{item.name}</p>
              <p className="text-gray-300 text-[10px]">{item.size} — {item.date}</p>
            </div>
          </button>
        ))}
      </div>
      <p className="text-xs text-muted-foreground text-center">{mediaItems.length} archivos · {selected.length > 0 ? `${selected.length} seleccionados` : "Haz clic para seleccionar"}</p>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// LMS COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════════

// ─── LMS Login ────────────────────────────────────────────────────────────────
function LMSLogin({ onLogin }: { onLogin: (role: LMSRole) => void }) {
  const [selected, setSelected] = useState<LMSRole>("student");
  const [loading, setLoading] = useState(false);
  const roles: { id: LMSRole; label: string; desc: string; icon: typeof GraduationCap; color: string }[] = [
    { id: "student", label: "Estudiante", desc: "Ciudadano o funcionario matriculado", icon: BookOpen, color: C.sky },
    { id: "teacher", label: "Docente / Tutor", desc: "Personal académico y facilitadores", icon: UserCheck, color: C.olive },
    { id: "admin", label: "Administrador", desc: "Gestión institucional del LMS", icon: LayoutDashboard, color: C.wine },
  ];
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setLoading(true); setTimeout(() => { setLoading(false); onLogin(selected); }, 900); };
  return (
    <div className="min-h-screen flex flex-col md:flex-row" style={{ background: C.dark }}>
      {/* Visual panel */}
      <div className="hidden md:flex flex-col justify-between w-1/2 relative overflow-hidden p-12">
        <img src={IMG.mountain1} alt="" className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(160deg, ${C.wine}bb 0%, ${C.dark}ee 60%)` }} />
        <AndeanStripe className="relative z-10" />
        <div className="relative z-10 flex-1 flex flex-col justify-center">
          <ImageWithFallback src={logoImg} alt="Logo MPC" className="w-28 h-28 object-contain mb-8 drop-shadow-2xl" />
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: C.gold }}>Municipalidad Provincial de Canta</p>
          <h2 className="text-4xl font-black text-white mb-4 leading-tight" style={{ fontFamily: "'Montserrat', sans-serif" }}>Aula Virtual<br />Municipal</h2>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-8">Plataforma de capacitación continua para funcionarios y ciudadanos de la Provincia de Canta. Totalmente gratuita.</p>
          <div className="grid grid-cols-3 gap-4">
            {[{ n: "6", l: "Cursos" }, { n: "370+", l: "Matriculados" }, { n: "100%", l: "Gratuito" }].map(s => (
              <div key={s.l} className="rounded-xl p-3 text-center" style={{ background: "rgba(255,255,255,0.07)" }}>
                <p className="text-2xl font-black" style={{ color: C.gold, fontFamily: "'Montserrat', sans-serif" }}>{s.n}</p>
                <p className="text-xs text-gray-400">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-10 text-xs text-gray-600">Aula Virtual MPC — Sistema de Gestión de Aprendizaje v1.0</div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-10" style={{ background: C.cream }}>
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="md:hidden flex justify-center mb-4"><ImageWithFallback src={logoImg} alt="Logo MPC" className="w-16 h-16 object-contain" /></div>
            <h1 className="text-2xl font-black mb-1" style={{ fontFamily: "'Montserrat', sans-serif" }}>Ingresa al Aula Virtual</h1>
            <p className="text-sm text-muted-foreground">Selecciona tu tipo de acceso</p>
          </div>

          {/* Role selector */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {roles.map(r => (
              <button key={r.id} onClick={() => setSelected(r.id)}
                className="flex flex-col items-center text-center p-3 rounded-xl border-2 transition-all"
                style={selected === r.id ? { borderColor: r.color, background: r.color + "10" } : { borderColor: "transparent", background: C.white }}
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-2" style={{ background: r.color + (selected === r.id ? "20" : "10") }}>
                  <r.icon size={18} style={{ color: r.color }} />
                </div>
                <p className="text-xs font-bold" style={{ color: selected === r.id ? r.color : C.dark }}>{r.label}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5 leading-tight">{r.desc}</p>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div><label className="block text-xs font-bold uppercase tracking-wider mb-1.5">Correo electrónico</label><input type="email" defaultValue="estudiante@canta.gob.pe" className="w-full px-4 py-3 rounded-xl border border-border text-sm focus:outline-none bg-white" /></div>
            <div><label className="block text-xs font-bold uppercase tracking-wider mb-1.5">Contraseña</label><input type="password" defaultValue="••••••••" className="w-full px-4 py-3 rounded-xl border border-border text-sm focus:outline-none bg-white" /></div>
            <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl font-bold text-white transition-all hover:opacity-90 disabled:opacity-70 flex items-center justify-center gap-2" style={{ background: `linear-gradient(135deg, ${C.sky}, ${C.wine})` }}>
              <GraduationCap size={18} /> {loading ? "Verificando..." : "Ingresar al Aula Virtual"}
            </button>
          </form>
          <p className="text-center text-xs text-muted-foreground mt-5">¿Olvidaste tu contraseña? <a href="#" className="font-semibold" style={{ color: C.red }}>Recupérala aquí</a></p>
        </div>
      </div>
    </div>
  );
}

// ─── LMS Shell ────────────────────────────────────────────────────────────────
function LMSShell({ role, lmsView, navigate, onLogout, children }: { role: LMSRole; lmsView: LMSView; navigate: (v: View) => void; onLogout: () => void; children: React.ReactNode }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const roleLabel = { student: "Estudiante", teacher: "Docente", admin: "Administrador" }[role];
  const roleColor = { student: C.sky, teacher: C.olive, admin: C.wine }[role];

  const studentNav = [
    { icon: LayoutDashboard, label: "Mi Panel", view: "lms-dashboard" as LMSView },
    { icon: BookMarked, label: "Catálogo", view: "lms-catalog" as LMSView },
    { icon: Play, label: "Continuar curso", view: "lms-lesson" as LMSView },
    { icon: Target, label: "Mis evaluaciones", view: "lms-quiz" as LMSView },
    { icon: Award, label: "Certificados", view: "lms-certificate" as LMSView },
  ];
  const teacherNav = [
    { icon: LayoutDashboard, label: "Mis Cursos", view: "lms-teacher" as LMSView },
    { icon: Layers, label: "Constructor", view: "lms-teacher-builder" as LMSView },
    { icon: Clipboard, label: "Calificaciones", view: "lms-teacher-grades" as LMSView },
    { icon: MessageSquare, label: "Foros", view: "lms-teacher-forum" as LMSView },
  ];
  const adminNav = [
    { icon: BarChart2, label: "Estadísticas", view: "lms-admin" as LMSView },
    { icon: BookOpen, label: "Cursos", view: "lms-admin-courses" as LMSView },
    { icon: Users, label: "Matrículas", view: "lms-admin-enrollment" as LMSView },
  ];
  const navItems = role === "student" ? studentNav : role === "teacher" ? teacherNav : adminNav;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: C.cream }}>
      {/* Top bar */}
      <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="flex items-center justify-between px-4 md:px-6 h-14">
          <div className="flex items-center gap-3">
            <button className="md:hidden p-1.5 rounded hover:bg-muted transition-colors" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X size={20} /> : <Menu size={20} />}</button>
            <button onClick={() => navigate("home")} className="flex items-center gap-2">
              <ImageWithFallback src={logoImg} alt="Logo MPC" className="w-8 h-8 object-contain" />
              <div className="hidden md:block">
                <p className="text-xs font-black leading-none" style={{ color: C.dark, fontFamily: "'Montserrat', sans-serif" }}>CANTA</p>
                <p className="text-[10px] font-semibold" style={{ color: C.wine }}>Aula Virtual</p>
              </div>
            </button>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <button key={item.view} onClick={() => navigate(item.view)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                style={lmsView === item.view ? { background: roleColor + "18", color: roleColor } : { color: C.dark + "99" }}
              >
                <item.icon size={13} />{item.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: roleColor + "15", color: roleColor }}>
              <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-black" style={{ background: roleColor }}>
                {roleLabel[0]}
              </div>
              {roleLabel}
            </div>
            <button className="p-1.5 rounded hover:bg-muted transition-colors relative"><Bell size={16} /><span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full" style={{ background: C.red }} /></button>
            <button onClick={onLogout} className="p-1.5 rounded hover:bg-muted transition-colors text-muted-foreground"><LogOut size={16} /></button>
          </div>
        </div>
        <AndeanStripe />
        {/* Mobile nav */}
        {mobileMenu && (
          <div className="md:hidden bg-white border-t border-border py-2 px-4">
            {navItems.map(item => (
              <button key={item.view} onClick={() => { navigate(item.view); setMobileMenu(false); }}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-semibold transition-all text-left"
                style={lmsView === item.view ? { background: roleColor + "18", color: roleColor } : { color: C.dark }}
              >
                <item.icon size={16} />{item.label}
              </button>
            ))}
          </div>
        )}
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}

// ─── LMS Catalog (Student) ────────────────────────────────────────────────────
function LMSCatalog({ navigate }: { navigate: (v: View) => void }) {
  const [cat, setCat] = useState("Todos");
  const categories = ["Todos", "Funcionarios", "Extensión", "Artesanía"];
  const filtered = cat === "Todos" ? COURSES : COURSES.filter(c => c.category === cat);
  return (
    <section className="py-8 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: C.red }}>Oferta Académica</p>
          <h1 className="text-3xl font-black mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>Catálogo de Cursos</h1>
          <div className="flex gap-2 flex-wrap">
            {categories.map(c => (<button key={c} onClick={() => setCat(c)} className="px-4 py-1.5 rounded-full text-sm font-semibold transition-all" style={cat === c ? { background: C.red, color: C.white } : { background: C.white, color: C.dark, border: `1px solid ${C.dark}18` }}>{c}</button>))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(course => (
            <div key={course.id} className="bg-white rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all group cursor-pointer" onClick={() => navigate("lms-lesson")}>
              <div className="overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <CategoryBadge label={course.category} color={course.color} />
                  <CategoryBadge label={course.level} color={C.dark + "88"} />
                </div>
                <h3 className="font-bold text-foreground leading-snug mb-2 line-clamp-2">{course.title}</h3>
                <p className="text-xs text-muted-foreground mb-3">{course.instructor}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                  <span className="flex items-center gap-1"><Clock size={11} />{course.duration}</span>
                  <span className="flex items-center gap-1"><Layers size={11} />{course.modules} módulos</span>
                  <span className="flex items-center gap-1"><Users size={11} />{course.enrolled}</span>
                </div>
                {course.progress > 0 && (
                  <div>
                    <div className="flex justify-between text-xs mb-1"><span className="font-semibold text-foreground">{course.progress === 100 ? "Completado ✓" : "En progreso"}</span><span style={{ color: course.color }}>{course.progress}%</span></div>
                    <ProgressBar value={course.progress} color={course.color} />
                  </div>
                )}
                {course.progress === 0 && (
                  <button className="w-full py-2 rounded-lg text-sm font-bold text-white mt-1 transition-opacity hover:opacity-90" style={{ background: course.color }}>
                    Matricularme — Gratis
                  </button>
                )}
                <div className="flex items-center gap-1 mt-2">
                  <Star size={11} fill={C.gold} style={{ color: C.gold }} />
                  <span className="text-xs font-bold">{course.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── LMS Dashboard (Student) ──────────────────────────────────────────────────
function LMSDashboard({ navigate }: { navigate: (v: View) => void }) {
  const activeCourses = COURSES.filter(c => c.progress > 0 && c.progress < 100);
  const completed = COURSES.filter(c => c.progress === 100);
  return (
    <div className="py-8 px-4 md:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Welcome */}
        <div className="rounded-2xl p-6 md:p-8 text-white relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${C.dark} 0%, ${C.wine} 100%)` }}>
          <AndeanStripe className="absolute top-0 left-0 right-0" />
          <div className="flex items-start justify-between mt-2">
            <div>
              <p className="text-xs font-semibold opacity-60 mb-1">Buenos días,</p>
              <h2 className="text-2xl md:text-3xl font-black mb-1" style={{ fontFamily: "'Montserrat', sans-serif" }}>Ana Lucía Ramírez</h2>
              <p className="text-sm opacity-70">Continúa tu aprendizaje donde lo dejaste.</p>
            </div>
            <ImageWithFallback src={logoImg} alt="Logo MPC" className="w-14 h-14 object-contain opacity-80 hidden md:block" />
          </div>
          <div className="flex flex-wrap gap-4 mt-6">
            {[{ n: activeCourses.length, l: "En progreso" }, { n: completed.length, l: "Completados" }, { n: "82%", l: "Promedio general" }].map(s => (
              <div key={s.l} className="rounded-xl px-4 py-3" style={{ background: "rgba(255,255,255,0.1)" }}>
                <p className="text-xl font-black" style={{ fontFamily: "'Montserrat', sans-serif", color: C.gold }}>{s.n}</p>
                <p className="text-xs opacity-60">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Active courses */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-lg" style={{ fontFamily: "'Montserrat', sans-serif" }}>Cursos en progreso</h3>
            <button onClick={() => navigate("lms-catalog")} className="text-xs font-semibold" style={{ color: C.red }}>Ver catálogo →</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeCourses.map(c => (
              <button key={c.id} onClick={() => navigate("lms-lesson")} className="group bg-white rounded-xl border border-border p-4 flex gap-4 text-left hover:shadow-md transition-all">
                <div className="w-16 h-20 rounded-lg overflow-hidden shrink-0">
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <CategoryBadge label={c.category} color={c.color} />
                  <p className="font-bold text-sm mt-1 leading-snug line-clamp-2">{c.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{c.instructor}</p>
                  <div className="mt-2">
                    <div className="flex justify-between text-xs mb-1"><span className="text-muted-foreground">Progreso</span><span className="font-bold" style={{ color: c.color }}>{c.progress}%</span></div>
                    <ProgressBar value={c.progress} color={c.color} />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Grades */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="px-5 py-4 border-b border-border"><h3 className="font-bold">Historial de notas</h3></div>
          <div className="divide-y divide-border">
            {[{ name: "Tejido Andino Tradicional", grade: 18.0, date: "3 Jun 2025", badge: "Aprobado" }, { name: "Gestión Pública — Evaluación Parcial", grade: 16.5, date: "28 May 2025", badge: "Aprobado" }, { name: "Guía Turístico — Módulo 1", grade: 14.0, date: "20 May 2025", badge: "Aprobado" }].map(g => (
              <div key={g.name} className="flex items-center justify-between px-5 py-3">
                <div><p className="text-sm font-semibold">{g.name}</p><p className="text-xs text-muted-foreground">{g.date}</p></div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: C.olive + "18", color: C.olive }}>{g.badge}</span>
                  <span className="text-lg font-black" style={{ color: C.red, fontFamily: "'Montserrat', sans-serif" }}>{g.grade}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── LMS Lesson (Student) ─────────────────────────────────────────────────────
function LMSLesson({ navigate }: { navigate: (v: View) => void }) {
  const [activeLesson, setActiveLesson] = useState({ m: 0, l: 0 });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const course = COURSES[0];
  return (
    <div className="flex flex-col md:flex-row" style={{ minHeight: "calc(100vh - 57px)" }}>
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-full md:w-72" : "hidden md:block md:w-12"} bg-white border-r border-border flex-shrink-0 transition-all duration-300`}>
        <div className="p-4 border-b border-border flex items-center justify-between">
          {sidebarOpen && <p className="font-bold text-sm line-clamp-1">{course.title}</p>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 rounded hover:bg-muted transition-colors ml-auto">{sidebarOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}</button>
        </div>
        {sidebarOpen && (
          <div className="overflow-y-auto" style={{ maxHeight: "calc(100vh - 120px)" }}>
            {LESSON_MODULES.map((mod, mi) => (
              <div key={mod.id} className="border-b border-border last:border-0">
                <div className="px-4 py-3 bg-muted/30">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Módulo {mi + 1}</p>
                  <p className="text-sm font-semibold text-foreground">{mod.title}</p>
                </div>
                {mod.lessons.map((lesson, li) => (
                  <button key={li} onClick={() => setActiveLesson({ m: mi, l: li })}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-all ${activeLesson.m === mi && activeLesson.l === li ? "bg-red-50" : "hover:bg-muted/30"}`}
                  >
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${mod.done[li] ? "" : activeLesson.m === mi && activeLesson.l === li ? "" : "border border-border"}`}
                      style={mod.done[li] ? { background: C.olive } : activeLesson.m === mi && activeLesson.l === li ? { background: C.red } : {}}>
                      {mod.done[li] ? <CheckCircle size={12} color="white" /> : <span className="text-[10px] font-bold" style={{ color: activeLesson.m === mi && activeLesson.l === li ? "white" : C.dark + "50" }}>{li + 1}</span>}
                    </div>
                    <span className={`line-clamp-1 ${activeLesson.m === mi && activeLesson.l === li ? "font-semibold" : ""}`} style={{ color: activeLesson.m === mi && activeLesson.l === li ? C.red : C.dark }}>
                      {lesson}
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-3xl mx-auto px-4 md:px-8 py-6 space-y-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{course.title}</span><ChevronRight size={12} /><span className="font-semibold text-foreground">{LESSON_MODULES[activeLesson.m].lessons[activeLesson.l]}</span>
          </div>

          {/* Video player */}
          <div className="rounded-2xl overflow-hidden relative group" style={{ background: C.dark, aspectRatio: "16/9" }}>
            <img src={course.img} alt="Video thumbnail" className="w-full h-full object-cover opacity-40" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <button className="w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl transition-transform hover:scale-110" style={{ background: C.red }}>
                <Play size={24} fill="white" />
              </button>
              <p className="text-white text-sm font-semibold opacity-80">Marco normativo del gobierno local</p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 px-4 py-3" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }}>
              <div className="w-full h-1 rounded-full mb-2" style={{ background: "rgba(255,255,255,0.2)" }}>
                <div className="h-1 rounded-full w-1/3" style={{ background: C.red }} />
              </div>
              <div className="flex items-center justify-between text-white text-xs">
                <div className="flex items-center gap-3">
                  <button><Play size={14} fill="white" /></button>
                  <span>08:42 / 24:15</span>
                  <button><Volume2 size={14} /></button>
                </div>
                <button><Maximize size={14} /></button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="bg-white rounded-xl border border-border p-6">
            <h2 className="text-xl font-black mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>{LESSON_MODULES[activeLesson.m].lessons[activeLesson.l]}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">En esta lección revisaremos el marco normativo que regula el funcionamiento de los gobiernos locales en el Perú, incluyendo la Ley Orgánica de Municipalidades N° 27972 y sus modificatorias.</p>
            <p className="text-sm text-muted-foreground leading-relaxed">Es fundamental que los funcionarios conozcan sus atribuciones y responsabilidades establecidas en la norma, así como los mecanismos de rendición de cuentas ante la ciudadanía.</p>
            <div className="mt-5 p-4 rounded-xl flex items-center gap-3" style={{ background: C.sky + "10", border: `1px solid ${C.sky}30` }}>
              <FileText size={20} style={{ color: C.sky }} />
              <div><p className="text-sm font-semibold">Lectura complementaria</p><p className="text-xs text-muted-foreground">Ley Orgánica de Municipalidades N° 27972 — Texto actualizado</p></div>
              <button className="ml-auto text-xs font-bold px-3 py-1.5 rounded-lg text-white" style={{ background: C.sky }}><Download size={12} /></button>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-border hover:bg-muted transition-colors">← Lección anterior</button>
            <button onClick={() => navigate("lms-quiz")} className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-white transition-opacity hover:opacity-90" style={{ background: C.red }}>Siguiente: Evaluación <ArrowRight size={15} /></button>
          </div>
        </div>
      </main>
    </div>
  );
}

// ─── LMS Quiz (Student) ───────────────────────────────────────────────────────
function LMSQuiz({ navigate }: { navigate: (v: View) => void }) {
  const TOTAL_TIME = 1800;
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [confirmModal, setConfirmModal] = useState(false);

  useEffect(() => {
    if (submitted) return;
    if (timeLeft <= 0) { setSubmitted(true); return; }
    const t = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft, submitted]);

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const percent = Math.round((timeLeft / TOTAL_TIME) * 100);
  const score = submitted ? QUIZ_QUESTIONS.reduce((acc, q) => acc + (answers[q.id] === q.correct ? 1 : 0), 0) : 0;
  const grade = submitted ? Math.round((score / QUIZ_QUESTIONS.length) * 20 * 10) / 10 : 0;

  if (submitted) {
    return (
      <div className="py-10 px-4 md:px-8">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: grade >= 11 ? C.olive + "20" : C.red + "15" }}>
            {grade >= 11 ? <CheckCircle size={36} style={{ color: C.olive }} /> : <AlertCircle size={36} style={{ color: C.red }} />}
          </div>
          <h2 className="text-2xl font-black mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>{grade >= 11 ? "¡Evaluación aprobada!" : "Necesitas repasar"}</h2>
          <p className="text-muted-foreground mb-6">Obtuviste {score} de {QUIZ_QUESTIONS.length} respuestas correctas.</p>
          <div className="rounded-2xl p-6 mb-6" style={{ background: grade >= 11 ? C.olive : C.red, color: "white" }}>
            <p className="text-6xl font-black mb-1" style={{ fontFamily: "'Montserrat', sans-serif" }}>{grade.toFixed(1)}</p>
            <p className="text-sm opacity-80">Nota final (escala de 20)</p>
          </div>
          <div className="flex gap-3 justify-center">
            {grade < 11 && <button onClick={() => { setSubmitted(false); setAnswers({}); setTimeLeft(TOTAL_TIME); setCurrentQ(0); }} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold border border-border hover:bg-muted transition-colors"><RotateCcw size={15} /> Reintentar</button>}
            {grade >= 11 && <button onClick={() => navigate("lms-certificate")} className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white" style={{ background: C.olive }}><Award size={16} /> Ver certificado</button>}
            <button onClick={() => navigate("lms-lesson")} className="px-5 py-2.5 rounded-xl text-sm font-bold border border-border hover:bg-muted transition-colors">← Volver al curso</button>
          </div>
        </div>
      </div>
    );
  }

  const q = QUIZ_QUESTIONS[currentQ];
  return (
    <div className="py-8 px-4 md:px-8">
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Header */}
        <div className="bg-white rounded-xl border border-border p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Evaluación — Gestión Pública Municipal</p>
            <p className="text-sm font-semibold mt-0.5">Pregunta {currentQ + 1} de {QUIZ_QUESTIONS.length}</p>
          </div>
          {/* Timer */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: timeLeft < 300 ? C.red + "15" : C.sky + "15" }}>
              <Timer size={14} style={{ color: timeLeft < 300 ? C.red : C.sky }} />
              <span className="text-sm font-black tabular-nums" style={{ color: timeLeft < 300 ? C.red : C.sky, fontFamily: "'Montserrat', sans-serif" }}>{fmt(timeLeft)}</span>
            </div>
            <div className="w-20 h-1 rounded-full mt-1 overflow-hidden" style={{ background: "#E0E0E0" }}>
              <div className="h-1 rounded-full transition-all" style={{ width: `${percent}%`, background: timeLeft < 300 ? C.red : C.sky }} />
            </div>
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex gap-1.5 flex-wrap">
          {QUIZ_QUESTIONS.map((_, i) => (
            <button key={i} onClick={() => setCurrentQ(i)}
              className="w-8 h-8 rounded-lg text-xs font-bold transition-all"
              style={i === currentQ ? { background: C.red, color: "white" } : answers[QUIZ_QUESTIONS[i].id] !== undefined ? { background: C.olive + "20", color: C.olive, border: `1px solid ${C.olive}` } : { background: C.white, color: C.dark, border: "1px solid #E0E0E0" }}
            >{i + 1}</button>
          ))}
        </div>

        {/* Question card */}
        <div className="bg-white rounded-2xl border border-border p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-white text-xs font-black" style={{ background: C.red }}>{currentQ + 1}</div>
            <p className="font-semibold text-base leading-relaxed">{q.text}</p>
          </div>
          <div className="space-y-2 mt-2">
            {q.options.map((opt, oi) => (
              <button key={oi} onClick={() => setAnswers(p => ({ ...p, [q.id]: oi }))}
                className="w-full text-left px-4 py-3.5 rounded-xl border-2 text-sm font-medium transition-all"
                style={answers[q.id] === oi ? { borderColor: C.red, background: C.red + "08", color: C.dark } : { borderColor: "#E0E0E0", background: "white", color: C.dark }}
              >
                <span className="w-6 h-6 inline-flex items-center justify-center rounded-lg mr-3 text-xs font-bold" style={answers[q.id] === oi ? { background: C.red, color: "white" } : { background: "#F0F0F0", color: C.dark }}>
                  {["A", "B", "C", "D"][oi]}
                </span>
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between gap-3">
          <button onClick={() => setCurrentQ(p => Math.max(0, p - 1))} disabled={currentQ === 0} className="px-4 py-2 rounded-xl text-sm font-semibold border border-border hover:bg-muted transition-colors disabled:opacity-40">← Anterior</button>
          {currentQ < QUIZ_QUESTIONS.length - 1
            ? <button onClick={() => setCurrentQ(p => p + 1)} className="px-5 py-2 rounded-xl text-sm font-bold text-white" style={{ background: C.sky }}>Siguiente →</button>
            : <button onClick={() => setConfirmModal(true)} className="px-5 py-2.5 rounded-xl text-sm font-bold text-white flex items-center gap-2" style={{ background: C.red }}><FileCheck size={15} />Enviar evaluación</button>
          }
        </div>

        {/* Confirm modal */}
        {confirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
            <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
              <div className="flex items-center gap-3 mb-4"><AlertTriangle size={22} style={{ color: C.gold }} /><h3 className="font-black text-lg">¿Confirmar envío?</h3></div>
              <p className="text-sm text-muted-foreground mb-2">Respondiste <strong>{Object.keys(answers).length}</strong> de <strong>{QUIZ_QUESTIONS.length}</strong> preguntas.</p>
              <p className="text-xs text-muted-foreground mb-5">Una vez enviada, no podrás modificar tus respuestas. Esta acción es irreversible.</p>
              <div className="flex gap-3">
                <button onClick={() => setConfirmModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold border border-border hover:bg-muted transition-colors">Cancelar</button>
                <button onClick={() => { setConfirmModal(false); setSubmitted(true); }} className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: C.red }}>Sí, enviar</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── LMS Certificate (Student) ────────────────────────────────────────────────
function QRPattern({ size = 72 }: { size?: number }) {
  const rows = 7;
  const cells = Array.from({ length: rows * rows }, (_, i) => {
    const r = Math.floor(i / rows); const c = i % rows;
    if ((r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2)) return true;
    return [1, 3, 5, 8, 10, 12, 15, 18, 22, 30, 35, 40, 43, 44].includes(i % 17);
  });
  const cell = size / rows;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {cells.map((filled, i) => filled && <rect key={i} x={(i % rows) * cell} y={Math.floor(i / rows) * cell} width={cell - 0.5} height={cell - 0.5} fill={C.dark} rx={0.5} />)}
    </svg>
  );
}

function LMSCertificate({ navigate }: { navigate: (v: View) => void }) {
  return (
    <div className="py-8 px-4 md:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: C.gold + "20" }}>
            <Award size={28} style={{ color: C.gold }} />
          </div>
          <h2 className="text-2xl font-black mb-1" style={{ fontFamily: "'Montserrat', sans-serif" }}>Certificado Digital</h2>
          <p className="text-sm text-muted-foreground">Promedio final: <strong style={{ color: C.olive }}>17.5 / 20</strong></p>
        </div>

        {/* Certificate */}
        <div className="bg-white rounded-2xl border-2 overflow-hidden shadow-xl" style={{ borderColor: C.gold }}>
          <AndeanStripe />
          <div className="p-8 md:p-10">
            <div className="flex items-center justify-between mb-6">
              <ImageWithFallback src={logoImg} alt="Logo MPC" className="w-16 h-16 object-contain" />
              <div className="text-right">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Aula Virtual</p>
                <p className="text-lg font-black" style={{ color: C.dark, fontFamily: "'Montserrat', sans-serif" }}>CANTA</p>
              </div>
            </div>

            <div className="text-center mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">La Municipalidad Provincial de Canta certifica que</p>
              <h2 className="text-3xl md:text-4xl font-black mb-1" style={{ fontFamily: "'Montserrat', sans-serif", color: C.red }}>Ana Lucía Ramírez García</h2>
              <p className="text-sm text-muted-foreground mb-5">DNI: 45 678 901</p>
              <p className="text-sm text-muted-foreground mb-2">ha culminado satisfactoriamente el curso</p>
              <div className="inline-block px-5 py-3 rounded-xl mb-4" style={{ background: C.gold + "15", border: `1px solid ${C.gold}40` }}>
                <p className="text-lg font-black" style={{ color: C.dark, fontFamily: "'Montserrat', sans-serif" }}>Gestión Pública Municipal para Funcionarios</p>
              </div>
              <p className="text-xs text-muted-foreground">con una duración de <strong>24 horas académicas</strong></p>
              <p className="text-xs text-muted-foreground mt-1">Canta, Lima — 17 de junio de 2025</p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[{ label: "Nota final", value: "17.5", color: C.red }, { label: "Horas", value: "24h", color: C.sky }, { label: "Módulos", value: "8/8", color: C.olive }].map(s => (
                <div key={s.label} className="text-center p-3 rounded-xl" style={{ background: s.color + "10" }}>
                  <p className="text-2xl font-black" style={{ color: s.color, fontFamily: "'Montserrat', sans-serif" }}>{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="flex items-end justify-between border-t border-border pt-6">
              <div>
                <div className="w-32 border-t-2 mb-1" style={{ borderColor: C.dark }} />
                <p className="text-xs font-bold">Lic. Rosa Mendoza Quispe</p>
                <p className="text-xs text-muted-foreground">Docente responsable</p>
              </div>
              <div className="flex flex-col items-center gap-1">
                <QRPattern size={72} />
                <p className="text-[9px] text-muted-foreground">CAN-2025-001847</p>
              </div>
              <div className="text-right">
                <div className="w-32 border-t-2 mb-1 ml-auto" style={{ borderColor: C.dark }} />
                <p className="text-xs font-bold">Municipalidad Provincial</p>
                <p className="text-xs text-muted-foreground">de Canta</p>
              </div>
            </div>
          </div>
          <AndeanStripe />
        </div>

        {/* Actions */}
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: C.red }}><Download size={15} /> Descargar PDF</button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-border hover:bg-muted transition-colors"><Globe size={15} /> Compartir enlace</button>
          <button onClick={() => navigate("lms-catalog")} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-border hover:bg-muted transition-colors"><BookMarked size={15} /> Nuevos cursos</button>
        </div>
      </div>
    </div>
  );
}

// ─── LMS Teacher Panel ────────────────────────────────────────────────────────
function LMSTeacher({ navigate }: { navigate: (v: View) => void }) {
  return (
    <div className="py-8 px-4 md:px-8 space-y-6">
      <div className="max-w-6xl mx-auto">
        {/* Course overview */}
        <div className="rounded-2xl p-6 text-white mb-6" style={{ background: `linear-gradient(135deg, ${C.dark}, ${C.olive})` }}>
          <AndeanStripe className="mb-4" />
          <p className="text-xs font-bold uppercase tracking-widest opacity-60 mb-1">Docente</p>
          <h2 className="text-2xl font-black mb-1" style={{ fontFamily: "'Montserrat', sans-serif" }}>Lic. Rosa Mendoza</h2>
          <p className="text-sm opacity-70 mb-4">Gestión Pública Municipal para Funcionarios</p>
          <div className="flex flex-wrap gap-4">
            {[{ n: LMS_STUDENTS.length, l: "Matriculados" }, { n: LMS_STUDENTS.filter(s => s.status === "Activo").length, l: "Activos" }, { n: LMS_STUDENTS.filter(s => s.status === "Completado").length, l: "Completados" }, { n: "15.4", l: "Promedio grupal" }].map(s => (
              <div key={s.l} className="rounded-xl px-4 py-3" style={{ background: "rgba(255,255,255,0.1)" }}>
                <p className="text-xl font-black" style={{ fontFamily: "'Montserrat', sans-serif", color: C.gold }}>{s.n}</p>
                <p className="text-xs opacity-60">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick nav */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[{ icon: Layers, label: "Constructor de Módulos", view: "lms-teacher-builder" as LMSView, color: C.sky }, { icon: Clipboard, label: "Calificaciones", view: "lms-teacher-grades" as LMSView, color: C.gold }, { icon: MessageSquare, label: "Foros", view: "lms-teacher-forum" as LMSView, color: C.olive }].map(n => (
            <button key={n.label} onClick={() => navigate(n.view)} className="bg-white rounded-xl border border-border p-4 flex flex-col items-center text-center hover:shadow-md transition-all gap-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: n.color + "18" }}><n.icon size={20} style={{ color: n.color }} /></div>
              <p className="text-xs font-bold">{n.label}</p>
            </button>
          ))}
        </div>

        {/* Student list */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h3 className="font-bold">Lista de estudiantes</h3>
            <button className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg border border-border hover:bg-muted transition-colors"><Download size={12} /> Exportar</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr style={{ background: C.cream }} className="border-b border-border">{["Estudiante", "Progreso", "Nota", "Última actividad", "Estado"].map(h => (<th key={h} className="text-left px-4 py-2.5 text-xs font-bold text-muted-foreground uppercase tracking-wider">{h}</th>))}</tr></thead>
              <tbody>
                {LMS_STUDENTS.map(s => {
                  const sc = { Activo: C.olive, Completado: C.sky, Inactivo: C.gold }[s.status] || C.dark;
                  return (
                    <tr key={s.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-black shrink-0" style={{ background: C.red }}>{s.name.split(" ").map(w => w[0]).slice(0, 2).join("")}</div>
                          <div><p className="font-semibold text-sm leading-none">{s.name}</p><p className="text-xs text-muted-foreground mt-0.5">{s.email}</p></div>
                        </div>
                      </td>
                      <td className="px-4 py-3 min-w-32">
                        <div className="flex items-center gap-2"><ProgressBar value={s.progress} color={C.red} /><span className="text-xs font-bold shrink-0">{s.progress}%</span></div>
                      </td>
                      <td className="px-4 py-3"><span className="font-bold text-sm" style={{ color: s.grade && s.grade >= 11 ? C.olive : C.red }}>{s.grade ? s.grade.toFixed(1) : "—"}</span></td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{s.lastActive}</td>
                      <td className="px-4 py-3"><span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: sc + "18", color: sc }}>{s.status}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── LMS Teacher Builder ──────────────────────────────────────────────────────
function LMSTeacherBuilder() {
  const [modules, setModules] = useState(LESSON_MODULES.map(m => ({ ...m })));
  const [adding, setAdding] = useState<number | null>(null);
  const [newLesson, setNewLesson] = useState("");
  return (
    <div className="py-8 px-4 md:px-8">
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>Constructor de Módulos</h2>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white" style={{ background: C.olive }}><Plus size={14} /> Nuevo módulo</button>
        </div>
        {modules.map((mod, mi) => (
          <div key={mod.id} className="bg-white rounded-xl border border-border overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border" style={{ background: C.cream }}>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-black" style={{ background: C.red }}>{mi + 1}</div>
                <p className="font-bold text-sm">{mod.title}</p>
              </div>
              <div className="flex gap-2">
                <button className="p-1.5 rounded hover:bg-muted transition-colors"><Edit3 size={13} /></button>
                <button className="p-1.5 rounded text-red-400 hover:bg-red-50 transition-colors"><Trash2 size={13} /></button>
              </div>
            </div>
            <div className="divide-y divide-border">
              {mod.lessons.map((lesson, li) => (
                <div key={li} className="flex items-center gap-3 px-5 py-3">
                  <div className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold text-muted-foreground" style={{ background: C.cream }}>{li + 1}</div>
                  <div className="flex-1 flex items-center gap-2">
                    {[FileVideo, FileText, FileAudio][li % 3] && <>{(() => { const Icon = [FileVideo, FileText, FileAudio][li % 3]; return <Icon size={13} className="text-muted-foreground shrink-0" />; })()}</>}
                    <p className="text-sm">{lesson}</p>
                  </div>
                  <div className="flex gap-1.5">
                    <button className="p-1 rounded hover:bg-muted transition-colors"><Edit3 size={12} /></button>
                    <button className="p-1 rounded text-red-400 hover:bg-red-50 transition-colors"><Trash2 size={12} /></button>
                  </div>
                </div>
              ))}
              {adding === mi ? (
                <div className="flex items-center gap-2 px-5 py-2">
                  <input autoFocus value={newLesson} onChange={e => setNewLesson(e.target.value)} placeholder="Nombre de la nueva lección..." className="flex-1 text-sm px-3 py-2 rounded-lg border border-border outline-none" style={{ background: C.cream }} onKeyDown={e => { if (e.key === "Enter" && newLesson.trim()) { setModules(ms => ms.map((m, i) => i === mi ? { ...m, lessons: [...m.lessons, newLesson.trim()], done: [...m.done, false] } : m)); setNewLesson(""); setAdding(null); } }} />
                  <button onClick={() => setAdding(null)} className="text-xs font-semibold text-muted-foreground hover:text-foreground">Cancelar</button>
                </div>
              ) : (
                <button onClick={() => setAdding(mi)} className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold w-full hover:bg-muted/30 transition-colors" style={{ color: C.sky }}>
                  <Plus size={13} /> Agregar lección
                </button>
              )}
            </div>
          </div>
        ))}

        <div className="bg-white rounded-xl border-2 border-dashed border-border p-6 text-center">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ background: C.sky + "18" }}><Upload size={18} style={{ color: C.sky }} /></div>
          <p className="text-sm font-semibold mb-1">Subir contenido multimedia</p>
          <p className="text-xs text-muted-foreground">Videos MP4, PDFs, imágenes JPG/PNG — máx. 500 MB</p>
        </div>
      </div>
    </div>
  );
}

// ─── LMS Teacher Grades ───────────────────────────────────────────────────────
function LMSTeacherGrades() {
  const tasks = ["Tarea 1: Marco normativo", "Cuestionario Módulo 2", "Trabajo final"];
  return (
    <div className="py-8 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-xl font-black mb-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>Centro de Calificaciones</h2>
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: C.cream }} className="border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider sticky left-0 bg-inherit">Estudiante</th>
                  {tasks.map(t => (<th key={t} className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider min-w-36">{t}</th>))}
                  <th className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">Promedio</th>
                </tr>
              </thead>
              <tbody>
                {LMS_STUDENTS.map(s => {
                  const grades = [s.grade ? s.grade - 2 : null, s.grade, s.grade ? Math.min(20, s.grade + 1) : null];
                  const avg = grades.filter(Boolean).reduce((a, b) => a! + b!, 0)! / grades.filter(Boolean).length;
                  return (
                    <tr key={s.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3 sticky left-0 bg-white">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-black shrink-0" style={{ background: C.red }}>{s.name.split(" ").map(w => w[0]).slice(0, 2).join("")}</div>
                          <p className="font-semibold text-xs">{s.name}</p>
                        </div>
                      </td>
                      {grades.map((g, gi) => (
                        <td key={gi} className="px-4 py-3 text-center">
                          {g ? (
                            <span className="inline-block px-2 py-0.5 rounded text-xs font-bold" style={{ background: g >= 11 ? C.olive + "18" : C.red + "15", color: g >= 11 ? C.olive : C.red }}>{g.toFixed(1)}</span>
                          ) : <span className="text-muted-foreground text-xs">—</span>}
                        </td>
                      ))}
                      <td className="px-4 py-3 text-center">
                        <span className="text-sm font-black" style={{ color: avg >= 11 ? C.olive : C.red, fontFamily: "'Montserrat', sans-serif" }}>{avg ? avg.toFixed(1) : "—"}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── LMS Teacher Forum ────────────────────────────────────────────────────────
function LMSTeacherForum() {
  const [replyOpen, setReplyOpen] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  return (
    <div className="py-8 px-4 md:px-8">
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>Moderación de Foros</h2>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: C.red + "15", color: C.red }}>{FORUM_THREADS.filter(t => !t.resolved).length} sin resolver</span>
        </div>
        {FORUM_THREADS.map(thread => (
          <div key={thread.id} className="bg-white rounded-xl border border-border overflow-hidden">
            <div className="p-5">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-black shrink-0" style={{ background: C.sky }}>{thread.avatar}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-bold">{thread.author}</p>
                    <span className="text-xs text-muted-foreground">{thread.date}</span>
                    {thread.resolved && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: C.olive + "18", color: C.olive }}>Resuelto</span>}
                    {!thread.resolved && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: C.red + "15", color: C.red }}>Pendiente</span>}
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">{thread.text}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"><ThumbsUp size={12} />{thread.likes}</button>
                    <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"><MessageSquare size={12} />{thread.replies} respuestas</button>
                    <button onClick={() => setReplyOpen(replyOpen === thread.id ? null : thread.id)} className="flex items-center gap-1 text-xs font-semibold transition-colors" style={{ color: C.sky }}><Reply size={12} />Responder</button>
                    {!thread.resolved && <button className="flex items-center gap-1 text-xs font-semibold" style={{ color: C.olive }}><CheckCircle size={12} />Marcar resuelto</button>}
                  </div>
                </div>
              </div>
              {replyOpen === thread.id && (
                <div className="mt-4 pt-4 border-t border-border ml-12">
                  <textarea value={replyText} onChange={e => setReplyText(e.target.value)} rows={3} placeholder="Escribe tu respuesta como docente..." className="w-full px-4 py-3 rounded-xl border border-border text-sm outline-none resize-none" style={{ background: C.cream }} />
                  <div className="flex gap-2 mt-2 justify-end">
                    <button onClick={() => setReplyOpen(null)} className="px-3 py-1.5 text-xs font-semibold border border-border rounded-lg hover:bg-muted transition-colors">Cancelar</button>
                    <button onClick={() => { setReplyOpen(null); setReplyText(""); }} className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white rounded-lg" style={{ background: C.sky }}><Send size={12} />Publicar</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── LMS Admin Stats ──────────────────────────────────────────────────────────
function LMSAdmin({ navigate }: { navigate: (v: View) => void }) {
  return (
    <div className="py-8 px-4 md:px-8 space-y-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>Panel Estadístico</h2>
          <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg" style={{ background: C.olive + "15", color: C.olive }}><CheckCircle size={12} />Datos en tiempo real</div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Users, label: "Usuarios activos", value: "370", delta: "+28 este mes", color: C.sky, trend: "up" },
            { icon: BookOpen, label: "Cursos activos", value: "6", delta: "+2 nuevos", color: C.olive, trend: "up" },
            { icon: Award, label: "Tasa de finalización", value: "74%", delta: "+5% vs. anterior", color: C.gold, trend: "up" },
            { icon: BarChart2, label: "Promedio general", value: "15.4", delta: "-0.3 este mes", color: C.red, trend: "down" },
          ].map(m => (
            <div key={m.label} className="bg-white rounded-xl border border-border p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: m.color + "18" }}><m.icon size={17} style={{ color: m.color }} /></div>
                <span className="text-xs font-bold flex items-center gap-0.5" style={{ color: m.trend === "up" ? C.olive : C.red }}>
                  {m.trend === "up" ? "↑" : "↓"} {m.delta}
                </span>
              </div>
              <p className="text-2xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>{m.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Area chart */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h4 className="font-bold text-sm mb-4">Matrículas mensuales 2025</h4>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={MONTHLY_ENROLLMENT}>
                <defs><linearGradient id="colorU" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.sky} stopOpacity={0.3} /><stop offset="95%" stopColor={C.sky} stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: `1px solid ${C.sky}30`, fontSize: 12 }} />
                <Area type="monotone" dataKey="usuarios" stroke={C.sky} strokeWidth={2} fill="url(#colorU)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Bar chart */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h4 className="font-bold text-sm mb-4">Finalización por categoría (%)</h4>
            <ResponsiveContainer width="100%" height={200}>
              <ReBarChart data={COMPLETION_BY_CAT} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE9" />
                <XAxis dataKey="cat" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="completados" name="Completados" fill={C.olive} radius={[4, 4, 0, 0]} />
                <Bar dataKey="activos" name="En progreso" fill={C.sky} radius={[4, 4, 0, 0]} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </ReBarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie + course list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl border border-border p-5">
            <h4 className="font-bold text-sm mb-4">Distribución de roles</h4>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={ROLE_DIST} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                  {ROLE_DIST.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl border border-border p-5">
            <h4 className="font-bold text-sm mb-4">Cursos más populares</h4>
            <div className="space-y-3">
              {COURSES.slice(0, 4).map(c => (
                <div key={c.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0"><img src={c.img} alt={c.title} className="w-full h-full object-cover" /></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold line-clamp-1">{c.title}</p>
                    <ProgressBar value={Math.round(c.enrolled / 2)} color={c.color} />
                  </div>
                  <span className="text-xs font-bold shrink-0" style={{ color: c.color }}>{c.enrolled}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── LMS Admin Courses ────────────────────────────────────────────────────────
function LMSAdminCourses() {
  const [modal, setModal] = useState(false);
  return (
    <div className="py-8 px-4 md:px-8">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>Gestión Académica</h2>
          <button onClick={() => setModal(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white" style={{ background: C.red }}><Plus size={14} />Nuevo curso</button>
        </div>
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr style={{ background: C.cream }} className="border-b border-border">{["Curso", "Categoría", "Docente", "Módulos", "Matriculados", "Estado", ""].map(h => (<th key={h} className="text-left px-4 py-2.5 text-xs font-bold text-muted-foreground uppercase tracking-wider">{h}</th>))}</tr></thead>
              <tbody>
                {COURSES.map(c => (
                  <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0"><img src={c.img} alt={c.title} className="w-full h-full object-cover" /></div>
                        <p className="font-semibold text-xs max-w-40 line-clamp-2">{c.title}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3"><CategoryBadge label={c.category} color={c.color} /></td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{c.instructor}</td>
                    <td className="px-4 py-3 text-center text-xs font-bold">{c.modules}</td>
                    <td className="px-4 py-3 text-center text-xs font-bold">{c.enrolled}</td>
                    <td className="px-4 py-3"><span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: C.olive + "18", color: C.olive }}>Activo</span></td>
                    <td className="px-4 py-3"><div className="flex gap-2"><button className="p-1 hover:text-primary rounded"><Edit3 size={13} /></button><button className="p-1 text-red-400 hover:text-red-600 rounded"><Trash2 size={13} /></button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* New course modal */}
        {modal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
            <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-5"><h3 className="text-lg font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>Nuevo curso</h3><button onClick={() => setModal(false)} className="p-1 rounded hover:bg-muted transition-colors"><X size={18} /></button></div>
              <div className="space-y-4">
                {[["Título del curso", "text", "Gestión Pública Municipal..."], ["Docente responsable", "text", "Lic. Rosa Mendoza"]].map(([l, t, p]) => (<div key={String(l)}><label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">{l}</label><input type={String(t)} placeholder={String(p)} className="w-full px-4 py-2.5 rounded-xl border border-border text-sm outline-none" style={{ background: C.cream }} /></div>))}
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">Categoría</label><select className="w-full px-3 py-2.5 rounded-xl border border-border text-sm outline-none" style={{ background: C.cream }}><option>Funcionarios</option><option>Extensión</option><option>Artesanía</option></select></div>
                  <div><label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">Nivel</label><select className="w-full px-3 py-2.5 rounded-xl border border-border text-sm outline-none" style={{ background: C.cream }}><option>Básico</option><option>Intermedio</option><option>Avanzado</option></select></div>
                </div>
                <div><label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">Descripción</label><textarea rows={3} className="w-full px-4 py-2.5 rounded-xl border border-border text-sm outline-none resize-none" style={{ background: C.cream }} /></div>
                <div className="flex gap-3 pt-2"><button onClick={() => setModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold border border-border hover:bg-muted transition-colors">Cancelar</button><button onClick={() => setModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: C.red }}>Crear curso</button></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── LMS Admin Enrollment ─────────────────────────────────────────────────────
function LMSAdminEnrollment() {
  const users = [
    ...LMS_STUDENTS.map(s => ({ ...s, role: "Estudiante", courses: 2 })),
    { id: 7, name: "Lic. Rosa Mendoza", email: "r.mendoza@canta.gob.pe", role: "Docente", courses: 1, status: "Activo", progress: 100, grade: null, lastActive: "Hoy" },
    { id: 8, name: "Prof. Juan Quispe", email: "j.quispe@canta.gob.pe", role: "Docente", courses: 2, status: "Activo", progress: 100, grade: null, lastActive: "Ayer" },
  ];
  return (
    <div className="py-8 px-4 md:px-8">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black" style={{ fontFamily: "'Montserrat', sans-serif" }}>Gestor de Matrículas</h2>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold border border-border hover:bg-muted transition-colors"><Upload size={14} /> Importar CSV</button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white" style={{ background: C.red }}><UserPlus size={14} /> Nuevo usuario</button>
          </div>
        </div>
        <div className="flex gap-2 items-center">
          <div className="relative flex-1 max-w-sm"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" /><input type="text" placeholder="Buscar usuario..." className="w-full pl-9 pr-4 py-2 rounded-xl border border-border text-sm outline-none bg-white" /></div>
          <button className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border text-sm hover:bg-muted transition-colors"><Filter size={14} /> Filtrar</button>
        </div>
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr style={{ background: C.cream }} className="border-b border-border">{["Usuario", "Rol", "Cursos", "Estado", "Último acceso", ""].map(h => (<th key={h} className="text-left px-4 py-2.5 text-xs font-bold text-muted-foreground uppercase tracking-wider">{h}</th>))}</tr></thead>
              <tbody>
                {users.map(u => {
                  const roleColor = { Estudiante: C.sky, Docente: C.olive, Administrador: C.wine }[u.role] || C.dark;
                  const sc = { Activo: C.olive, Completado: C.sky, Inactivo: "#9CA3AF" }[u.status] || C.dark;
                  return (
                    <tr key={u.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px] font-black shrink-0" style={{ background: roleColor }}>{u.name.split(" ").map(w => w[0]).slice(0, 2).join("")}</div>
                          <div><p className="font-semibold text-xs">{u.name}</p><p className="text-[10px] text-muted-foreground">{u.email}</p></div>
                        </div>
                      </td>
                      <td className="px-4 py-3"><CategoryBadge label={u.role} color={roleColor} /></td>
                      <td className="px-4 py-3 text-center text-xs font-bold">{u.courses}</td>
                      <td className="px-4 py-3"><span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: sc + "18", color: sc }}>{u.status}</span></td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{u.lastActive}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1.5">
                          <button className="p-1 hover:text-primary rounded transition-colors"><Edit3 size={13} /></button>
                          <button className="p-1 text-red-400 hover:text-red-600 rounded transition-colors"><Trash2 size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
            <span>{users.length} usuarios registrados</span>
            <div className="flex gap-1">{[1, 2, 3].map(p => (<button key={p} className="w-7 h-7 rounded text-xs font-semibold transition-colors" style={p === 1 ? { background: C.red, color: "white" } : { color: C.dark }}>{p}</button>))}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [view, setView] = useState<View>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [cmsAuthed, setCmsAuthed] = useState(false);
  const [lmsRole, setLmsRole] = useState<LMSRole | null>(null);

  const navigate = (v: View) => { setView(v); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const isCMS = (["cms-login", "cms-dashboard", "cms-editor", "cms-media", "cms-events"] as View[]).includes(view);
  const isLMS = (view as string).startsWith("lms-");

  // ── CMS ──
  if (isCMS) {
    if (view === "cms-login") return <CMSLogin onLogin={() => { setCmsAuthed(true); navigate("cms-dashboard"); }} />;
    if (cmsAuthed) return <CMSLayout view={view} navigate={navigate} onLogout={() => { setCmsAuthed(false); navigate("home"); }} />;
    return <CMSLogin onLogin={() => { setCmsAuthed(true); navigate("cms-dashboard"); }} />;
  }

  // ── LMS ──
  if (isLMS) {
    if (view === "lms-login") return <LMSLogin onLogin={(role) => { setLmsRole(role); navigate(role === "student" ? "lms-dashboard" : role === "teacher" ? "lms-teacher" : "lms-admin"); }} />;
    if (!lmsRole) return <LMSLogin onLogin={(role) => { setLmsRole(role); navigate(role === "student" ? "lms-dashboard" : role === "teacher" ? "lms-teacher" : "lms-admin"); }} />;
    return (
      <LMSShell role={lmsRole} lmsView={view as LMSView} navigate={navigate} onLogout={() => { setLmsRole(null); navigate("home"); }}>
        {view === "lms-catalog" && <LMSCatalog navigate={navigate} />}
        {view === "lms-dashboard" && <LMSDashboard navigate={navigate} />}
        {view === "lms-lesson" && <LMSLesson navigate={navigate} />}
        {view === "lms-quiz" && <LMSQuiz navigate={navigate} />}
        {view === "lms-certificate" && <LMSCertificate navigate={navigate} />}
        {view === "lms-teacher" && <LMSTeacher navigate={navigate} />}
        {view === "lms-teacher-builder" && <LMSTeacherBuilder />}
        {view === "lms-teacher-grades" && <LMSTeacherGrades />}
        {view === "lms-teacher-forum" && <LMSTeacherForum />}
        {view === "lms-admin" && <LMSAdmin navigate={navigate} />}
        {view === "lms-admin-courses" && <LMSAdminCourses />}
        {view === "lms-admin-enrollment" && <LMSAdminEnrollment />}
      </LMSShell>
    );
  }

  // ── Public site ──
  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} navigate={navigate} currentView={view} />
      <main>
        {view === "home" && <HomePage navigate={navigate} />}
        {view === "tourism" && <TourismPage navigate={navigate} />}
        {view === "news" && <NewsPage navigate={navigate} />}
        {view === "news-detail" && <NewsDetailPage navigate={navigate} />}
        {view === "events" && <EventsPage navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}
