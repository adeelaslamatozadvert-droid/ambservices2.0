
import React from 'react';

interface HomePageProps {
  setView: (view: string) => void;
}

const ALL_SERVICES = [
  { id: 'deep-cleaning-services', title: 'Deep Cleaning Services', icon: 'cleaning_services', desc: 'Comprehensive full-facility deep clean sanitization for health and hygiene.' },
  { id: 'villa-deep-cleaning', title: 'Villa Deep Cleaning', icon: 'home', desc: 'Luxury villa cleaning reaching every high ceiling, corner, and basement.' },
  { id: 'apartment-deep-cleaning', title: 'Apartment Deep Cleaning', icon: 'apartment', desc: 'Detailed intensive cleaning for modern apartments and urban studios.' },
  { id: 'gym-deep-cleaning', title: 'Gym Deep Cleaning', icon: 'fitness_center', desc: 'Expert sanitization of workout equipment and high-touch surface areas.' },
  { id: 'warehouse-deep-cleaning', title: 'Warehouse Deep Cleaning', icon: 'warehouse', desc: 'Industrial grade deep cleaning for large scale logistics and storage units.' },
  { id: 'office-deep-cleaning', title: 'Office Deep Cleaning', icon: 'work', desc: 'Professional workspace maintenance for peak employee productivity.' },
  { id: 'office-carpet-shampoo', title: 'Office Carpet Shampoo', icon: 'layers', desc: 'Deep fabric shampooing to remove stubborn office stains and odors.' },
  { id: 'sofa-deep-cleaning', title: 'Sofa Deep Cleaning', icon: 'weekend', desc: 'Refresh upholstery and remove deep-seated allergens from sofas and chairs.' },
  { id: 'mattress-deep-cleaning', title: 'Mattress Deep Cleaning', icon: 'bed', desc: 'Hygienic steam cleaning for a safer, allergen-free night\'s sleep.' },
  { id: 'steam-deep-cleaning', title: 'Steam Deep Cleaning', icon: 'cloud', desc: 'Eco-friendly, chemical-free sanitization using high-pressure steam.' },
  { id: 'oven-bbq-deep-cleaning', title: 'Oven & BBQ Deep Cleaning', icon: 'outdoor_grill', desc: 'Tough grease and carbon removal for residential and pro kitchens.' },
  { id: 'floor-deep-cleaning', title: 'Floor Deep Cleaning', icon: 'grid_view', desc: 'Scrubbing and professional polishing for marble, wood, and tile floors.' },
  { id: 'move-in-out-deep-cleaning', title: 'Move In/Out Deep Clean', icon: 'local_shipping', desc: 'Perfect turnover cleaning for property handovers and new moves.' },
  { id: 'post-construction-deep-cleaning', title: 'Post Construction', icon: 'construction', desc: 'Clearing fine dust and building debris after renovation works.' },
  { id: 'kitchen-deep-cleaning', title: 'Kitchen Deep Cleaning', icon: 'kitchen', desc: 'Specialized focus on degreasing and sanitizing industrial food prep areas.' },
  { id: 'balcony-deep-cleaning', title: 'Balcony Deep Cleaning', icon: 'balcony', desc: 'Power washing and pigeon debris removal services for external areas.' },
  { id: 'restaurant-deep-cleaning', title: 'Restaurant Deep Cleaning', icon: 'restaurant', desc: 'Health-grade sanitization for dining rooms, kitchens, and toilets.' },
  { id: 'commercial-deep-cleaning', title: 'Commercial Deep Cleaning', icon: 'business', desc: 'Facility-wide solutions for showrooms, banks, and retail premises.' },
];

