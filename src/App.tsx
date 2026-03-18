/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Instagram, 
  Facebook, 
  MessageCircle, 
  ChevronRight, 
  Star, 
  Menu, 
  X,
  Calendar,
  Sparkles,
  Heart,
  Flower2,
  Scissors,
  Palette,
  Wind
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  {
    title: "Tratamientos Faciales",
    description: "Limpieza profunda, hidratación y rejuvenecimiento facial con productos premium. Restaura el brillo natural de tu piel.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800",
    icon: <Sparkles className="w-6 h-6 text-spa-gold" />
  },
  {
    title: "Masajes Corporales",
    description: "Masajes relajantes y terapéuticos que alivian el estrés y la tensión muscular. Técnicas tailandesas, suecas y de piedras calientes.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
    icon: <Heart className="w-6 h-6 text-spa-gold" />
  },
  {
    title: "Tratamientos Corporales",
    description: "Exfoliaciones, envolturas y tratamientos reductivos que moldean y suavizan tu figura. Resultados visibles desde la primera sesión.",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
    icon: <Flower2 className="w-6 h-6 text-spa-gold" />
  },
  {
    title: "Depilación Profesional",
    description: "Servicio de depilación con cera de alta calidad y técnicas avanzadas para resultados duraderos y piel suave. Ambiente 100% higiénico.",
    image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800",
    icon: <Scissors className="w-6 h-6 text-spa-gold" />
  },
  {
    title: "Manicure y Pedicure",
    description: "Cuidado completo de manos y pies con uñas de gel, acrílico y manicure clásico. Tus manos y pies lucirán perfectos.",
    image: "https://images.unsplash.com/photo-1604654894610-df490682160c?auto=format&fit=crop&q=80&w=800",
    icon: <Palette className="w-6 h-6 text-spa-gold" />
  },
  {
    title: "Spa de Relajación",
    description: "Ritual completo de bienestar con aromaterapia, meditación guiada y tratamientos holísticos. Una experiencia sensorial única.",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
    icon: <Wind className="w-6 h-6 text-spa-gold" />
  }
];

