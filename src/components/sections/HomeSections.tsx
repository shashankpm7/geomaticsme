import { motion, AnimatePresence } from 'motion/react';
import { useState, useCallback, useEffect, useRef } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { 
  ArrowRight, 
  Map as MapIcon, 
  Drone, 
  Radio, 
  Zap, 
  ShieldCheck, 
  Clock, 
  Users,
  Compass,
  Layers,
  Settings2,
  ZoomIn,
  ZoomOut,
  X,
  Maximize2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center pt-24 overflow-hidden bg-transparent">
      {/* Background patterns and images */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Large background product image with stronger overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/herobg.png" 
            alt="Technical Background" 
            className="w-full h-full object-cover opacity-40 scale-100"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 dark:from-slate-900/70 via-white/40 dark:via-slate-900/40 to-white dark:to-slate-900 transition-colors duration-300"></div>
        </div>

        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange/20 rounded-full blur-[140px] -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-navy/15 rounded-full blur-[120px] -ml-32 -mb-32"></div>
        
        {/* Technical Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        {/* Floating Geometric Ornaments */}
        <div className="absolute top-1/4 left-10 w-24 h-24 border border-orange/20 rounded-full animate-spin-slow"></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 border-2 border-navy/5 rounded-3xl rotate-12 animate-pulse"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 lg:py-24 flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-orange/10 border border-orange/20 text-orange rounded-full text-xs font-black tracking-widest uppercase mb-10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange"></span>
            </span>
            6+ Years of Undefeated Success
          </div>
          <h1 className="text-6xl lg:text-9xl font-black text-navy dark:text-white leading-[1] mb-8 tracking-tighter">
            Precision <br />
            <span className="text-orange underline decoration-navy/10 decoration-8 underline-offset-[10px]">Solutions.</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 mx-auto max-w-2xl leading-relaxed font-medium">
            Geomatics Middle East: Empowering Oman's infrastructure with high-precision geospatial services and world-class technical engineering.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <a 
              href="https://api.whatsapp.com/send?phone=96871946667" 
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }), 
                "bg-orange hover:bg-navy text-white px-10 py-8 rounded-2xl shadow-2xl shadow-orange/30 transition-all duration-500 scale-105 hover:scale-110 flex items-center justify-center font-bold"
              )}
            >
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <Link 
              to="/projects" 
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }), 
                "px-10 py-8 rounded-2xl border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center justify-center font-bold"
              )}
            >
              Portfolio
            </Link>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-10 md:gap-14 border-t border-slate-200 dark:border-slate-800 pt-10">
            <div className="text-center">
              <div className="text-5xl font-black text-navy dark:text-white">40+</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-[0.2em] mt-2">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-navy dark:text-white">146+</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-[0.2em] mt-2">Clients</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-navy dark:text-white">15+</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-[0.2em] mt-2">Team</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-navy dark:text-white">100+</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-[0.2em] mt-2">Products</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-navy dark:text-white">7+</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-[0.2em] mt-2">Tenders</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const services = [
  {
    title: 'Surveying & Construction',
    icon: Compass,
    image: '/surbg.png',
    desc: 'High-precision land surveying, topographic mapping, and construction layout services for infrastructure projects.',
    color: 'bg-navy/5 text-navy'
  },
  {
    title: 'Telecommunication',
    icon: Radio,
    image: 'https://images.unsplash.com/photo-1544669171-e4b9acc39f75?auto=format&fit=crop&q=80&w=600',
    desc: 'Expert solutions in telecom infrastructure, including fiber optics and network deployment across Oman.',
    color: 'bg-orange/5 text-orange'
  },
  {
    title: 'HDPE Pipe Fusion',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1534398079543-7ae6d016b86a?auto=format&fit=crop&q=80&w=600',
    desc: 'Specialized hydraulic butt fusion welding services for HDPE piping systems in industrial and municipal works.',
    color: 'bg-orange/5 text-orange'
  },
  {
    title: 'Calibration & Service',
    icon: Settings2,
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600',
    desc: 'Professional calibration and maintenance of land surveying instruments to ensure peak accuracy.',
    color: 'bg-navy/5 text-navy'
  }
];

