
import React from 'react';

interface ServicesPageProps {
  setView: (view: string) => void;
}

const ALL_SERVICES = [
  { id: 'deep-cleaning-services', title: 'Deep Cleaning Services', icon: 'cleaning_services', desc: 'Comprehensive full-facility deep clean sanitization.' },
  { id: 'villa-deep-cleaning', title: 'Villa Deep Cleaning', icon: 'home', desc: 'Luxury villa cleaning reaching every high ceiling and corner.' },
  { id: 'apartment-deep-cleaning', title: 'Apartment Deep Cleaning', icon: 'apartment', desc: 'Detailed cleaning for urban apartments and studios.' },
  { id: 'gym-deep-cleaning', title: 'Gym Deep Cleaning', icon: 'fitness_center', desc: 'Sanitization of equipment and high-touch surface areas.' },
  { id: 'warehouse-deep-cleaning', title: 'Warehouse Deep Cleaning', icon: 'warehouse', desc: 'Industrial grade cleaning for large scale storage units.' },
  { id: 'office-deep-cleaning', title: 'Office Deep Cleaning', icon: 'work', desc: 'Professional workspace maintenance for peak productivity.' },
  { id: 'office-carpet-shampoo', title: 'Office Carpet Shampoo', icon: 'layers', desc: 'Deep fabric cleaning to remove stains and odors.' },
  { id: 'sofa-deep-cleaning', title: 'Sofa Deep Cleaning', icon: 'weekend', desc: 'Refresh upholstery and remove deep-seated allergens.' },
  { id: 'mattress-deep-cleaning', title: 'Mattress Deep Cleaning', icon: 'bed', desc: 'Hygienic steam cleaning for a better night\'s sleep.' },
  { id: 'steam-deep-cleaning', title: 'Steam Deep Cleaning', icon: 'cloud', desc: 'Chemical-free sanitization using high-pressure steam.' },
  { id: 'oven-bbq-deep-cleaning', title: 'Oven & BBQ Deep Cleaning', icon: 'outdoor_grill', desc: 'Tough grease removal for residential and pro kitchens.' },
  { id: 'floor-deep-cleaning', title: 'Floor Deep Cleaning', icon: 'grid_view', desc: 'Scrubbing and polishing for marble, wood, and tile.' },
  { id: 'move-in-out-deep-cleaning', title: 'Move In/Out Deep Clean', icon: 'local_shipping', desc: 'Perfect turnover cleaning for property handovers.' },
  { id: 'post-construction-deep-cleaning', title: 'Post Construction', icon: 'construction', desc: 'Clearing dust and debris after renovation works.' },
  { id: 'kitchen-deep-cleaning', title: 'Kitchen Deep Cleaning', icon: 'kitchen', desc: 'Focus on degreasing and sanitizing food prep areas.' },
  { id: 'balcony-deep-cleaning', title: 'Balcony Deep Cleaning', icon: 'balcony', desc: 'Power washing and pigeon debris removal services.' },
  { id: 'restaurant-deep-cleaning', title: 'Restaurant Deep Cleaning', icon: 'restaurant', desc: 'Health-grade sanitization for dining and kitchen.' },
  { id: 'commercial-deep-cleaning', title: 'Commercial Deep Cleaning', icon: 'business', desc: 'Facility-wide solutions for business premises.' },
];

const ServicesPage: React.FC<ServicesPageProps> = ({ setView }) => {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-background-dark">
      {/* Page Header */}
      <section className="bg-slate-50 dark:bg-slate-900 py-16">
        <div className="max-w-[1280px] mx-auto px-4 md:px-10 lg:px-40 text-center flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6">Our Services</h1>
          <p className="text-lg text-slate-500 dark:text-gray-400 max-w-2xl">
            We provide a complete range of professional cleaning and sanitization services across the UAE. Choose a category to learn more.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20">
        <div className="max-w-[1280px] mx-auto px-4 md:px-10 lg:px-40">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {ALL_SERVICES.map(s => (
              <div 
                key={s.id} 
                onClick={() => setView(`service/${s.id}`)}
                className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col group"
              >
                <div className="size-16 rounded-2xl bg-[#137fec]/10 flex items-center justify-center text-[#137fec] mb-6 group-hover:bg-[#137fec] group-hover:text-white transition-all">
                  <span className="material-symbols-outlined text-4xl">{s.icon}</span>
                </div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3">{s.title}</h3>
                <p className="text-slate-500 dark:text-gray-400 leading-relaxed mb-6">{s.desc}</p>
                <div className="mt-auto flex items-center gap-2 text-[#137fec] font-black uppercase tracking-widest text-xs">
                  View Service <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-8">Need a custom quote?</h2>
          <p className="text-slate-400 text-lg mb-10">Our team can design a bespoke cleaning schedule for your unique residential or commercial needs.</p>
          <button 
            onClick={() => setView('contact')}
            className="bg-[#137fec] hover:bg-blue-600 text-white font-black h-14 px-12 rounded-xl transition-all shadow-xl shadow-blue-500/20"
          >
            Contact Our Team
          </button>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