const TESTIMONIALS = [
  {
    name: "Sofía Martínez",
    date: "Marzo 2026",
    text: "Increíble experiencia. Mi piel nunca había lucido tan radiante. El personal es sumamente profesional y el ambiente del spa es precioso. Definitivamente volveré.",
    rating: 5,
    service: "Tratamiento Facial Rejuvenecedor"
  },
  {
    name: "Karen López",
    date: "Febrero 2026",
    text: "El mejor masaje que he recibido en Reynosa. Salí completamente renovada y sin el estrés de la semana. ¡Muy recomendable!",
    rating: 5,
    service: "Masaje Corporal Relajante"
  },
  {
    name: "Daniela Ramos",
    date: "Marzo 2026",
    text: "Excelente servicio, muy detallistas y puntuales. El lugar es muy limpio y elegante. Me encantó el resultado de mis uñas, quedaron perfectas.",
    rating: 5,
    service: "Manicure y Pedicure Premium"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Acerca de', href: '#acerca' },
    { name: 'Ubicación', href: '#ubicacion' },
    { name: 'Opiniones', href: '#opiniones' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-spa-gold rounded-full flex items-center justify-center text-white font-serif text-xl">
              S
            </div>
            <span className={`text-xl font-serif font-bold tracking-tight ${scrolled ? 'text-spa-dark' : 'text-white'}`}>
              Aesthetic Body Spa
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-spa-gold ${scrolled ? 'text-spa-dark' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-spa-gold hover:bg-spa-gold-dark text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 shadow-lg shadow-spa-gold/20">
              <Calendar className="w-4 h-4" />
              Agenda tu Cita
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className={scrolled ? 'text-spa-dark' : 'text-white'} />
            ) : (
              <Menu className={scrolled ? 'text-spa-dark' : 'text-white'} />
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white border-b border-black/5 p-4 md:hidden flex flex-col gap-4 shadow-xl"
            >
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-spa-dark text-lg font-medium py-2 border-b border-black/5 last:border-0"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-spa-gold text-white w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5" />
                Agenda tu Cita
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-spa-gold font-medium tracking-[0.3em] uppercase mb-6"
          >
            Reynosa, Tamaulipas · México
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-8xl font-serif mb-4 leading-tight"
          >
            Realza tu <br />
            <span className="italic text-spa-gold">Belleza Natural</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-light leading-relaxed"
          >
            Tratamientos estéticos profesionales diseñados para renovar tu cuerpo, revitalizar tu piel y elevar tu bienestar.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto bg-spa-gold hover:bg-spa-gold-dark text-white px-10 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-xl shadow-spa-gold/30">
              <Calendar className="w-5 h-5" />
              AGENDA TU CITA
            </button>
            <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5" />
              VER SERVICIOS
            </button>
          </motion.div>

          {/* Stats */}
          <div className="mt-12 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-serif text-spa-gold mb-1">10+</p>
              <p className="text-[10px] md:text-xs uppercase tracking-widest text-white/60">Años de Experiencia</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-serif text-spa-gold mb-1">5K+</p>
              <p className="text-[10px] md:text-xs uppercase tracking-widest text-white/60">Clientes Felices</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-serif text-spa-gold mb-1">20+</p>
              <p className="text-[10px] md:text-xs uppercase tracking-widest text-white/60">Tratamientos</p>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Descubrir</span>
          <ChevronRight className="w-4 h-4 rotate-90" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-spa-gold font-semibold tracking-[0.2em] uppercase mb-4">Lo que ofrecemos</p>
          <h2 className="text-5xl md:text-6xl font-serif mb-6">Nuestros Servicios</h2>
          <p className="text-gray-500 max-w-2xl mx-auto mb-16 text-lg">
            Cada tratamiento está diseñado para realzar tu belleza natural y brindarte una experiencia de bienestar inigualable con productos de alta calidad.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="service-card group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                    {service.icon}
                  </div>
                </div>
                <div className="p-8 text-left">
                  <h3 className="text-2xl font-serif mb-3 group-hover:text-spa-gold transition-colors">{service.title}</h3>
                  <p className="text-gray-500 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <button className="text-spa-gold font-bold flex items-center gap-2 hover:gap-3 transition-all">
                    Saber más <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="acerca" className="py-24 bg-spa-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=1000" 
                  alt="Spa Interior"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-spa-gold text-spa-gold" />
                  ))}
                </div>
                <p className="text-3xl font-serif mb-1">5.0</p>
                <p className="text-sm text-gray-500">+500 reseñas verificadas</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">
                Bienestar y Belleza <br />
                <span className="italic text-spa-gold">en Reynosa</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                En <span className="font-bold">Aesthetic Body Spa</span>, creemos que la belleza auténtica nace del bienestar interior. Somos un espacio diseñado para que te desconectes del mundo y te entregues a una experiencia de cuidado personal inigualable en el corazón de Reynosa, Tamaulipas.
              </p>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Nuestro equipo de especialistas combina técnicas modernas con ingredientes naturales de alta calidad para ofrecerte tratamientos estéticos personalizados. Cada visita es un ritual de renovación pensado para ti.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-spa-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-spa-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">10+ Años de Experiencia</h4>
                    <p className="text-gray-500">Especialistas certificados en estética avanzada.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-spa-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-spa-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Productos Premium</h4>
                    <p className="text-gray-500">Marcas internacionales de alta calidad.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-spa-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Flower2 className="w-6 h-6 text-spa-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Equipo Profesional</h4>
                    <p className="text-gray-500">Personal capacitado y en constante actualización.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-spa-gold font-semibold tracking-[0.2em] uppercase mb-4">Galería</p>
          <h2 className="text-5xl md:text-6xl font-serif mb-16">Nuestro Espacio</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 h-auto md:h-[600px]">
            <div className="sm:col-span-2 sm:row-span-2 h-64 sm:h-auto rounded-3xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000" alt="Spa 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="h-48 sm:h-auto rounded-3xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=600" alt="Spa 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="h-48 sm:h-auto rounded-3xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1591343395582-99bf4eb46a44?auto=format&fit=crop&q=80&w=600" alt="Spa 3" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="sm:col-span-2 h-48 sm:h-auto rounded-3xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1000" alt="Spa 4" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="ubicacion" className="py-24 bg-spa-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-spa-gold font-semibold tracking-[0.2em] uppercase mb-4">Encuéntranos</p>
            <h2 className="text-5xl md:text-6xl font-serif mb-6">Nuestra Ubicación</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">Visítanos en el corazón de Reynosa, Tamaulipas. Estamos listos para recibirte.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-black/5 flex items-start gap-4">
              <div className="w-12 h-12 bg-spa-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-spa-gold" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2 uppercase tracking-widest text-spa-gold">Dirección</h4>
                <p className="text-gray-600">Colonia 88660<br />Reynosa, Tamaulipas, México<br />Código: 3P94+X2</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-black/5 flex items-start gap-4">
              <div className="w-12 h-12 bg-spa-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-spa-gold" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2 uppercase tracking-widest text-spa-gold">Teléfono</h4>
                <p className="text-gray-600">899 422 5325<br />Llámanos directamente<br />o escríbenos por WhatsApp</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-black/5 flex items-start gap-4">
              <div className="w-12 h-12 bg-spa-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-spa-gold" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2 uppercase tracking-widest text-spa-gold">Horario</h4>
                <p className="text-gray-600">Lunes – Viernes: 9 AM – 8 PM<br />Sábado: 9 AM – 6 PM<br />Domingo: Cerrado</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden h-[450px] shadow-xl border border-black/10">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57314.15655486981!2d-98.3312!3d26.0494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x866503e4176093f7%3A0x198c56a47c737f5b!2sReynosa%2C%20Tamps.!5e0!3m2!1ses-419!2smx!4v1710720000000!5m2!1ses-419!2smx" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="opiniones" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-spa-gold font-semibold tracking-[0.2em] uppercase mb-4">Testimonios</p>
          <h2 className="text-5xl md:text-6xl font-serif mb-4">Lo que Dicen Nuestros Clientes</h2>
          <div className="flex items-center justify-center gap-2 mb-16">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-spa-gold text-spa-gold" />
              ))}
            </div>
            <span className="text-gray-500 font-medium">5.0 · +500 reseñas</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="testimonial-card text-left flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-spa-gold/10 rounded-full flex items-center justify-center text-spa-gold font-bold">
                        {t.name[0]}
                      </div>
                      <div>
                        <h4 className="font-bold">{t.name}</h4>
                        <p className="text-xs text-gray-400">{t.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-spa-gold text-spa-gold" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 italic mb-6 leading-relaxed">"{t.text}"</p>
                </div>
                <p className="text-xs font-bold text-spa-gold uppercase tracking-widest">{t.service}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 bg-spa-cream p-12 rounded-3xl border border-spa-gold/20 inline-block">
            <h3 className="text-3xl font-serif mb-4">Deja tu Reseña</h3>
            <p className="text-gray-500 mb-8">Tu opinión nos ayuda a mejorar</p>
            <button className="bg-white border-2 border-spa-gold text-spa-gold hover:bg-spa-gold hover:text-white px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2 mx-auto">
              <Star className="w-5 h-5" />
              Escribir una Reseña
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-spa-dark/90 z-0" />
        <img 
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1920" 
          alt="Contact Background"
          className="absolute inset-0 w-full h-full object-cover opacity-20 z-[-1]"
          referrerPolicy="no-referrer"
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 text-white">
            <p className="text-spa-gold font-semibold tracking-[0.2em] uppercase mb-4">Contáctanos</p>
            <h2 className="text-5xl md:text-6xl font-serif mb-6">Agenda tu Experiencia</h2>
            <p className="text-white/70 max-w-2xl mx-auto text-lg">Reserva tu tratamiento estético o contáctanos directamente. ¡Estamos listos para atenderte!</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 bg-[#25D366] hover:bg-[#20ba5a] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl transition-all">
                  <MessageCircle className="w-6 h-6" />
                  ENVIAR MENSAJE POR WHATSAPP
                </button>
                <button className="flex-1 bg-spa-gold hover:bg-spa-gold-dark text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl transition-all">
                  <Phone className="w-6 h-6" />
                  LLAMAR: 899 422 5325
                </button>
              </div>

              <div className="bg-white p-10 rounded-3xl shadow-2xl">
                <h3 className="text-3xl font-serif mb-8 text-spa-dark text-center">Formulario de Contacto</h3>
                <form className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Nombre Completo</label>
                    <input type="text" placeholder="Tu nombre" className="w-full bg-spa-cream border-0 p-4 rounded-xl focus:ring-2 focus:ring-spa-gold outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Teléfono</label>
                    <input type="tel" placeholder="Tu número de teléfono" className="w-full bg-spa-cream border-0 p-4 rounded-xl focus:ring-2 focus:ring-spa-gold outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Servicio de Interés</label>
                    <select className="w-full bg-spa-cream border-0 p-4 rounded-xl focus:ring-2 focus:ring-spa-gold outline-none appearance-none">
                      <option>Selecciona un servicio</option>
                      <option>Tratamientos Faciales</option>
                      <option>Masajes Corporales</option>
                      <option>Tratamientos Corporales</option>
                      <option>Depilación Profesional</option>
                      <option>Manicure y Pedicure</option>
                      <option>Spa de Relajación</option>
                    </select>
                  </div>
                  <button className="w-full bg-spa-gold hover:bg-spa-gold-dark text-white py-4 rounded-xl font-bold text-lg shadow-lg transition-all uppercase tracking-widest">
                    Enviar Solicitud
                  </button>
                </form>
              </div>
            </div>

            <div className="hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800" 
                alt="Spa Relax"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-spa-cream py-20 border-t border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-spa-gold rounded-full flex items-center justify-center text-white font-serif text-xl">
                  S
                </div>
                <span className="text-xl font-serif font-bold tracking-tight text-spa-dark">
                  Aesthetic Body Spa
                </span>
              </div>
              <p className="text-gray-500 leading-relaxed">
                Tu espacio de bienestar y belleza en Reynosa. Tratamientos estéticos profesionales para realzar tu belleza natural.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-spa-gold shadow-sm hover:bg-spa-gold hover:text-white transition-all border border-black/5">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-spa-gold shadow-sm hover:bg-spa-gold hover:text-white transition-all border border-black/5">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-spa-gold shadow-sm hover:bg-spa-gold hover:text-white transition-all border border-black/5">
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-spa-dark mb-8">Navegación</h4>
              <ul className="space-y-4">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-gray-500 hover:text-spa-gold transition-colors flex items-center gap-2">
                      <ChevronRight className="w-3 h-3" /> {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-spa-dark mb-8">Servicios</h4>
              <ul className="space-y-4">
                {SERVICES.map(service => (
                  <li key={service.title}>
                    <a href="#servicios" className="text-gray-500 hover:text-spa-gold transition-colors flex items-center gap-2">
                      <ChevronRight className="w-3 h-3" /> {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-spa-dark mb-8">Contacto</h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-spa-gold flex-shrink-0" />
                  <span className="text-gray-500 text-sm">Colonia 88660, Reynosa, Tamaulipas, México</span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-spa-gold flex-shrink-0" />
                  <span className="text-gray-500 text-sm">899 422 5325</span>
                </li>
                <li className="flex items-center gap-4">
                  <MessageCircle className="w-5 h-5 text-spa-gold flex-shrink-0" />
                  <span className="text-gray-500 text-sm">WhatsApp</span>
                </li>
                <li className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-spa-gold flex-shrink-0" />
                  <span className="text-gray-500 text-sm">Lun – Vie: 9 AM – 8 PM<br />Sáb: 9 AM – 6 PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-black/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-gray-400 text-sm">
              © 2026 Aesthetic Body Spa · Reynosa, Tamaulipas, México. Todos los derechos reservados.
            </p>
            <p className="text-gray-400 text-sm">
              Spa en Reynosa · Tratamientos Estéticos
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
        <button className="w-14 h-14 bg-spa-gold text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform">
          <Phone className="w-6 h-6" />
        </button>
        <button className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform">
          <MessageCircle className="w-7 h-7" />
        </button>
      </div>
    </div>
  );
}