export function AboutAndServices() {
  return (
    <section id="about-and-services" className="py-32 relative overflow-hidden bg-transparent">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581094288338-2314dddb7ec3?auto=format&fit=crop&q=80&w=2000" 
            alt="Surveying Equipment Background" 
            className="w-full h-full object-cover opacity-45"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white dark:from-slate-900 via-white/50 dark:via-slate-900/50 to-white dark:to-slate-900"></div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* About Section Part */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div {...fadeIn}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-1 bg-orange"></div>
              <h2 className="text-sm font-black text-orange uppercase tracking-[.4em]">Our Legacy</h2>
            </div>
            <h3 className="text-5xl font-black text-navy dark:text-white mb-10 tracking-tighter leading-[1.1]">
              The Roadmap to <br className="hidden md:block" />
              <span className="text-orange underline decoration-navy/5 decoration-8 underline-offset-[-2px]">Engineering Excellence.</span>
            </h3>
            <div className="space-y-6 text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium">
              <p>
                GeoMatics Middle East is a group of Al Kiyumi and was well equipped & established in 2017 with a clear vision and road map. Headquartered in Muscat, Sultanate of Oman (Middle East), our primary objective is to <span className="text-navy dark:text-orange font-bold">“Delivering Excellent Concepts”</span> to various market segments like Construction, Utilities Telecom, Energy, Telematics, and Oil & Gas Industries.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12">
               <div className="p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-orange/10 shadow-xl shadow-orange/5">
                 <h4 className="font-black text-navy dark:text-orange text-sm mb-2 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange"></span>
                    Mission
                 </h4>
                 <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">Our mission is to provide high quality and cost effective services to all our clients with a total commitment to satisfy customer needs.</p>
               </div>
               <div className="p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-orange/10 shadow-xl shadow-orange/5">
                 <h4 className="font-black text-navy dark:text-orange text-sm mb-2 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange"></span>
                    Vision
                 </h4>
                 <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">To innovate, collaborate and build extraordinary products and solutons in the field of utility, telecom, oil & gas, renewble energy and building management, thereby making our world a greener place</p>
               </div>
            </div>
          </motion.div>
          
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="relative"
          >
             <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white/50 dark:border-slate-800">
                <img src="/hero1.png" alt="Technical Group" className="w-full h-full object-cover" />
             </div>
             <div className="absolute -bottom-6 -right-6 bg-orange p-8 rounded-3xl shadow-2xl text-white">
                <div className="text-3xl font-black">2017</div>
                <div className="text-[10px] font-black uppercase tracking-widest opacity-80">Established in Muscat</div>
             </div>
          </motion.div>
        </div>

        {/* Services Section Part */}
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="h-[2px] w-8 bg-orange"></div>
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest">Our Expertise</h2>
            <div className="h-[2px] w-8 bg-orange"></div>
          </div>
          <h3 className="text-4xl font-black text-navy dark:text-white mb-6">Precision Engineering Services</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="h-full group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/50 rounded-3xl overflow-hidden relative">
                <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500">
                  <img src={service.image} alt="" className="w-full h-full object-cover" />
                </div>
                <CardContent className="p-6 relative z-10">
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:rotate-6 group-hover:scale-110", service.color)}>
                     <service.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-navy dark:text-white mb-3 group-hover:text-navy dark:group-hover:text-orange transition-colors">{service.title}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-4">
                    {service.desc}
                  </p>
                  <Link to="/contact" className="inline-flex items-center text-xs font-bold text-navy dark:text-orange hover:text-orange dark:hover:text-white transition-colors">
                    Inquire Now <ArrowRight className="ml-1 w-3 h-3" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const points = [
    { title: 'Quality Assurance', desc: 'ISO standard processes and premium equipment selection.', icon: ShieldCheck },
    { title: 'Expert Team', desc: 'Highly skilled engineers and licensed surveyors.', icon: Users },
    { title: 'Fast Delivery', desc: 'Optimized workflows to meet tight project deadlines.', icon: Clock },
    { title: 'Modern Tech', desc: 'Using the latest BIM and GIS software for best results.', icon: Compass },
  ];

  return (
    <section className="py-32 bg-slate-900 text-white overflow-hidden relative border-y border-white/5">
      {/* Advanced Background for WhyChooseUs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-navy/50 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_0.3px,transparent_0.3px)] [background-size:24px_24px] opacity-80"></div>
        <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-orange/20 rounded-full blur-[140px] -translate-y-1/2"></div>
        
        <div className="absolute top-0 right-0 w-[800px] h-full opacity-75">
           <img 
             src="https://images.unsplash.com/photo-1579882392185-581038fbc8c5?auto=format&fit=crop&q=80&w=1200" 
             className="w-full h-full object-cover grayscale brightness-[0.6]" 
             alt="background" 
             referrerPolicy="no-referrer"
           />
           <div className="absolute inset-0 bg-gradient-to-l from-slate-900 via-slate-900/50 to-slate-900"></div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeIn}>
            <h2 className="text-sm font-bold text-orange uppercase tracking-[0.2em] mb-4">Why Us</h2>
            <h3 className="text-4xl font-bold mb-8">When You Look Out For Quality <br /> Products & Services</h3>
            <p className="text-slate-400 mb-12 leading-relaxed max-w-lg">
              GeoMatics Middle East was established with a clear vision: to deliver excellent concepts through rigid quality control and a customer-centric approach. We don't just provide services; we build reliable foundations.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {points.map((point) => (
                <div key={point.title} className="flex flex-col gap-3">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-orange">
                    <point.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-white">{point.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{point.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
             <div className="bg-white/5 border border-white/10 p-10 rounded-[3rem] backdrop-blur-sm">
                <div className="text-orange font-bold text-6xl mb-4 italic leading-none">"</div>
                <p className="text-xl italic text-slate-200 mb-8 leading-relaxed">
                  "Our primary objective is delivering excellent concepts to various industries through specialized knowledge and high-end technology solutions."
                </p>
                <div>
                   <div className="text-white font-bold tracking-wider uppercase text-sm">GEOMATICS MIDDLE EAST</div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ImageCarousel() {
  const images = [
    "/gallery 1 (1).png",
    "/gallery 1 (2).png",
    "/gallery 1 (3).png",
    "/gallery 1 (4).png",
    "/gallery 1 (5).png",
    "/gallery 1 (6).png",
    "/gallery 1 (7).png",
    "/gallery 1 (8).png",
    "/gallery 1 (9).png",
    "/gallery 1 (10).png",
    "/gallery 1 (11).png",
    "/gallery 1 (12).png"
  ];

  return <ScrollingCarousel title="Gallery" images={images} duration={40} />;
}

export function PartnersCarousel() {
  const images = [
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1504917595217-d4dc5f64977a?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1551133990-7988463e264c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1553028602-5da08838d21b?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1464933058529-68285032a931?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1454165833767-02a698d3314c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1556761175-5973bc0f22b8?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800"
  ];

  return <ScrollingCarousel title="Our Strategic Partners" images={images} duration={50} reverse />;
}

export function ClientsCarousel() {
  const images = [
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1522071823991-b96767a1c56f?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1556761175-4b46a572b736?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1520333789090-1afc82db536a?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1507679799987-c7117148539c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&q=80&w=800"
  ];

  return <ScrollingCarousel title="Trusted By Industry Leaders" images={images} duration={45} />;
}

function Lightbox({ image, onClose }: { image: string, onClose: () => void }) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  
  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.5, 5));
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.5, 0.5));

  const handleWheel = (e: React.WheelEvent) => {
    if (e.deltaY < 0) {
      handleZoomIn();
    } else {
      handleZoomOut();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
      onWheel={handleWheel}
    >
      <div className="absolute top-6 right-6 flex items-center gap-3 z-50">
        <div className="flex bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleZoomIn}
            className="rounded-full text-white hover:bg-white/20"
          >
            <ZoomIn className="w-5 h-5" />
          </Button>
          <div className="w-px h-4 bg-white/20 self-center mx-1"></div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleZoomOut}
            className="rounded-full text-white hover:bg-white/20"
          >
            <ZoomOut className="w-5 h-5" />
          </Button>
          <div className="w-px h-4 bg-white/20 self-center mx-1"></div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => { setScale(1); setPosition({ x: 0, y: 0 }); }}
            className="rounded-full text-white hover:bg-white/20"
          >
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>
        <Button 
          variant="outline" 
          size="icon" 
          onClick={onClose}
          className="rounded-full bg-orange border-orange text-white hover:bg-orange/80 shadow-lg shadow-orange/20"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        <motion.div
          drag={scale > 1}
          dragMomentum={false}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => setIsDragging(false)}
          animate={{ 
            scale,
            x: position.x,
            y: position.y
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.5 }}
          className={cn(
            "relative max-w-full max-h-full",
            scale > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-default"
          )}
        >
          <img 
            src={image} 
            alt="Technical Detail" 
            className="max-h-[85vh] w-auto object-contain rounded-lg shadow-2xl pointer-events-none" 
            draggable={false}
          />
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 text-[10px] font-bold uppercase tracking-widest hidden md:block">
        Use mouse wheel to zoom • Drag to pan
      </div>
    </motion.div>
  );
}

function ScrollingCarousel({ title, images, duration = 40, reverse = false }: { title: string, images: string[], duration?: number, reverse?: boolean }) {
  const [isPaused, setIsPaused] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-navy dark:text-white tracking-tighter leading-none">
              {title}
            </h2>
          </motion.div>
        </div>
        
        <div 
          className="flex overflow-hidden group select-none cursor-pointer"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div 
            className={cn(
              "flex whitespace-nowrap gap-6 py-4",
              reverse ? "animate-scroll-right" : "animate-scroll-left"
            )}
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
              '--duration': `${duration}s`
            } as any}
          >
            {/* Double the images for seamless infinite scroll */}
            {[...images, ...images].map((img, idx) => (
              <div 
                key={idx} 
                onClick={() => setSelectedImage(img)}
                className="w-[300px] md:w-[400px] h-[250px] md:h-[300px] shrink-0 rounded-[2rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-lg border border-slate-100 dark:border-slate-800 relative group/card"
              >
                <img src={img} alt="Carousel item" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center justify-center">
                   <div className="p-4 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white translate-y-4 group-hover/card:translate-y-0 transition-transform">
                      <Maximize2 className="w-6 h-6" />
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {selectedImage && (
          <Lightbox 
            image={selectedImage} 
            onClose={() => setSelectedImage(null)} 
          />
        )}
      </AnimatePresence>
    </>
  );
}
