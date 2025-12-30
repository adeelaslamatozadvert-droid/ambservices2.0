
import React, { useState, useEffect } from 'react';
import AIAssistant from './components/AIAssistant';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import HourlyServicesPage from './pages/HourlyServicesPage';
import ContactPage from './pages/ContactPage';
import ServiceDetailPage from './pages/ServiceDetailPage';

const App: React.FC = () => {
  const [view, setView] = useState<string>('home');
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileCategory, setOpenMobileCategory] = useState<string | null>(null);

  // Sync state with URL Hash
  useEffect(() => {
    const handleLocationChange = () => {
      const hash = window.location.hash.replace(/^#\//, '') || 'home';
      setView(hash);
      setIsMobileMenuOpen(false);
    };

    handleLocationChange();
    window.addEventListener('hashchange', handleLocationChange);
    return () => window.removeEventListener('hashchange', handleLocationChange);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const navigate = (newView: string) => {
    window.location.hash = `/${newView}`;
    setView(newView);
    setIsMegaMenuOpen(false);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const Header = () => (
    <header className="sticky top-0 z-[60] w-full bg-white dark:bg-background-dark border-b border-gray-200 dark:border-gray-800">
      <div className="px-4 md:px-10 lg:px-40 flex justify-center w-full">
        <div className="flex items-center justify-between w-full max-w-[1280px] py-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('home')}>
            <div className="size-8 text-[#137fec]">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z" fill="currentColor" fillRule="evenodd"></path>
                <path clipRule="evenodd" d="M24 8.18819L33.4123 11.574L24 15.2071L14.5877 11.574L24 8.18819ZM9 15.8487L21 20.4805V37.6263L9 32.9945V15.8487ZM27 37.6263V20.4805L39 15.8487V32.9945L27 37.6263ZM25.354 2.29885C24.4788 1.98402 23.5212 1.98402 22.646 2.29885L4.98454 8.65208C3.7939 9.08038 3 10.2097 3 11.475V34.3663C3 36.0196 4.01719 37.5026 5.55962 38.098L22.9197 44.7987C23.6149 45.0671 24.3851 45.0671 25.0803 44.7987L42.4404 38.098C43.9828 37.5026 45 36.0196 45 34.3663V11.475C45 10.2097 44.2061 9.08038 43.0155 8.65208L25.354 2.29885Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
            </div>
            <h2 className="text-slate-900 dark:text-white text-xl font-bold tracking-tight">AMB Cleaning</h2>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex gap-6 items-center">
              <button onClick={() => navigate('home')} className={`text-sm font-medium transition-colors ${view === 'home' ? 'text-[#137fec]' : 'text-slate-900 dark:text-gray-200 hover:text-[#137fec]'}`}>Home</button>
              
              <div className="relative group h-full py-4" onMouseEnter={() => setIsMegaMenuOpen(true)} onMouseLeave={() => setIsMegaMenuOpen(false)}>
                <button 
                  onClick={() => navigate('services')} 
                  className={`text-sm font-medium flex items-center gap-1 transition-colors ${view === 'services' || view.startsWith('service/') ? 'text-[#137fec]' : 'text-slate-900 dark:text-gray-200 hover:text-[#137fec]'}`}
                >
                  Services
                  <span className="material-symbols-outlined text-sm">expand_more</span>
                </button>
                
                {/* Desktop Mega Menu Dropdown */}
                <div className={`absolute top-full left-1/2 -translate-x-1/2 w-[850px] bg-white dark:bg-slate-900 shadow-2xl rounded-2xl border border-gray-100 dark:border-gray-800 p-8 grid grid-cols-3 gap-8 transition-all duration-300 origin-top ${isMegaMenuOpen ? 'opacity-100 scale-100 pointer-events-auto translate-y-0' : 'opacity-0 scale-95 pointer-events-none -translate-y-2'}`}>
                  <div>
                    <h4 className="text-[#137fec] text-xs font-black uppercase tracking-widest mb-4 border-b border-gray-100 dark:border-gray-800 pb-2">Residential</h4>
                    <ul className="space-y-2">
                      <MegaMenuItem label="Villa Deep Cleaning" onClick={() => navigate('service/villa-deep-cleaning')} />
                      <MegaMenuItem label="Apartment Deep Cleaning" onClick={() => navigate('service/apartment-deep-cleaning')} />
                      <MegaMenuItem label="Sofa Deep Cleaning" onClick={() => navigate('service/sofa-deep-cleaning')} />
                      <MegaMenuItem label="Mattress Deep Cleaning" onClick={() => navigate('service/mattress-deep-cleaning')} />
                      <MegaMenuItem label="Kitchen Deep Cleaning" onClick={() => navigate('service/kitchen-deep-cleaning')} />
                      <MegaMenuItem label="Balcony Deep Cleaning" onClick={() => navigate('service/balcony-deep-cleaning')} />
                      <MegaMenuItem label="Oven & BBQ Deep Cleaning" onClick={() => navigate('service/oven-bbq-deep-cleaning')} />
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[#137fec] text-xs font-black uppercase tracking-widest mb-4 border-b border-gray-100 dark:border-gray-800 pb-2">Commercial</h4>
                    <ul className="space-y-2">
                      <MegaMenuItem label="Commercial Deep Cleaning" onClick={() => navigate('service/commercial-deep-cleaning')} />
                      <MegaMenuItem label="Office Deep Cleaning" onClick={() => navigate('service/office-deep-cleaning')} />
                      <MegaMenuItem label="Office Carpet Shampoo" onClick={() => navigate('service/office-carpet-shampoo')} />
                      <MegaMenuItem label="Gym Deep Cleaning" onClick={() => navigate('service/gym-deep-cleaning')} />
                      <MegaMenuItem label="Warehouse Deep Cleaning" onClick={() => navigate('service/warehouse-deep-cleaning')} />
                      <MegaMenuItem label="Restaurant Deep Cleaning" onClick={() => navigate('service/restaurant-deep-cleaning')} />
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[#137fec] text-xs font-black uppercase tracking-widest mb-4 border-b border-gray-100 dark:border-gray-800 pb-2">Specialized</h4>
                    <ul className="space-y-2">
                      <MegaMenuItem label="Deep Cleaning Services" onClick={() => navigate('service/deep-cleaning-services')} />
                      <MegaMenuItem label="Steam Deep Cleaning" onClick={() => navigate('service/steam-deep-cleaning')} />
                      <MegaMenuItem label="Floor Deep Cleaning" onClick={() => navigate('service/floor-deep-cleaning')} />
                      <MegaMenuItem label="Move In/Out Deep Cleaning" onClick={() => navigate('service/move-in-out-deep-cleaning')} />
                      <MegaMenuItem label="Post Construction" onClick={() => navigate('service/post-construction-deep-cleaning')} />
                    </ul>
                  </div>
                </div>
              </div>

              <button onClick={() => navigate('hourly')} className={`text-sm font-medium transition-colors ${view === 'hourly' ? 'text-[#137fec]' : 'text-slate-900 dark:text-gray-200 hover:text-[#137fec]'}`}>Hourly Services</button>
              <button onClick={() => navigate('about')} className={`text-sm font-medium transition-colors ${view === 'about' ? 'text-[#137fec]' : 'text-slate-900 dark:text-gray-200 hover:text-[#137fec]'}`}>About Us</button>
              <button onClick={() => navigate('contact')} className={`text-sm font-medium transition-colors ${view === 'contact' ? 'text-[#137fec]' : 'text-slate-900 dark:text-gray-200 hover:text-[#137fec]'}`}>Contact</button>
            </nav>
            <button 
              onClick={() => navigate('contact')}
              className="bg-[#137fec] hover:bg-[#0b63b8] text-white text-sm font-bold h-10 px-6 rounded-lg transition-colors shadow-lg shadow-[#137fec]/20"
            >
              Book Now
            </button>
          </div>
          
          {/* Mobile Toggle Button */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-slate-900 dark:text-white p-2 relative z-[110]">
            <span className="material-symbols-outlined transition-transform duration-300" style={{ transform: isMobileMenuOpen ? 'rotate(90deg)' : 'rotate(0)' }}>
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      <div 
        className={`md:hidden fixed inset-0 bg-black/60 backdrop-blur-md z-[90] transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} 
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Mobile Drawer */}
      <div className={`md:hidden fixed inset-y-0 right-0 w-[85%] max-w-sm bg-white dark:bg-slate-900 z-[100] shadow-2xl transition-transform duration-300 ease-in-out transform ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full overflow-y-auto">
          {/* Drawer Header */}
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
             <div className="size-8 text-[#137fec]">
                <svg fill="currentColor" viewBox="0 0 48 48">
                   <path d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z" />
                </svg>
             </div>
             <span className="font-black text-slate-900 dark:text-white uppercase tracking-wider">Navigation</span>
          </div>

          <nav className="p-6 flex flex-col gap-2 relative z-10 bg-white dark:bg-slate-900">
            <MobileNavLink label="Home" active={view === 'home'} onClick={() => navigate('home')} />
            <MobileNavLink label="Hourly Services" active={view === 'hourly'} onClick={() => navigate('hourly')} />
            <MobileNavLink label="About Us" active={view === 'about'} onClick={() => navigate('about')} />
            <MobileNavLink label="Contact" active={view === 'contact'} onClick={() => navigate('contact')} />
            
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 px-3">Deep Cleaning Services</h4>
              
              <MobileCategory 
                title="Residential" 
                isOpen={openMobileCategory === 'res'} 
                toggle={() => setOpenMobileCategory(openMobileCategory === 'res' ? null : 'res')}
              >
                <MobileSubLink label="Villa Deep Cleaning" onClick={() => navigate('service/villa-deep-cleaning')} />
                <MobileSubLink label="Apartment Deep Cleaning" onClick={() => navigate('service/apartment-deep-cleaning')} />
                <MobileSubLink label="Sofa Deep Cleaning" onClick={() => navigate('service/sofa-deep-cleaning')} />
                <MobileSubLink label="Mattress Deep Cleaning" onClick={() => navigate('service/mattress-deep-cleaning')} />
                <MobileSubLink label="Kitchen Deep Cleaning" onClick={() => navigate('service/kitchen-deep-cleaning')} />
              </MobileCategory>

              <MobileCategory 
                title="Commercial" 
                isOpen={openMobileCategory === 'comm'} 
                toggle={() => setOpenMobileCategory(openMobileCategory === 'comm' ? null : 'comm')}
              >
                <MobileSubLink label="Commercial Deep Cleaning" onClick={() => navigate('service/commercial-deep-cleaning')} />
                <MobileSubLink label="Office Deep Cleaning" onClick={() => navigate('service/office-deep-cleaning')} />
                <MobileSubLink label="Office Carpet Shampoo" onClick={() => navigate('service/office-carpet-shampoo')} />
                <MobileSubLink label="Gym Deep Cleaning" onClick={() => navigate('service/gym-deep-cleaning')} />
                <MobileSubLink label="Warehouse Deep Cleaning" onClick={() => navigate('service/warehouse-deep-cleaning')} />
              </MobileCategory>

              <MobileCategory 
                title="Specialized" 
                isOpen={openMobileCategory === 'spec'} 
                toggle={() => setOpenMobileCategory(openMobileCategory === 'spec' ? null : 'spec')}
              >
                <MobileSubLink label="Steam Deep Cleaning" onClick={() => navigate('service/steam-deep-cleaning')} />
                <MobileSubLink label="Floor Deep Cleaning" onClick={() => navigate('service/floor-deep-cleaning')} />
                <MobileSubLink label="Move In/Out" onClick={() => navigate('service/move-in-out-deep-cleaning')} />
                <MobileSubLink label="Post Construction" onClick={() => navigate('service/post-construction-deep-cleaning')} />
              </MobileCategory>
            </div>
          </nav>

          <div className="mt-auto p-6 bg-slate-50 dark:bg-slate-800/50 flex flex-col gap-4">
            <button onClick={() => navigate('contact')} className="w-full bg-[#137fec] text-white font-black py-4 rounded-xl shadow-lg">Book Service</button>
            <div className="flex justify-between text-xs text-slate-500 font-bold uppercase">
               <a href="tel:+971501234567" className="flex items-center gap-1 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-sm">call</span> Call Us
               </a>
               <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">location_on</span> Dubai, UAE
               </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );

  const MobileNavLink = ({ label, active, onClick }: any) => (
    <button onClick={onClick} className={`flex items-center justify-between w-full p-3 rounded-xl font-bold transition-all ${active ? 'bg-primary/10 text-primary' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
      {label}
      <span className="material-symbols-outlined text-sm opacity-50">chevron_right</span>
    </button>
  );

  const MobileCategory = ({ title, isOpen, toggle, children }: any) => (
    <div className="mb-2">
      <button onClick={toggle} className="flex items-center justify-between w-full px-3 py-2 font-bold text-slate-900 dark:text-white hover:text-primary transition-colors">
        {title}
        <span className={`material-symbols-outlined text-sm transition-transform ${isOpen ? 'rotate-90' : ''}`}>expand_more</span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col gap-1 py-2 pl-6">
          {children}
        </div>
      </div>
    </div>
  );

  const MobileSubLink = ({ label, onClick }: any) => (
    <button onClick={onClick} className="text-left py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary transition-colors border-l border-slate-100 dark:border-slate-800 pl-4">
      {label}
    </button>
  );

  const MegaMenuItem = ({ label, onClick }: { label: string, onClick: () => void }) => (
    <li>
      <button onClick={onClick} className="text-slate-600 dark:text-slate-400 hover:text-[#137fec] dark:hover:text-[#137fec] text-sm py-1 transition-colors w-full text-left font-medium">
        {label}
      </button>
    </li>
  );

  const Footer = () => (
    <footer className="bg-[#1e293b] text-gray-300 py-12 md:py-16">
      <div className="px-4 md:px-10 lg:px-40 flex justify-center w-full">
        <div className="w-full max-w-[1280px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-gray-700 pb-12">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-white cursor-pointer" onClick={() => navigate('home')}>
                <svg className="size-6 text-[#137fec]" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path clipRule="evenodd" d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z" fill="currentColor" fillRule="evenodd"></path>
                  <path clipRule="evenodd" d="M24 8.18819L33.4123 11.574L24 15.2071L14.5877 11.574L24 8.18819ZM9 15.8487L21 20.4805V37.6263L9 32.9945V15.8487ZM27 37.6263V20.4805L39 15.8487V32.9945L27 37.6263ZM25.354 2.29885C24.4788 1.98402 23.5212 1.98402 22.646 2.29885L4.98454 8.65208C3.7939 9.08038 3 10.2097 3 11.475V34.3663C3 36.0196 4.01719 37.5026 5.55962 38.098L22.9197 44.7987C23.6149 45.0671 24.3851 45.0671 25.0803 44.7987L42.4404 38.098C43.9828 37.5026 45 36.0196 45 34.3663V11.475C45 10.2097 44.2061 9.08038 43.0155 8.65208L25.354 2.29885Z" fill="currentColor" fillRule="evenodd"></path>
                </svg>
                <span className="font-bold text-xl">AMB Cleaning</span>
              </div>
              <p className="text-sm text-gray-400">Professional residential and commercial cleaning services across the UAE. Trusted, vetted, and insured.</p>
            </div>
            
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-bold">Services</h4>
              <ul className="flex flex-col gap-2 text-sm">
                <li><button onClick={() => navigate('hourly')} className="hover:text-[#137fec] text-left transition-colors">Hourly Cleaning</button></li>
                <li><button onClick={() => navigate('service/villa-deep-cleaning')} className="hover:text-[#137fec] text-left transition-colors">Villa Deep Cleaning</button></li>
                <li><button onClick={() => navigate('service/commercial-deep-cleaning')} className="hover:text-[#137fec] text-left transition-colors">Commercial Cleaning</button></li>
                <li><button onClick={() => navigate('service/office-deep-cleaning')} className="hover:text-[#137fec] text-left transition-colors">Office Deep Cleaning</button></li>
              </ul>
            </div>
            
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-bold">Company</h4>
              <ul className="flex flex-col gap-2 text-sm">
                <li><button onClick={() => navigate('about')} className="hover:text-[#137fec] text-left transition-colors">About Us</button></li>
                <li><button onClick={() => navigate('contact')} className="hover:text-[#137fec] text-left transition-colors">Careers</button></li>
                <li><button onClick={() => navigate('contact')} className="hover:text-[#137fec] text-left transition-colors">Privacy Policy</button></li>
                <li><button onClick={() => navigate('contact')} className="hover:text-[#137fec] text-left transition-colors">Terms of Service</button></li>
              </ul>
            </div>
            
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-bold" id="contact">Contact</h4>
              <ul className="flex flex-col gap-3 text-sm">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#137fec] text-lg">location_on</span>
                  <span>Business Bay, Dubai, UAE</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#137fec] text-lg">call</span>
                  <span>+971 50 123 4567</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#137fec] text-lg">mail</span>
                  <span>info@ambcleaning.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>© 2024 AMB Cleaning Services LLC. All rights reserved.</p>
            <div className="flex gap-4">
              <a className="hover:text-white transition-colors" href="#">Instagram</a>
              <a className="hover:text-white transition-colors" href="#">Facebook</a>
              <a className="hover:text-white transition-colors" href="#">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] dark:bg-background-dark overflow-x-hidden">
      <Header />
      <main className="flex-1">
        {view === 'home' && <HomePage setView={navigate} />}
        {view === 'about' && <AboutPage setView={navigate} />}
        {view === 'services' && <ServicesPage setView={navigate} />}
        {view === 'hourly' && <HourlyServicesPage setView={navigate} />}
        {view === 'contact' && <ContactPage />}
        {view.startsWith('service/') && <ServiceDetailPage serviceId={view.replace('service/', '')} setView={navigate} />}
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
};

export default App;
