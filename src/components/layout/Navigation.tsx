import { Link } from 'react-router-dom';
import { Button, buttonVariants } from '@/components/ui/button';
import { 
  NavigationMenu, 
  NavigationMenuContent, 
  NavigationMenuItem, 
  NavigationMenuLink, 
  NavigationMenuList, 
  NavigationMenuTrigger,
  navigationMenuTriggerStyle
} from '@/components/ui/navigation-menu';
import { Menu, X, Phone, Mail, MapPin, Sun, Moon, Compass, Waves, Plane, Layers, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useTheme } from '../ThemeProvider';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Projects', path: '/projects' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const productItems = [
    { name: 'Surveying Equipment', desc: 'Total Stations, GNSS, Leveling & Lasers', icon: Compass, path: '/products?cat=surveying', color: 'text-orange bg-orange/10' },
    { name: 'Marine & Hydrographic', desc: 'Sonar, Echo Sounders, Underwater ROVs', icon: Waves, path: '/products?cat=marine', color: 'text-blue-500 bg-blue-500/10' },
    { name: 'UAV & Aerial Mapping', desc: 'Professional Drones, LiDAR & Sensors', icon: Plane, path: '/products?cat=uav', color: 'text-purple-500 bg-purple-500/10' },
    { name: 'GPR & Utility Detection', desc: 'Subsurface Radar & Pipe Location Tools', icon: Layers, path: '/products?cat=utility', color: 'text-emerald-500 bg-emerald-500/10' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="bg-orange text-white py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em]">
          <div className="flex gap-6">
            <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> +968 22571444</span>
            <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> sales@geomaticsme.com</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Member of Al Kiyumi Group</span>
          </div>
        </div>
      </div>
      
      <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/60 shadow-sm transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center">
            <div className="flex-1 flex items-center">
              <Link to="/" className="hover:opacity-90 transition-opacity">
                <img src="/GEOMATICS LOGO_page-0001.jpg" alt="Geomatics Middle East" className="h-14 w-auto transition-all" />
              </Link>
            </div>

            {/* Desktop Navigation - Centered */}
            <div className="hidden md:flex flex-none justify-center">
              <NavigationMenu>
                <NavigationMenuList>
                  {navItems.map((item) => {
                    if (item.name === 'Products') {
                      return (
                        <NavigationMenuItem key={item.name}>
                          <NavigationMenuTrigger className="bg-transparent font-semibold dark:text-slate-300 hover:text-orange">
                            {item.name}
                          </NavigationMenuTrigger>
                          <NavigationMenuContent>
                            <div className="w-[320px] bg-white dark:bg-slate-900 border-0 rounded-[2.5rem] shadow-2xl overflow-hidden">
                              <div className="p-6">
                                <div className="space-y-2">
                                  {productItems.map((product) => (
                                    <li key={product.name} className="list-none">
                                      <Link
                                        to={product.path}
                                        className="group flex items-center gap-4 rounded-[1.5rem] p-3 transition-all duration-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                                      >
                                        <div className={cn("w-10 h-10 shrink-0 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", product.color)}>
                                          <product.icon className="w-5 h-5" />
                                        </div>
                                        <div className="space-y-0.5">
                                          <div className="text-[10px] font-black text-navy dark:text-white uppercase tracking-wider">{product.name}</div>
                                          <p className="line-clamp-1 text-[10px] leading-snug text-slate-500 dark:text-slate-400 font-medium">
                                            {product.desc}
                                          </p>
                                        </div>
                                      </Link>
                                    </li>
                                  ))}
                                </div>
                                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
                                  <Link to="/products" className="group text-[10px] font-black text-orange uppercase tracking-[0.2em] flex items-center justify-between hover:translate-x-1 transition-transform px-2">
                                    <span>Explore Suite</span>
                                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-orange" />
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </NavigationMenuContent>
                        </NavigationMenuItem>
                      );
                    }
                    return (
                      <NavigationMenuItem key={item.name}>
                        <Link to={item.path} className={cn(navigationMenuTriggerStyle(), "hover:text-orange font-semibold transition-colors bg-transparent dark:text-slate-300 dark:hover:text-orange")}>
                          {item.name}
                        </Link>
                      </NavigationMenuItem>
                    );
                  })}
                </NavigationMenuList>
              </NavigationMenu>
            </div>

            {/* Desktop CTA - Right Aligned */}
            <div className="hidden md:flex flex-1 justify-end items-center gap-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <a 
                href="https://api.whatsapp.com/send?phone=96871946667"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants(), 
                  "bg-orange hover:bg-navy text-white font-bold px-6 rounded-full shadow-lg shadow-orange/20 transition-all duration-300 h-10 flex items-center"
                )}
              >
                Get Quote
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex flex-1 justify-end items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
              >
                {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-700 dark:text-slate-300 hover:text-orange focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
      </div>
    </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => {
                if (item.name === 'Products') {
                  return (
                    <div key={item.name} className="space-y-1">
                      <div className="px-3 py-2 text-base font-black text-orange uppercase tracking-widest border-b dark:border-slate-800 mb-2">
                        {item.name}
                      </div>
                      {productItems.map((product) => (
                        <Link
                          key={product.name}
                          to={product.path}
                          onClick={() => setIsOpen(false)}
                          className="block px-6 py-2 rounded-md text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-orange hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                          {product.name}
                        </Link>
                      ))}
                      <Link
                        to="/products"
                        onClick={() => setIsOpen(false)}
                        className="block px-6 py-2 text-xs font-black text-orange uppercase tracking-widest underline underline-offset-4 decoration-orange/30"
                      >
                        All Products
                      </Link>
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:text-orange hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    {item.name}
                  </Link>
                );
              })}
              <div className="px-3 py-4 border-t border-slate-100 dark:border-slate-800 mt-2">
                <a 
                  href="https://api.whatsapp.com/send?phone=96871946667"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    buttonVariants(), 
                    "w-full bg-navy dark:bg-orange hover:bg-orange dark:hover:bg-white dark:hover:text-navy text-white h-12 flex items-center justify-center text-lg font-bold transition-all"
                  )}
                >
                  Get Quote
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none grayscale brightness-50">
        <img 
          src="https://images.unsplash.com/photo-1579882392185-581038fbc8c5?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover" 
          alt="" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-slate-900"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-6">
               <img src="/GEOMATICS LOGO_page-0001.jpg" alt="Geomatics Middle East" className="h-12 w-auto" />
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Leading provider of geospatial solutions, surveying services, and advanced engineering equipment in the Middle East.
            </p>
            <div className="flex space-x-4">
              {/* Social placeholders */}
              <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-orange cursor-pointer transition-colors">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase text-xs tracking-widest">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><a href="/#about-and-services" className="hover:text-white transition-colors">About & Services</a></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase text-xs tracking-widest">Our Services</h3>
            <ul className="space-y-4 text-sm">
              <li><span className="hover:text-white transition-colors cursor-pointer">Land Surveying</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Drone Mapping</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Telecommunication</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">HDPE Fusion</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Calibration Services</span></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase text-xs tracking-widest">Get In Touch</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-orange shrink-0" />
                <span>P.O. Box 62, P.C 118, Sultanate of Oman</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-orange shrink-0" />
                <span>+968 22571444</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-orange shrink-0" />
                <span>sales@geomaticsme.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <div className="space-y-2 text-center md:text-left">
            <p>© {new Date().getFullYear()} Geomatics Middle East. Member of Al Kiyumi Group. All rights reserved.</p>
            <p className="text-[10px] text-slate-600 uppercase tracking-widest font-bold">
              made with ❤️ by Shashank, Geomatics Middle east
            </p>
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
