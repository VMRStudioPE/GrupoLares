'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Download, Calendar as CalendarIcon, 
  Play, ChevronRight, ChevronLeft, MapPin, 
  Phone, Mail, Globe, Info, Music, Users, 
  BookOpen, Camera, Newspaper, Briefcase, 
  Search, FileText, Video, User
} from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addWeeks, subWeeks, addYears, subYears } from 'date-fns';
import { es } from 'date-fns/locale';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'El Centro', href: '#el-centro' },
    { name: 'Creación', href: '#creacion' },
    { name: 'Formación', href: '#formacion' },
    { name: 'Agenda', href: '#agenda' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Recursos', href: '#recursos' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-500 px-6 py-4",
      scrolled ? "bg-black/80 backdrop-blur-lg border-b border-white/10 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shadow-lg shadow-red-600/20">
            <span className="text-white font-bold text-xl">C</span>
          </div>
          <span className="font-serif text-xl font-bold tracking-tight hidden sm:block">Chimango Lares</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-zinc-300 hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        <button 
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-zinc-900 border-b border-white/10 p-6 flex flex-col gap-4 lg:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-zinc-300 hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="inicio" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <img 
          src="https://picsum.photos/1920/1080?grayscale" 
          alt="Hero Background" 
          className="w-full h-full object-cover"
        />
        {/* In a real app, use <video autoPlay muted loop className="w-full h-full object-cover"> */}
      </div>

      <div className="relative z-20 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-red-500 font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Patrimonio Vivo</span>
          <h1 className="text-5xl md:text-8xl font-serif font-bold mb-6 leading-tight">
            Celebrando nuestro <br />
            <span className="italic text-red-600">legado</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Experimenta la riqueza de las tradiciones culturales del Perú a través de la danza, la música y el teatro contemporáneo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-full transition-all shadow-xl shadow-red-600/20">
              Explorar Espectáculos
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold rounded-full border border-white/20 transition-all">
              Ver Agenda
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </div>
    </section>
  );
};

