import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HomePage, ProjectsPage, ContactPage, ProductsPage, BlogPage } from './pages/AllPages';
import { Navbar, Footer } from './components/layout/Navigation';
import { CustomCursor } from './components/CustomCursor';
import { useEffect } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Prevent text copying and context menu
    const preventAction = (e: Event) => {
      e.preventDefault();
      return false;
    };

    document.addEventListener('contextmenu', preventAction);
    document.addEventListener('copy', preventAction);
    document.addEventListener('selectstart', preventAction);
    document.addEventListener('keydown', (e: KeyboardEvent) => {
      // Disable Ctrl+C, Ctrl+V, Ctrl+X, Ctrl+U, F12
      if (
        (e.ctrlKey && (['c', 'v', 'x', 'u', 's'].includes(e.key.toLowerCase()))) ||
        e.key === 'F12'
      ) {
        e.preventDefault();
        return false;
      }
    });

    return () => {
      lenis.destroy();
      document.removeEventListener('contextmenu', preventAction);
      document.removeEventListener('copy', preventAction);
      document.removeEventListener('selectstart', preventAction);
    };
  }, []);

  return (
    <ThemeProvider defaultTheme="light" storageKey="geomatics-theme">
      <BrowserRouter>
        <CustomCursor />
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/blogs" element={<BlogPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