const HomePage: React.FC<HomePageProps> = ({ setView }) => {
  return (
    <div className="flex flex-col overflow-hidden">
      {/* Section 1: Refined Hero Section */}
      <section className="relative bg-white dark:bg-background-dark min-h-[85vh] flex items-center overflow-hidden z-0">
        {/* Modern Mesh Gradient Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute top-[40%] -right-[5%] w-[40%] h-[40%] bg-accent-green/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] left-[20%] w-[30%] h-[30%] bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-[80px]"></div>
        </div>

        <div className="relative z-10 px-4 md:px-10 lg:px-40 flex justify-center w-full py-16 lg:py-32">
          <div className="w-full max-w-[1280px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              
              {/* Text Content */}
              <div className="flex flex-col gap-8 order-2 lg:order-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-light/50 dark:bg-slate-800 border border-primary/20 backdrop-blur-sm w-fit mx-auto lg:mx-0">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                  </span>
                  <span className="text-primary text-[11px] font-black uppercase tracking-[0.25em]">Premium Cleaning Services in UAE</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 dark:text-white leading-[0.95] tracking-tight">
                  A Better Way <br />
                  To Feel <span className="text-primary relative inline-block">
                    Home.
                    <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/30" viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 15C50 5 150 5 195 15" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/>
                    </svg>
                  </span>
                </h1>
                
                <p className="text-slate-600 dark:text-gray-300 text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium opacity-90">
                  Providing Dubai and Abu Dhabi with a new standard of hygiene. 
                  Our certified professionals use eco-friendly technology to restore your space to showroom perfection.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-5 pt-4 justify-center lg:justify-start">
                  <button 
                    onClick={() => setView('contact')}
                    className="group bg-primary hover:bg-[#0b6cd3] text-white text-lg font-bold h-16 px-10 rounded-2xl shadow-xl shadow-primary/25 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3"
                  >
                    Book Now
                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                  </button>
                  <button 
                    onClick={() => setView('services')}
                    className="bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 text-slate-900 dark:text-white text-lg font-bold h-16 px-10 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm flex items-center justify-center"
                  >
                    Our Services
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-8 pt-8 justify-center lg:justify-start">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-3">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="size-10 rounded-full border-2 border-white dark:border-slate-900 overflow-hidden bg-slate-200">
                          <img src={`https://i.pravatar.cc/100?u=amb${i}`} alt="Client" />
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-col">
                      <div className="flex text-yellow-400">
                        <span className="material-symbols-outlined text-[18px] fill-current">star</span>
                        <span className="material-symbols-outlined text-[18px] fill-current">star</span>
                        <span className="material-symbols-outlined text-[18px] fill-current">star</span>
                        <span className="material-symbols-outlined text-[18px] fill-current">star</span>
                        <span className="material-symbols-outlined text-[18px] fill-current">star</span>
                      </div>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">4.9/5 TrustScore</p>
                    </div>
                  </div>
                  <div className="h-10 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block"></div>
                  <div className="flex flex-col">
                    <p className="text-slate-900 dark:text-white font-black text-2xl leading-none">12K+</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Successful Cleans</p>
                  </div>
                </div>
              </div>
              
              {/* Image Content */}
              <div className="relative order-1 lg:order-2">
                <div className="relative z-10 w-full aspect-[1/1] rounded-[3rem] md:rounded-[5rem] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.2)] border-[8px] md:border-[16px] border-white dark:border-slate-800 transition-all duration-700 group">
                  <img 
                    src="https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&q=80&w=1200" 
                    className="w-full h-full object-cover" 
                    alt="Professional Cleaning Service" 
                  />
                  
                  {/* Floating Glassmorphism Cards - Hidden on Mobile to prevent overlapping issues */}
                  <div className="hidden md:block absolute top-12 -left-8 md:-left-12 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-4 md:p-6 rounded-3xl border border-white/20 shadow-2xl animate-bounce-slow">
                    <div className="flex items-center gap-4">
                      <div className="size-12 rounded-2xl bg-accent-green/10 flex items-center justify-center text-accent-green">
                        <span className="material-symbols-outlined text-2xl">eco</span>
                      </div>
                      <div>
                        <p className="font-black text-slate-900 dark:text-white text-sm">Eco-Friendly</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Non-Toxic Choice</p>
                      </div>
                    </div>
                  </div>

                  <div className="hidden md:block absolute bottom-12 -right-8 md:-right-12 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-4 md:p-6 rounded-3xl border border-white/20 shadow-2xl">
                    <div className="flex items-center gap-4">
                      <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-2xl">task_alt</span>
                      </div>
                      <div>
                        <p className="font-black text-slate-900 dark:text-white text-sm">Vetted Staff</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">100% Secure</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl -z-10"></div>
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent-green/20 rounded-full blur-3xl -z-10"></div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-slate-50 dark:bg-slate-900/80 py-12 border-y border-slate-100 dark:border-slate-800">
        <div className="px-4 md:px-10 lg:px-40 flex justify-center">
          <div className="w-full max-w-[1280px]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
              <StatItem label="Years in UAE" val="5+" icon="history" />
              <StatItem label="Professional Staff" val="150+" icon="badge" />
              <StatItem label="Homes Restored" val="12k+" icon="house" />
              <StatItem label="Client Satisfaction" val="99%" icon="sentiment_satisfied" />
            </div>
          </div>
        </div>
      </section>

      {/* Residential Section */}
      <section className="py-24 md:py-32 bg-white dark:bg-background-dark">
        <div className="px-4 md:px-10 lg:px-40 flex justify-center">
          <div className="w-full max-w-[1280px] grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
            <div className="relative group">
               <div className="aspect-[4/5] rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800">
                  <img 
                    src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    alt="Luxury Home Interior" 
                  />
               </div>
               <div className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 bg-primary text-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl hidden md:block transition-all transform group-hover:scale-105">
                  <p className="text-4xl md:text-6xl font-black mb-1 tracking-tighter">Gold</p>
                  <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] opacity-80">Standard Hygiene</p>
               </div>
            </div>
            
            <div className="flex flex-col gap-6 md:gap-8">
              <div className="flex items-center gap-3">
                 <div className="h-[2px] w-12 bg-primary"></div>
                 <span className="text-primary font-black text-xs uppercase tracking-[0.3em]">Residential Excellence</span>
              </div>
              <h3 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight">Meticulous Detail. <br />Every Single Time.</h3>
              <p className="text-slate-500 dark:text-gray-400 text-lg md:text-xl leading-relaxed font-medium">We deliver a level of deep cleaning that standard services simply can't match. From crystal chandeliers to the hidden spaces behind appliances, we leave your home truly restored.</p>
              
              <div className="grid grid-cols-1 gap-6 pt-4">
                 <BenefitItem icon="cleaning_services" title="Full Sanitization" desc="Hospital-grade cleaning agents for a safer home." />
                 <BenefitItem icon="psychology" title="Specialized Care" desc="Specific protocols for marble, silk, and fine wood." />
                 <BenefitItem icon="shield" title="Insured Peace" desc="Fully bonded and insured for your total protection." />
              </div>

              <button 
                onClick={() => setView('service/villa-deep-cleaning')} 
                className="mt-6 bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold h-16 md:h-20 px-10 md:px-12 rounded-2xl hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-4 w-fit shadow-xl group"
              >
                 Villa Services <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">east</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="px-4 md:px-10 lg:px-40 flex justify-center">
          <div className="w-full max-w-[1280px] grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-6 order-2 lg:order-1">
              <h2 className="text-xs font-black text-primary uppercase tracking-[0.3em]">Corporate Hygiene</h2>
              <h3 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight">Elevate Your Workspace Efficiency.</h3>
              <p className="text-slate-500 dark:text-gray-400 text-lg leading-relaxed font-medium">A clean office isn't just about appearance; it's about team health and productivity. We provide 24/7 bespoke commercial cleaning for offices, showrooms, and warehouses across Dubai's business hubs.</p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                 <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 text-center">
                    <p className="text-primary font-black text-2xl md:text-3xl mb-1">ISO</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Certified Standard</p>
                 </div>
                 <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 text-center">
                    <p className="text-primary font-black text-2xl md:text-3xl mb-1">24/7</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Support Line</p>
                 </div>
              </div>
              <button onClick={() => setView('service/office-deep-cleaning')} className="mt-4 flex items-center gap-2 text-primary font-black uppercase text-xs tracking-widest group">
                 Our Commercial Solutions <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
              </button>
            </div>
            <div className="relative order-1 lg:order-2">
               <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-700">
                  <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Commercial Cleaning" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white dark:bg-background-dark">
        <div className="px-4 md:px-10 lg:px-40 flex justify-center">
          <div className="w-full max-w-[1280px] flex flex-col gap-12">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
              <h2 className="text-xs font-black text-primary uppercase tracking-[0.3em]">Our Expertise</h2>
              <h3 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">Specialized Cleaning.</h3>
              <p className="text-slate-500 dark:text-gray-400 text-lg font-medium opacity-90">From sofa restoration to post-construction debris removal, we handle it all.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {ALL_SERVICES.slice(0, 6).map(s => (
                <ServiceMiniCard key={s.id} {...s} onClick={() => setView(`service/${s.id}`)} />
              ))}
            </div>
            <div className="flex justify-center mt-8">
               <button onClick={() => setView('services')} className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold py-5 px-12 rounded-2xl hover:bg-primary hover:text-white hover:border-primary transition-all shadow-md">
                  View All 18+ Services
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-32 relative overflow-hidden bg-primary">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 transform translate-x-1/3"></div>
        <div className="px-4 md:px-10 lg:px-40 flex justify-center text-center relative z-10">
          <div className="w-full max-w-[960px]">
            <h2 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter">Ready For <br /> Brilliance?</h2>
            <p className="text-white/90 text-lg md:text-2xl mb-12 max-w-2xl mx-auto font-medium leading-relaxed">Experience why thousands of UAE residents trust AMB for their most sensitive spaces.</p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <button 
                onClick={() => setView('contact')}
                className="bg-white text-primary hover:bg-slate-50 text-xl font-bold h-20 px-12 rounded-2xl shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95"
              >
                Book Your Cleaning
              </button>
              <a href="tel:+971501234567" className="flex items-center gap-4 text-white font-bold text-xl hover:text-white/80 transition-colors">
                 <div className="size-14 rounded-full border-2 border-white/30 flex items-center justify-center">
                    <span className="material-symbols-outlined text-3xl">call</span>
                 </div>
                 +971 50 123 4567
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const StatItem = ({ label, val, icon }: any) => (
  <div className="flex flex-col items-center text-center group">
    <div className="size-14 md:size-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
       <span className="material-symbols-outlined text-3xl md:text-4xl">{icon}</span>
    </div>
    <span className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-1">{val}</span>
    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">{label}</span>
  </div>
);

const BenefitItem = ({ icon, title, desc }: any) => (
  <div className="flex gap-4 md:gap-5 items-start group">
    <div className="size-10 md:size-12 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-primary shrink-0 border border-slate-100 dark:border-slate-700 transition-colors group-hover:bg-primary group-hover:text-white">
      <span className="material-symbols-outlined text-2xl">{icon}</span>
    </div>
    <div>
      <h4 className="font-bold text-slate-900 dark:text-white text-lg leading-tight mb-1">{title}</h4>
      <p className="text-slate-500 dark:text-gray-400 text-sm font-medium leading-relaxed">{desc}</p>
    </div>
  </div>
);

const ServiceMiniCard = ({ title, icon, desc, onClick }: any) => (
  <div onClick={onClick} className="group bg-white dark:bg-slate-800 p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer flex flex-col gap-8 relative overflow-hidden">
    <div className="size-16 rounded-2xl bg-blue-50 dark:bg-slate-700 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
      <span className="material-symbols-outlined text-4xl">{icon}</span>
    </div>
    <div>
      <h3 className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors leading-tight mb-3">{title}</h3>
      <p className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed font-medium line-clamp-2">{desc}</p>
    </div>
    <div className="mt-auto pt-4 flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest">
      Learn More <span className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform">east</span>
    </div>
  </div>
);

export default HomePage;
