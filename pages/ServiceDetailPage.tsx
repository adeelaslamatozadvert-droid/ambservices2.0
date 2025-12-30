
import React from 'react';

interface ServiceDetailProps {
  serviceId: string;
  setView: (view: string) => void;
}

const SERVICE_DATA: Record<string, any> = {
  'deep-cleaning-services': {
    title: 'Deep Cleaning Services',
    hero: 'https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=1200',
    desc: 'The gold standard in sanitization. Our full-facility deep clean covers every square inch of your property, from vents to floorboards.',
    suitable: ['Commercial Facilities', 'Large Estates', 'Medical Centers', 'Public Spaces']
  },
  'villa-deep-cleaning': {
    title: 'Villa Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    desc: 'Bespoke deep cleaning solutions for luxury villas across the UAE. We reach every corner, from marble floors to high crystal chandeliers.',
    suitable: ['Private Villas', 'Penthouse Suites', 'Holiday Homes', 'Large Estates']
  },
  'apartment-deep-cleaning': {
    title: 'Apartment Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200',
    desc: 'Fast and efficient apartment deep cleaning for busy urban dwellers. Ideal for ensuring your home is healthy and allergen-free.',
    suitable: ['Studios', 'Family Apartments', 'Lofts', 'Townhouses']
  },
  'gym-deep-cleaning': {
    title: 'Gym Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200',
    desc: 'Specialized sanitization for fitness centers. We focus on cross-contamination prevention and high-touch equipment hygiene.',
    suitable: ['Fitness Centers', 'Yoga Studios', 'Sports Clubs', 'Hotel Gyms']
  },
  'warehouse-deep-cleaning': {
    title: 'Warehouse Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200',
    desc: 'Heavy-duty industrial cleaning for storage facilities. Dust control, floor scrubbing, and high-shelf debris removal.',
    suitable: ['Logistics Centers', 'Storage Units', 'Manufacturing Plants', 'Workshops']
  },
  'office-deep-cleaning': {
    title: 'Office Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
    desc: 'Keep your team productive in a truly clean environment. We sanitize every workstation, meeting room, and common area.',
    suitable: ['Corporate Offices', 'Co-working Spaces', 'Conference Centers', 'Startup Hubs']
  },
  'office-carpet-shampoo': {
    title: 'Office Carpet Shampoo',
    hero: 'https://images.unsplash.com/photo-1584622781564-1d9876a13d00?auto=format&fit=crop&q=80&w=1200',
    desc: 'Deep extraction shampooing that removes deep-seated dust and stains from high-traffic office carpets.',
    suitable: ['Headquarters', 'Reception Areas', 'Boardrooms', 'Lobbies']
  },
  'sofa-deep-cleaning': {
    title: 'Sofa Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1200',
    desc: 'Fabric and leather sofa shampooing that removes stains, odors, and deep-seated dust mites.',
    suitable: ['Homes', 'Offices', 'Lounge Bars', 'Hotels']
  },
  'mattress-deep-cleaning': {
    title: 'Mattress Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1505691938895-1758d7eaa511?auto=format&fit=crop&q=80&w=1200',
    desc: 'Steam cleaning and UV treatment for mattresses to kill bacteria and dust mites for a healthier sleep.',
    suitable: ['Residential Bedrooms', 'Hotel Suites', 'Staff Housing', 'Hostels']
  },
  'steam-deep-cleaning': {
    title: 'Steam Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1585421514738-ee21552d48b9?auto=format&fit=crop&q=80&w=1200',
    desc: 'High-pressure steam cleaning for grout, corners, and hard-to-reach areas without using harsh chemicals.',
    suitable: ['Kitchens', 'Bathrooms', 'Windows', 'Industrial Equipment']
  },
  'oven-bbq-deep-cleaning': {
    title: 'Oven & BBQ Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=1200',
    desc: 'Removal of carbon deposits and baked-on grease from ovens, grills, and outdoor BBQ units.',
    suitable: ['Homes', 'Restaurants', 'Outdoor Kitchens', 'Catering Units']
  },
  'floor-deep-cleaning': {
    title: 'Floor Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1581850518616-bcb8186c3940?auto=format&fit=crop&q=80&w=1200',
    desc: 'Industrial floor scrubbing and polishing for marble, wood, parquetry, and porcelain tiles.',
    suitable: ['Malls', 'Lobbies', 'Showrooms', 'Hallways']
  },
  'move-in-out-deep-cleaning': {
    title: 'Move In/Out Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1603712726208-492997486b4c?auto=format&fit=crop&q=80&w=1200',
    desc: 'Thorough cleaning for property handovers to ensure you get your security deposit back.',
    suitable: ['Tenants', 'Landlords', 'Real Estate Agencies', 'Property Managers']
  },
  'post-construction-deep-cleaning': {
    title: 'Post Construction Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1200',
    desc: 'Fine dust removal, paint spot cleaning, and window scraping after renovation or new construction.',
    suitable: ['New Homes', 'Renovated Offices', 'Retail Fit-outs', 'Commercial Builds']
  },
  'kitchen-deep-cleaning': {
    title: 'Kitchen Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200',
    desc: 'Degreasing of hood filters, deep scrubbing of appliances, and sanitization of prep surfaces.',
    suitable: ['Homes', 'Pro Kitchens', 'Dark Kitchens', 'Cafeterias']
  },
  'balcony-deep-cleaning': {
    title: 'Balcony Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=1200',
    desc: 'Power washing balcony floors, glass railings, and removal of dust/pigeon debris.',
    suitable: ['Apartments', 'Duplexes', 'Terraces', 'Office Decks']
  },
  'restaurant-deep-cleaning': {
    title: 'Restaurant Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1550966842-2849a2202771?auto=format&fit=crop&q=80&w=1200',
    desc: 'Strict hygiene maintenance for dining areas and front-of-house. We help you maintain 5-star health ratings.',
    suitable: ['Fine Dining', 'Fast Food', 'Cafes', 'Bistros']
  },
  'commercial-deep-cleaning': {
    title: 'Commercial Deep Cleaning',
    hero: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=1200',
    desc: 'Premium cleaning solutions for your retail or commercial facility. Professional maintenance that builds brand trust.',
    suitable: ['Retail Stores', 'Banks', 'Malls', 'Showrooms']
  },
};

