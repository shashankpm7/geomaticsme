import { Navbar, Footer } from '../components/layout/Navigation';
import { Hero, AboutAndServices, WhyChooseUs, ImageCarousel, PartnersCarousel, ClientsCarousel } from '../components/sections/HomeSections';
import { motion } from 'motion/react';
import { Button, buttonVariants } from '@/components/ui/button';
import { ArrowRight, MapPin, Phone, Mail, Calendar, Clock, User, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function HomePage() {
  return (
    <div className="min-h-screen bg-transparent">
      <Hero />
      <AboutAndServices />

      <WhyChooseUs />

      <ImageCarousel />
      <PartnersCarousel />
      <ClientsCarousel />

      {/* Blog Preview */}
      <section className="py-32 bg-white dark:bg-slate-900 relative overflow-hidden transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-sm font-black text-orange uppercase tracking-[.3em] mb-4">Latest Insights</h2>
                <h3 className="text-4xl lg:text-5xl font-bold text-navy dark:text-white tracking-tight">Our Daily Journal</h3>
              </div>
              <Link 
                 to="/blogs" 
                 className={cn(buttonVariants({ variant: "outline" }), "rounded-2xl px-10 py-8 border-slate-200 dark:border-slate-800 text-navy dark:text-orange font-bold hover:bg-orange hover:text-white transition-all")}
              >
                 View All Blogs <ArrowRight className="ml-2 w-5 h-5 font-bold" />
              </Link>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { id: 1, title: "The Future of 3D Laser Scanning in Omani Construction", category: "Technology", date: "May 15", image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=800" },
                { id: 2, title: "Maximizing Accuracy with GNSS RTK Networks", category: "Surveying", date: "May 8", image: "https://images.unsplash.com/photo-1581094481285-ac39527ec5cf?auto=format&fit=crop&q=80&w=800" },
                { id: 3, title: "Critical Infrastructure: The Importance of Utility Mapping", category: "Infrastructure", date: "April 28", image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=800" }
              ].map((blog, idx) => (
                <motion.article 
                  key={blog.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group bg-slate-50 dark:bg-slate-800/50 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 hover:shadow-2xl transition-all duration-500"
                >
                  <div className="h-56 overflow-hidden relative" id={`blog-card-${blog.id}`}>
                    <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-6 left-6">
                      <Badge className="bg-orange text-white border-none px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">{blog.category}</Badge>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-widest mb-4">
                       <Calendar className="w-3 h-3" /> {blog.date}, 2024
                    </div>
                    <h4 className="text-xl font-bold text-navy dark:text-white mb-6 group-hover:text-orange transition-colors line-clamp-2">{blog.title}</h4>
                    <Link to="/blogs" className="inline-flex items-center gap-2 text-navy dark:text-orange font-bold text-sm hover:text-orange transition-colors group/link">
                       Read Article <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.article>
              ))}
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-transparent relative">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none bg-[radial-gradient(#FF7900_2px,transparent_2px)] [background-size:32px_32px]"></div>
        {/* Background product image with overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden px-4 sm:px-6 lg:px-8">
           <div className="w-full h-full rounded-[4rem] relative overflow-hidden">
             <img 
               src="https://images.unsplash.com/photo-1504307651254-35680f3366d4?auto=format&fit=crop&q=80&w=2000" 
               className="w-full h-full object-cover opacity-70" 
               alt=""
             />
             <div className="absolute inset-0 bg-white/15"></div>
           </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="bg-navy rounded-[4rem] p-16 lg:p-24 relative overflow-hidden text-center shadow-3xl shadow-navy/20">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange/20 rounded-full blur-[120px] -mr-48 -mt-48"></div>
              <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/5 rounded-full blur-[80px] -ml-24 -mb-24"></div>
              
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-5xl lg:text-6xl font-black text-white mb-10 leading-tight">Ready to Engineer <br /> Your Next Success?</h2>
                <p className="text-white/70 mb-12 text-xl leading-relaxed">
                  Join the elite group of developers and industries relying on GeoMatics Middle East for precision data and advanced engineering.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-6">
                  <a 
                    href="https://api.whatsapp.com/send?phone=96871946667" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ size: "lg" }), "bg-orange text-white border-none transition-all rounded-2xl px-12 py-8 text-xl font-black hover:scale-110 hover:shadow-2xl hover:shadow-orange/40 flex items-center justify-center")}
                  >
                    Get in Touch
                  </a>
                  <a 
                    href="https://api.whatsapp.com/send?phone=96871946667" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "outline" }), "border-white/20 text-white bg-transparent hover:bg-white/10 rounded-2xl px-12 py-8 text-xl font-bold backdrop-blur-sm flex items-center justify-center")}
                  >
                    Schedule Audit
                  </a>
                </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}

export function ProjectsPage() {
  return (
    <div className="pt-24 min-h-screen relative bg-transparent">
      {/* Background product watermark */}
      <div className="absolute top-0 right-0 w-full h-[800px] opacity-[0.4] pointer-events-none overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover" 
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-l from-white dark:from-slate-900 via-transparent to-white dark:to-slate-900"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white dark:from-slate-900 via-transparent to-white dark:to-slate-900"></div>
      </div>
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-orange/5 to-transparent -z-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange/10 text-orange rounded-full text-[10px] font-black tracking-widest uppercase mb-8">
           <span className="w-1.5 h-1.5 rounded-full bg-orange"></span>
           Global Portfolio
        </div>
        <h1 className="text-6xl font-black mb-8 text-navy dark:text-white tracking-tighter">Precision <span className="text-orange">Projects.</span></h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-20">
           Discover how Geomatics Middle East is transforming Omani infrastructure through precision and expertise across hundreds of successful deployments.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
           {[1, 2, 3, 4, 5, 6].map((i) => (
             <div key={i} className="group rounded-[2.5rem] overflow-hidden bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="h-64 overflow-hidden relative">
                   <img src={`https://images.unsplash.com/photo-1541888941294-d1066063464a?q=80&w=800&auto=format&fit=crop&sig=${i}`} alt="Project" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                   <div className="absolute top-6 left-6">
                      <Badge className="bg-orange/90 backdrop-blur-sm text-white border-none px-4 py-1.5 text-xs font-bold rounded-full">Infrastructure</Badge>
                   </div>
                </div>
                <div className="p-8">
                   <h4 className="text-xl font-bold text-navy mb-3 group-hover:text-navy transition-colors">Development Phase {i} - Muscat Metro</h4>
                   <p className="text-slate-500 text-sm mb-6 line-clamp-2">
                     Comprehensive topographic survey and utility mapping for the proposed transit corridor, utilizing RTK GPS and GPR technologies.
                   </p>
                   <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Completed 2023</span>
                      <Link 
                        to="/contact" 
                        className="text-navy hover:text-orange font-bold text-sm flex items-center gap-1 transition-colors"
                      >
                        Details <ArrowRight className="ml-1 w-4 h-4" />
                      </Link>
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}

export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Surveying', 'Telecommunication', 'Utility Detection', 'Industrial'];

  const products = [
    {
      id: 1,
      name: 'Leica FlexLine TS07',
      brand: 'Leica Geosystems',
      category: 'Surveying',
      description: 'The manual total station for mid-to-high accuracy surveying and stakeout tasks.',
      image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=800',
      specs: ['PinPoint R500/R1000', 'Mobile connectivity', 'AutoHeight module']
    },
    {
      id: 2,
      name: 'Leica GS18 T GNSS',
      brand: 'Leica Geosystems',
      category: 'Surveying',
      description: 'The fastest GNSS RTK rover with calibration-free tilt compensation.',
      image: 'https://images.unsplash.com/photo-1581094481285-ac39527ec5cf?auto=format&fit=crop&q=80&w=800',
      specs: ['Calibration-free', 'Immune to magnetic interference', 'Highest measurement quality']
    },
    {
      id: 3,
      name: 'RD8200 Precision Locator',
      brand: 'Radiodetection',
      category: 'Utility Detection',
      description: 'Advanced precision cable and pipe locator for utility performance.',
      image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=800',
      specs: ['High performance GNSS', 'Survey-grade data', 'Locate in difficult environments']
    },
    {
      id: 4,
      name: '1205CXB TDR Analyzer',
      brand: 'Radiodetection',
      category: 'Telecommunication',
      description: 'Metallic cable fault locator using Time Domain Reflectometry.',
      image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64926?auto=format&fit=crop&q=80&w=800',
      specs: ['Ultra-clean waveforms', 'Large color display', 'USB connectivity']
    },
    {
      id: 5,
      name: 'Techno AC ATP-434N',
      brand: 'Techno AC',
      category: 'Utility Detection',
      description: 'Professional water leak detector with acoustic and visual indicators.',
      image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ec3?auto=format&fit=crop&q=80&w=800',
      specs: ['Noise suppression', 'High sensitivity', 'Digital filtering']
    },
    {
      id: 6,
      name: 'Butt Fusion Machine 630mm',
      brand: 'Industrial',
      category: 'Industrial',
      description: 'Hydraulic butt fusion welding machine for HDPE pipes up to 630mm.',
      image: 'https://images.unsplash.com/photo-1503387762-592dea58ef21?auto=format&fit=crop&q=80&w=800',
      specs: ['Dual pressure system', 'Sturdy structure', 'High precision heating plate']
    },
    {
      id: 7,
      name: 'Handheld Laser Welder',
      brand: 'Industrial',
      category: 'Industrial',
      description: 'Portable handheld laser welding machine with air cooling technology.',
      image: 'https://images.unsplash.com/photo-1579882392185-581038fbc8c5?auto=format&fit=crop&q=80&w=800',
      specs: ['Compact design', 'Air cooled', 'Easy to operate']
    },
    {
      id: 8,
      name: 'Leica RTC360',
      brand: 'Leica Geosystems',
      category: 'Surveying',
      description: 'Fast, agile and precise 3D laser scanner for reality capture.',
      image: 'https://images.unsplash.com/photo-1579389083078-4e7018379f7e?auto=format&fit=crop&q=80&w=800',
      specs: ['2 million points/sec', 'Double scans for HDR', 'In-field registration']
    }
  ];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Products Hero */}
      <div className="bg-navy py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,var(--color-orange)_0%,transparent_100%)]"></div>
        <div className="absolute top-0 right-0 w-[600px] h-full opacity-30 pointer-events-none">
           <img src="https://images.unsplash.com/photo-1581094481359-00ef1210878e?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-6 bg-orange border-none text-white font-black uppercase tracking-[0.3em] px-4 py-1.5 text-[10px]">Premium Inventory</Badge>
              <h1 className="text-6xl font-black mb-8 tracking-tighter leading-tight">Precision <br /><span className="text-orange">Equipment Sales.</span></h1>
              <p className="text-white/70 max-w-2xl text-xl leading-relaxed font-medium">
                Genuine instruments from global leaders like Leica Geosystems and Radiodetection. Authorized partner for the Sultanate of Oman.
              </p>
            </div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="absolute inset-0 bg-orange/20 blur-[100px] rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=1200" 
                alt="Leica Surveying Equipment" 
                className="w-full h-auto relative z-10 mix-blend-lighten drop-shadow-[0_35px_35px_rgba(255,255,255,0.15)]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-slate-50 border-b border-slate-100 py-6 sticky top-[108px] z-40 backdrop-blur-md bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-wrap gap-4 items-center">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest mr-4">Filter By</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-8 py-3 rounded-full text-sm font-bold transition-all border",
                    activeCategory === cat 
                      ? "bg-navy text-white border-navy shadow-lg shadow-navy/20" 
                      : "bg-white text-slate-600 border-slate-200 hover:border-orange hover:text-orange"
                  )}
                >
                  {cat}
                </button>
              ))}
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        {/* Background Watermark */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] pointer-events-none -z-10">
            <img src="https://geomaticsme.com/wp-content/uploads/2023/12/GEOMATICS-LOGO_page-0001.jpg" className="w-full h-full object-contain filter grayscale invert" alt="" />
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group bg-white rounded-[3rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-navy/5 transition-all duration-500 flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                   <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      referrerPolicy="no-referrer"
                   />
                   <div className="absolute top-6 right-6">
                      <Badge className="bg-white/90 backdrop-blur-md text-navy border-none px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-full">{product.brand}</Badge>
                   </div>
                   <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                
                <div className="p-10 flex-grow flex flex-col">
                   <div className="flex items-center gap-3 mb-4">
                      <div className="w-2 h-2 rounded-full bg-orange animate-pulse"></div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{product.category}</span>
                   </div>
                   <h3 className="text-2xl font-bold text-navy mb-4 group-hover:text-orange transition-colors">{product.name}</h3>
                   <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow font-medium">
                      {product.description}
                   </p>
                   
                   <div className="space-y-3 mb-10">
                      {product.specs.map((spec, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-2">
                           <div className="w-1.5 h-1.5 rounded-full bg-slate-200 mt-1.5 shrink-0"></div>
                           <span className="text-xs text-slate-600 font-medium">{spec}</span>
                        </div>
                      ))}
                   </div>
                   
                   <a 
                      href={`https://api.whatsapp.com/send?phone=96871946667&text=I am interested in ${product.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-full py-5 rounded-2xl bg-slate-50 text-navy font-bold hover:bg-orange hover:text-white transition-all group/btn"
                   >
                      Request Quotation <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                   </a>
                </div>
              </motion.div>
            ))}
         </div>

         {filteredProducts.length === 0 && (
           <div className="text-center py-40">
              <h3 className="text-2xl font-bold text-slate-400">No products found in this category.</h3>
           </div>
         )}
      </div>

      {/* Trust Banner */}
      <section className="py-24 bg-slate-50 overflow-hidden relative">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
               <h3 className="text-sm font-black text-orange uppercase tracking-[.3em] mb-4">Our Technology Partners</h3>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-16 md:gap-32 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
               {['Leica Geosystems', 'Radiodetection', 'Techno AC', 'GeoSLAM'].map(brand => (
                 <span key={brand} className="text-2xl font-black text-navy/40 tracking-tighter">{brand}</span>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `*New Inquiry from Website*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Subject:* ${formData.subject}%0A*Message:* ${formData.message}`;
    window.open(`https://api.whatsapp.com/send?phone=96871946667&text=${text}`, '_blank');
  };

  return (
    <div className="pt-32 min-h-screen relative overflow-hidden bg-transparent">
      {/* Contact background product - Leica/Technical Drawing */}
      <div className="absolute inset-0 opacity-[0.35] pointer-events-none grayscale brightness-75 contrast-125">
        <img 
          src="https://images.unsplash.com/photo-1544669171-e4b9acc39f75?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover" 
          alt=""
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-white/5"></div>
      </div>
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange/5 rounded-full blur-[140px] pointer-events-none -mr-48 -mt-48"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
               <h2 className="text-sm font-bold text-orange uppercase tracking-[0.2em] mb-4">Contact Us</h2>
               <h3 className="text-5xl font-bold text-navy mb-10 leading-[1.1]">Let's Build the <br /> Future Together.</h3>
               
               <div className="space-y-8 mb-12">
                  <div className="flex gap-6 group">
                     <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-navy group-hover:bg-navy group-hover:text-white transition-all shadow-sm">
                        <MapPin className="w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="font-bold text-navy mb-1 uppercase tracking-tighter text-xs">Our Office</h4>
                        <p className="text-slate-500 max-w-[200px]">P.O. Box 62, P.C 118, Sultanate of Oman</p>
                     </div>
                  </div>
                  
                  <div className="flex gap-6 group">
                     <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-navy group-hover:bg-navy group-hover:text-white transition-all shadow-sm">
                        <Phone className="w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="font-bold text-navy mb-1 uppercase tracking-tighter text-xs">Call Us</h4>
                        <p className="text-slate-500 font-medium">+968 22571444</p>
                        <p className="text-slate-500 text-sm">+968 99346640</p>
                     </div>
                  </div>

                  <div className="flex gap-6 group">
                     <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-navy group-hover:bg-navy group-hover:text-white transition-all shadow-sm">
                        <Mail className="w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="font-bold text-navy mb-1 uppercase tracking-tighter text-xs">Email Us</h4>
                        <p className="text-slate-500 font-medium">sales@geomaticsme.com</p>
                     </div>
                  </div>
               </div>

               <div className="w-full h-80 bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-inner grayscale opacity-60 border border-orange/10">
                 {/* Map Placeholder */}
                 <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-4">
                    <MapPin className="w-12 h-12 text-orange/40" />
                    <span className="font-bold uppercase tracking-widest text-xs">Geomatics HQ - Muscat</span>
                 </div>
               </div>
            </div>

            <div className="bg-white p-12 lg:p-16 rounded-[3.5rem] shadow-2xl shadow-navy/5 border border-slate-100 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-orange/5 rounded-full blur-[60px] pointer-events-none -mr-32 -mt-32"></div>
               <div className="absolute bottom-0 left-0 w-32 h-32 bg-navy/5 rounded-full blur-[40px] pointer-events-none -ml-16 -mb-16"></div>
               
               <h4 className="text-3xl font-black text-navy mb-2">Connect With Us</h4>
               <p className="text-slate-500 mb-12 text-base font-medium">Experience precision. Experience Geomatics.</p>

               <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                  <div className="grid grid-cols-2 gap-8">
                     <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Full Name</label>
                        <input 
                          type="text" 
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-8 py-5 bg-slate-50/50 border border-slate-100 rounded-3xl focus:ring-4 focus:ring-orange/10 focus:border-orange focus:bg-white transition-all outline-none text-navy font-semibold" 
                          placeholder="John Doe" 
                        />
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Email Address</label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-8 py-5 bg-slate-50/50 border border-slate-100 rounded-3xl focus:ring-4 focus:ring-orange/10 focus:border-orange focus:bg-white transition-all outline-none text-navy font-semibold" 
                          placeholder="john@geomatics.com" 
                        />
                     </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Project Subject</label>
                    <input 
                      type="text" 
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-8 py-5 bg-slate-50/50 border border-slate-100 rounded-3xl focus:ring-4 focus:ring-orange/10 focus:border-orange focus:bg-white transition-all outline-none text-navy font-semibold" 
                      placeholder="Technical Inquiry" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Project Details</label>
                    <textarea 
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-8 py-5 bg-slate-50/50 border border-slate-100 rounded-3xl focus:ring-4 focus:ring-orange/10 focus:border-orange focus:bg-white transition-all outline-none min-h-[160px] text-navy font-semibold" 
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>
                  <Button type="submit" className="w-full py-10 rounded-3xl bg-orange hover:bg-navy text-white text-xl font-black shadow-2xl shadow-orange/30 transition-all duration-500 group">
                    Send Inquiry <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                  </Button>
               </form>
            </div>
         </div>
      </div>
    </div>
  );
}