const ElCentro = () => {
  return (
    <section id="el-centro" className="py-32 px-6 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">
            Un espacio para <br />
            <span className="text-blue-500">conectarte</span> con tu identidad
          </h2>
          <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
            Con más de diez años de actividad, el Centro Cultural Chimango Lares se ha consolidado como un referente de la cultura andina en el corazón de la ciudad. Nuestras instalaciones están diseñadas para fomentar la creatividad y el aprendizaje.
          </p>
          <div className="grid grid-cols-2 gap-8 mb-10">
            <div>
              <h4 className="text-3xl font-bold text-white mb-2">10+</h4>
              <p className="text-zinc-500 text-sm uppercase tracking-widest">Años de Historia</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-white mb-2">50+</h4>
              <p className="text-zinc-500 text-sm uppercase tracking-widest">Artistas Residentes</p>
            </div>
          </div>
          <button className="text-red-500 font-bold flex items-center gap-2 group">
            Conoce nuestras sedes <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        <div className="relative">
          <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
            <img src="https://picsum.photos/800/800?random=1" alt="Local" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-10 -left-10 w-64 aspect-video rounded-xl overflow-hidden shadow-2xl border-4 border-zinc-950 hidden md:block">
            <img src="https://picsum.photos/400/300?random=2" alt="Taller" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Creacion = () => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const espectaculos = [
    {
      id: 'hatun',
      title: 'Hatun Yaku Raymi',
      desc: 'Una oda al agua y la vida, fusionando danza de tijeras con música sinfónica.',
      img: 'https://picsum.photos/800/600?random=3',
      color: 'from-blue-600/20'
    },
    {
      id: 'danzaq',
      title: 'La leyenda del Niño Danzaq',
      desc: 'El viaje iniciático de un joven danzante en busca de su destino ancestral.',
      img: 'https://picsum.photos/800/600?random=4',
      color: 'from-red-600/20'
    },
    {
      id: 'mama',
      title: 'Un canto para mamá',
      desc: 'Homenaje lírico a la madre tierra y la herencia materna de los Andes.',
      img: 'https://picsum.photos/800/600?random=5',
      color: 'from-amber-600/20'
    }
  ];

  return (
    <section id="creacion" className="py-32 px-6 bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-serif font-bold mb-4">Nuestras Creaciones</h2>
          <p className="text-zinc-500">Producciones originales que recorren el mundo.</p>
        </div>

        <div className="space-y-12">
          {espectaculos.map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "group relative overflow-hidden rounded-3xl bg-zinc-800/50 border border-white/5 flex flex-col md:flex-row items-center",
                idx % 2 !== 0 && "md:flex-row-reverse"
              )}
            >
              <div className="w-full md:w-1/2 aspect-video md:aspect-auto md:h-[400px] overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="w-full md:w-1/2 p-12">
                <h3 className="text-3xl font-serif font-bold mb-4">{item.title}</h3>
                <p className="text-zinc-400 mb-8 text-lg">{item.desc}</p>
                <button 
                  onClick={() => setActiveModal(item.id)}
                  className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all"
                >
                  <FileText className="w-4 h-4" /> Ver Ficha Técnica
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Placeholder */}
      <AnimatePresence>
        {activeModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm"
            onClick={() => setActiveModal(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-zinc-900 border border-white/10 rounded-3xl p-10 max-w-2xl w-full relative"
              onClick={e => e.stopPropagation()}
            >
              <button className="absolute top-6 right-6 text-zinc-500 hover:text-white" onClick={() => setActiveModal(null)}>
                <X />
              </button>
              <h3 className="text-3xl font-serif font-bold mb-6">Ficha Técnica: {espectaculos.find(s => s.id === activeModal)?.title}</h3>
              <div className="space-y-4 text-zinc-400 mb-8">
                <p><strong>Director:</strong> Maestro Chimango Lares</p>
                <p><strong>Duración:</strong> 90 minutos</p>
                <p><strong>Elenco:</strong> 12 Danzantes, 6 Músicos</p>
                <p><strong>Requerimientos:</strong> Escenario 10x8m, Sonido profesional, Iluminación teatral.</p>
              </div>
              <button className="w-full py-4 bg-red-600 rounded-xl font-bold flex items-center justify-center gap-2">
                <Download className="w-5 h-5" /> Descargar PDF Completo
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Formacion = () => {
  const columns = [
    {
      title: 'Danza de las Tijeras',
      desc: 'Formación intensiva en la técnica, historia y mística de la danza.',
      images: ['https://picsum.photos/400/500?random=6', 'https://picsum.photos/400/500?random=7']
    },
    {
      title: 'Talleres Formativos',
      desc: 'Música, teatro y artes plásticas para todas las edades.',
      images: ['https://picsum.photos/400/500?random=8', 'https://picsum.photos/400/500?random=9']
    },
    {
      title: 'Funciones Didácticas',
      desc: 'Programas especiales para colegios y universidades.',
      images: ['https://picsum.photos/400/500?random=10', 'https://picsum.photos/400/500?random=11']
    }
  ];

  return (
    <section id="formacion" className="py-32 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-5xl font-serif font-bold mb-4">Formación y Proyección</h2>
          <p className="text-zinc-500">Cultivando el talento del mañana.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {columns.map((col, idx) => (
            <div key={idx} className="space-y-8">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden relative group">
                <img src={col.images[0]} alt={col.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">{col.title}</h3>
                  <p className="text-zinc-300 text-sm">{col.desc}</p>
                </div>
              </div>
              <button className="w-full py-4 border border-white/10 rounded-xl hover:bg-white/5 transition-all font-bold">
                Ver Programación
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Calendar = () => {
  const [view, setView] = useState<'week' | 'month' | 'year'>('month');
  const [currentDate, setCurrentDate] = useState(new Date());

  const events = [
    { date: new Date(2026, 5, 24), title: 'Día de la Canción Andina', type: 'Gala' },
    { date: new Date(2026, 5, 15), title: 'Taller de Quena', type: 'Taller' },
    { date: new Date(2026, 5, 28), title: 'Festival Inti Raymi', type: 'Festival' },
  ];

  const renderHeader = () => {
    const dateFormat = view === 'month' ? "MMMM yyyy" : view === 'week' ? "'Semana del' d 'de' MMMM" : "yyyy";
    return (
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => {
            if (view === 'month') setCurrentDate(subMonths(currentDate, 1));
            if (view === 'week') setCurrentDate(subWeeks(currentDate, 1));
            if (view === 'year') setCurrentDate(subYears(currentDate, 1));
          }} className="p-2 hover:bg-white/10 rounded-full"><ChevronLeft /></button>
          <h3 className="text-2xl font-bold capitalize">{format(currentDate, dateFormat, { locale: es })}</h3>
          <button onClick={() => {
            if (view === 'month') setCurrentDate(addMonths(currentDate, 1));
            if (view === 'week') setCurrentDate(addWeeks(currentDate, 1));
            if (view === 'year') setCurrentDate(addYears(currentDate, 1));
          }} className="p-2 hover:bg-white/10 rounded-full"><ChevronRight /></button>
        </div>
        <div className="flex bg-zinc-800 rounded-lg p-1">
          {(['week', 'month', 'year'] as const).map((v) => (
            <button 
              key={v}
              onClick={() => setView(v)}
              className={cn(
                "px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-md transition-all",
                view === v ? "bg-red-600 text-white" : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              {v === 'week' ? 'Semana' : v === 'month' ? 'Mes' : 'Año'}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderMonth = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);
    const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

    return (
      <div className="grid grid-cols-7 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
        {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(d => (
          <div key={d} className="bg-zinc-900 p-4 text-center text-xs font-bold text-zinc-500 uppercase tracking-widest">{d}</div>
        ))}
        {calendarDays.map((day, idx) => {
          const dayEvents = events.filter(e => isSameDay(e.date, day));
          return (
            <div 
              key={idx} 
              className={cn(
                "min-h-[120px] p-4 bg-zinc-900 transition-colors hover:bg-zinc-800/50",
                !isSameMonth(day, monthStart) && "opacity-20"
              )}
            >
              <span className={cn("text-sm font-bold", isSameDay(day, new Date()) && "text-red-500")}>{format(day, 'd')}</span>
              <div className="mt-2 space-y-1">
                {dayEvents.map((e, i) => (
                  <div key={i} className="text-[10px] bg-red-600/20 text-red-500 p-1 rounded border border-red-600/20 truncate">
                    {e.title}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full">
      {renderHeader()}
      {view === 'month' && renderMonth()}
      {view !== 'month' && (
        <div className="p-20 text-center text-zinc-500 border border-dashed border-white/10 rounded-2xl">
          Vista de {view === 'week' ? 'Semana' : 'Año'} en desarrollo para la demo.
        </div>
      )}
    </div>
  );
};

const Agenda = () => {
  return (
    <section id="agenda" className="py-32 px-6 bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-5xl font-serif font-bold mb-4">Agenda Cultural</h2>
            <p className="text-zinc-500">No te pierdas nuestros próximos eventos.</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-zinc-800 rounded-lg border border-white/5">
              <div className="w-3 h-3 rounded-full bg-red-600" />
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Gala</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-zinc-800 rounded-lg border border-white/5">
              <div className="w-3 h-3 rounded-full bg-blue-600" />
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Taller</span>
            </div>
          </div>
        </div>

        <div className="glass p-8 md:p-12 rounded-3xl">
          <Calendar />
        </div>
      </div>
    </section>
  );
};

const Servicios = () => {
  return (
    <section id="servicios" className="py-32 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/400/600?random=12" alt="Servicio 1" className="rounded-2xl shadow-2xl" />
              <img src="https://picsum.photos/400/400?random=13" alt="Servicio 2" className="rounded-2xl shadow-2xl mt-12" />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-5xl font-serif font-bold mb-8 leading-tight">Servicios <br /><span className="text-red-600">Artísticos</span></h2>
            <p className="text-lg text-zinc-400 mb-10 leading-relaxed">
              Lleva la magia de los Andes a tu evento. Ofrecemos espectáculos personalizados para eventos corporativos, bodas y festivales internacionales. Calidad artística garantizada.
            </p>
            <ul className="space-y-6 mb-12">
              {[
                'Conciertos de Música Andina',
                'Exhibiciones de Danza de Tijeras',
                'Pasacalles y Animación Cultural',
                'Producción de Eventos Temáticos'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-white font-medium">
                  <div className="w-6 h-6 rounded-full bg-red-600/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-red-600" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <button className="w-full sm:w-auto px-10 py-5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all shadow-2xl shadow-red-600/20 uppercase tracking-widest text-sm">
              ¡Realice una cotización!
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Recursos = () => {
  const categories = [
    { id: 'video', name: 'Videoteca', icon: <Video /> },
    { id: 'art', name: 'Artículos e Investigaciones', icon: <BookOpen /> },
    { id: 'dir', name: 'Directorio', icon: <Users /> },
  ];

  return (
    <section id="recursos" className="py-32 px-6 bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-serif font-bold mb-4">Recursos (Saberes)</h2>
          <p className="text-zinc-500">Un archivo vivo de nuestra cultura.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <motion.div 
              key={cat.id}
              whileHover={{ y: -10 }}
              className="glass p-10 rounded-3xl text-center group cursor-pointer"
            >
              <div className="w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-8 text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all">
                {cat.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">{cat.name}</h3>
              <p className="text-zinc-500 text-sm mb-8">Explora nuestro archivo digital de {cat.name.toLowerCase()}.</p>
              <button className="text-sm font-bold uppercase tracking-widest text-zinc-400 group-hover:text-white flex items-center gap-2 mx-auto">
                Explorar <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contacto" className="bg-zinc-950 pt-32 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16 mb-20">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight">Chimango Lares</span>
          </div>
          <p className="text-zinc-500 max-w-md leading-relaxed mb-8">
            Promoviendo la cultura andina a través de la excelencia artística y la educación. Únete a nuestra comunidad y sé parte del legado.
          </p>
          <div className="flex gap-4">
            {[Globe, Camera, Music, Mail].map((Icon, i) => (
              <a key={i} href="#" className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-500 hover:text-white hover:bg-red-600 transition-all border border-white/5">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-8">Contacto</h4>
          <ul className="space-y-4 text-zinc-500">
            <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-red-600" /> Lima, Perú</li>
            <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-red-600" /> +51 987 654 321</li>
            <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-red-600" /> info@chimangolares.org</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-8">Boletín</h4>
          <p className="text-zinc-500 text-sm mb-6">Recibe noticias sobre eventos y talleres.</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Email" className="bg-zinc-900 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-red-600" />
            <button className="bg-red-600 p-2 rounded-lg"><ChevronRight /></button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 text-center text-zinc-600 text-sm">
        <p>© 2026 Centro Cultural Chimango Lares. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

// --- Main Page ---

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-red-600 selection:text-white">
      {/* Background Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-red-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]" />
      </div>

      <Navbar />
      <Hero />
      <ElCentro />
      <Creacion />
      <Formacion />
      <Agenda />
      <Servicios />
      <Recursos />
      <Footer />
    </div>
  );
}