const ServiceDetailPage: React.FC<ServiceDetailProps> = ({ serviceId, setView }) => {
  const data = SERVICE_DATA[serviceId];

  // Robust fallback to prevent 'Uncaught' crashes if serviceId is invalid
  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 bg-white dark:bg-background-dark">
        <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search_off</span>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Service Not Found</h2>
        <p className="text-slate-500 dark:text-gray-400 mb-8 max-w-sm">Sorry, the service you are looking for does not exist or has been moved.</p>
        <button onClick={() => setView('home')} className="bg-primary text-white font-bold py-3 px-8 rounded-xl shadow-lg">Return to Home</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-background-dark font-sans antialiased">
      {/* Hero Section */}
      <section className="relative flex min-h-[500px] w-full flex-col justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10"></div>
          <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: `url('${data.hero}')` }}></div>
        </div>
        <div className="relative z-20 mx-auto w-full max-w-[1280px] px-4 py-20 sm:px-6 md:px-10 lg:px-40">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center rounded-full bg-blue-500/20 px-3 py-1 text-sm font-medium text-blue-200 backdrop-blur-sm border border-blue-500/30">
              <span className="material-symbols-outlined mr-1 text-[18px]">verified</span>
              ISO Certified Cleaning UAE
            </div>
            <h1 className="mb-6 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl uppercase">
              {data.title}
            </h1>
            <p className="mb-8 text-lg text-slate-200 sm:text-xl leading-relaxed max-w-lg">
              {data.desc}
            </p>
            <button onClick={() => setView('contact')} className="inline-flex h-12 items-center justify-center rounded-lg bg-[#137fec] px-8 text-base font-bold text-white transition-all hover:bg-blue-600 hover:shadow-lg">
              Get Your Custom Quote
            </button>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20">
        <div className="max-w-[1280px] mx-auto px-4 md:px-10 lg:px-40">
          <div className="mb-12 max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Unmatched Quality for {data.title}
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Our professional teams are trained specifically for {data.title.toLowerCase()}, using advanced tech and eco-safe chemicals to deliver guaranteed results that last longer.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard icon="verified_user" title="Vetted Specialists" desc="Background-checked and certified for high-end residential and commercial work." />
            <FeatureCard icon="eco" title="Eco-Sanitization" color="text-green-600" desc="Non-toxic cleaners that kill 99.9% of bacteria without leaving harmful residues." />
            <FeatureCard icon="verified" title="Checklist Perfect" color="text-yellow-600" desc="Adhering to a 50-point quality checklist for perfect execution every single time." />
          </div>
        </div>
      </section>

      {/* Suitable Grid */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-[1280px] mx-auto px-4 md:px-10 lg:px-40">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-10 tracking-tight">Specialized For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {data.suitable.map((item: string, i: number) => (
              <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 text-center font-bold text-slate-900 dark:text-white shadow-sm flex items-center justify-center">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="py-20 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
           <span className="material-symbols-outlined text-primary text-5xl mb-6 opacity-30">format_quote</span>
           <h2 className="text-2xl font-medium text-slate-600 dark:text-slate-300 italic leading-relaxed">"The attention to detail for the {data.title.toLowerCase()} was phenomenal. Every corner of our premises was restored to showroom condition."</h2>
           <p className="mt-6 font-black text-slate-900 dark:text-white uppercase tracking-widest text-sm">— UAE Business Client</p>
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-slate-900 py-16">
        <div className="max-w-[1280px] mx-auto px-4 md:px-10 lg:px-40">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-2xl font-black text-white sm:text-3xl">Ready for a spotless {data.title}?</h2>
              <p className="mt-2 text-slate-400">Join over 1,000+ happy clients who trust AMB for their premium cleaning needs.</p>
            </div>
            <button onClick={() => setView('contact')} className="flex items-center justify-center rounded-lg bg-primary h-12 px-8 text-base font-bold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-105 whitespace-nowrap">
              Book This Service
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc, color = 'text-primary' }: any) => (
  <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
    <div className={`mb-6 size-12 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800 ${color}`}>
      <span className="material-symbols-outlined text-3xl">{icon}</span>
    </div>
    <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">{title}</h3>
    <p className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

export default ServiceDetailPage;