export function BlogPage() {
  const blogs = [
    {
      id: 1,
      title: "The Future of 3D Laser Scanning in Omani Construction",
      excerpt: "How reality capture technology like the Leica RTC360 is streamlining monumental projects across the Sultanate.",
      date: "May 15, 2024",
      author: "Technical Team",
      readTime: "6 min read",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      title: "Maximizing Accuracy with GNSS RTK Networks",
      excerpt: "A deep dive into how real-time kinematic positioning is transforming land surveying precision in challenging terrains.",
      date: "May 8, 2024",
      author: "Engineering Dept",
      readTime: "5 min read",
      category: "Surveying",
      image: "https://images.unsplash.com/photo-1581094481285-ac39527ec5cf?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      title: "Critical Infrastructure: The Importance of Utility Mapping",
      excerpt: "Preventing utility strikes through advanced GPR scanning and precision detection methods for urban development.",
      date: "April 28, 2024",
      author: "Solutions Expert",
      readTime: "8 min read",
      category: "Infrastructure",
      image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 4,
      title: "Drone Volumetrics: Efficient Stockpile Management",
      excerpt: "How aerial photogrammetry is saving industrial firms thousands in inventory management and safety costs.",
      date: "April 15, 2024",
      author: "Aerial Services",
      readTime: "4 min read",
      category: "Drones",
      image: "https://images.unsplash.com/photo-1508615070457-7baeba4003ab?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="pt-24 min-h-screen relative bg-white overflow-hidden">
      {/* Decorative background product image */}
      <div className="absolute top-0 right-0 w-full h-[600px] opacity-5 pointer-events-none grayscale brightness-50">
        <img 
          src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover" 
          alt=""
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 text-center">
         <Badge className="mb-6 bg-orange/10 text-orange border-none px-4 py-1.5 font-black uppercase tracking-[0.3em] text-[10px]">News & Insights</Badge>
         <h1 className="text-6xl font-black text-navy mb-8 tracking-tighter">Blogs & <span className="text-orange">Articles.</span></h1>
         <p className="text-slate-500 max-w-2xl mx-auto mb-20 text-lg">
           Latest innovations, technical case studies, and industry updates from the leaders in geospatial engineering in the Middle East.
         </p>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
            {blogs.map((blog, idx) => (
              <motion.article 
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col md:flex-row gap-8 bg-slate-50 p-6 rounded-[2.5rem] border border-transparent hover:border-orange/20 hover:bg-white hover:shadow-2xl hover:shadow-orange/5 transition-all duration-500"
              >
                <div className="w-full md:w-64 h-64 shrink-0 rounded-3xl overflow-hidden shadow-lg border border-white">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="flex flex-col justify-center py-4">
                  <div className="flex items-center gap-4 mb-4">
                    <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest text-orange border-orange/30 rounded-full">{blog.category}</Badge>
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                       <Clock className="w-3 h-3" /> {blog.readTime}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-navy mb-4 group-hover:text-orange transition-colors leading-tight">
                    {blog.title}
                  </h3>
                  <p className="text-slate-500 text-sm mb-8 line-clamp-2 leading-relaxed">
                    {blog.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-orange/10 flex items-center justify-center text-orange">
                          <User className="w-4 h-4" />
                       </div>
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">By {blog.author}</span>
                    </div>
                    <Link to="/contact" className="p-3 bg-white rounded-2xl text-navy hover:bg-orange hover:text-white transition-all shadow-sm group/btn">
                       <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
         </div>
      </div>

      {/* Featured Insight / Newsletter */}
      <section className="py-24 bg-navy relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,var(--color-orange)_0%,transparent_50%)] opacity-10"></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="bg-white/5 backdrop-blur-md rounded-[4rem] p-12 lg:p-20 border border-white/10 flex flex-col lg:flex-row items-center gap-12">
               <div className="flex-1 text-left">
                  <h2 className="text-4xl font-bold text-white mb-6 tracking-tight">Stay ahead of the curve.</h2>
                  <p className="text-white/60 text-lg leading-relaxed max-w-xl">
                    Subscribe to our technical newsletter to receive the latest case studies, product launches, and geospatial insights directly in your inbox.
                  </p>
               </div>
               <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                  <input 
                    type="email" 
                    placeholder="Engineering Email" 
                    className="px-10 py-6 bg-white/10 border border-white/20 rounded-3xl text-white outline-none focus:border-orange transition-all min-w-[320px]"
                  />
                  <Button className="px-12 py-6 h-auto rounded-3xl bg-orange hover:bg-white hover:text-navy text-white font-black text-lg transition-all shadow-xl shadow-orange/20">
                    Subscribe
                  </Button>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}


