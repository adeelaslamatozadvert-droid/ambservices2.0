
import React from 'react';

interface HourlyServicesPageProps {
  setView: (view: 'home' | 'about' | 'services' | 'hourly' | 'contact') => void;
}

const HourlyServicesPage: React.FC<HourlyServicesPageProps> = ({ setView }) => {
  return (
    <div className="flex flex-col min-h-screen font-display bg-white dark:bg-background-dark text-slate-900 dark:text-slate-100">
      {/* Hero Section */}
      <div className="w-full bg-white dark:bg-slate-900">
        <div className="layout-container flex justify-center">
          <div className="flex w-full max-w-[1280px] flex-col px-4 sm:px-10 py-12 sm:py-20 lg:px-40">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="flex flex-col gap-6 text-left">
                <h1 className="text-slate-900 dark:text-white text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  Flexible Hourly Cleaning for Your Home
                </h1>
                <h2 className="text-slate-600 dark:text-slate-300 text-base font-normal leading-relaxed sm:text-lg">
                  Experience a spotless home with our professional, vetted cleaners available at your convenience across the UAE. Pay only for the time you need.
                </h2>
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button onClick={() => setView('contact')} className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-blue-600 text-white text-base font-bold shadow-sm hover:shadow-md transition-all">
                    Request a Quote
                  </button>
                  <div className="flex items-center gap-2 px-2 text-slate-500 dark:text-slate-400 text-sm font-medium">
                    <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                    <span>No hidden fees</span>
                  </div>
                </div>
              </div>
              <div className="w-full">
                <div 
                  className="w-full aspect-[4/3] rounded-2xl bg-center bg-cover shadow-2xl transition-transform hover:scale-[1.02] duration-500" 
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&q=80&w=1200")' }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Signals */}
      <div className="w-full bg-[#f6f7f8] dark:bg-background-dark border-y border-slate-200 dark:border-slate-800">
        <div className="layout-container flex justify-center">
          <div className="flex w-full max-w-[1280px] flex-col px-4 sm:px-10 py-20 lg:px-40">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-3">
                <h2 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight tracking-tight">
                  Why Choose Our Hourly Service?
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-lg max-w-[720px]">
                  We provide trusted cleaning services tailored to your schedule and specific needs.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                <TrustCard icon="verified_user" title="Vetted Staff" desc="All cleaners undergo strict background checks and training." />
                <TrustCard icon="health_and_safety" title="Fully Insured" desc="Your home and property are protected during every visit." />
                <TrustCard icon="medical_services" title="Vaccinated Team" desc="Safety first protocols and health checks for every cleaner." />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Suitable For */}
      <div className="w-full bg-white dark:bg-slate-900">
        <div className="layout-container flex justify-center">
          <div className="flex w-full max-w-[1280px] flex-col px-4 sm:px-10 py-20 lg:px-40">
            <div className="mb-12">
              <h2 className="text-slate-900 dark:text-white text-4xl font-black leading-tight tracking-tight mb-4">Who is this for?</h2>
              <p className="text-slate-500 dark:text-slate-400 text-lg">Our hourly packages are designed to be flexible for various lifestyles.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <UserType 
                img="https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80&w=800"
                title="Busy Professionals"
                desc="Save your weekends for relaxing. We'll handle the weekly tidy-up while you focus on your career."
              />
              <UserType 
                img="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800"
                title="Families"
                desc="Keep your home safe and hygienic for the little ones with regular deep cleaning sessions."
              />
              <UserType 
                img="https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=800"
                title="Event Cleanup"
                desc="Hosting a dinner or party? Let us handle the pre-event sparkle or the post-event mess."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Accordion Section */}
      <div className="w-full bg-[#f6f7f8] dark:bg-background-dark">
        <div className="layout-container flex justify-center">
          <div className="flex w-full max-w-[1280px] flex-col px-4 sm:px-10 py-20 lg:px-40">
            <h2 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight tracking-tight mb-8">What's Included in Hourly Cleaning</h2>
            <div className="flex flex-col gap-4">
              <Accordion title="Living Areas & Bedrooms" icon="chair">
                Comprehensive dusting of all accessible surfaces, vacuuming carpets and rugs, mopping hard floors, making beds with fresh linens (if provided), emptying bins, and general tidying up of clutter.
              </Accordion>
              <Accordion title="Kitchen Cleaning" icon="kitchen">
                Wiping down countertops and exterior of cupboards, cleaning stove top and exterior of appliances (fridge, oven, microwave), scrubbing the sink and taps, and thorough floor mopping.
              </Accordion>
              <Accordion title="Bathroom Sanitization" icon="bathtub">
                Scrubbing and sanitizing toilets, showers, bathtubs, and sinks. Cleaning mirrors and glass surfaces. Wiping down tiles and fixtures to remove limescale and soap scum. Mop and disinfect floors.
              </Accordion>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing & CTA */}
      <div className="w-full bg-white dark:bg-slate-900 py-20">
        <div className="layout-container flex justify-center">
          <div className="w-full max-w-[1280px] px-4 sm:px-10 lg:px-40">
            <div className="bg-primary rounded-3xl p-10 sm:p-16 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-60 h-60 bg-black opacity-10 rounded-full blur-2xl"></div>
              <div className="relative z-10 flex flex-col gap-4">
                <h2 className="text-white text-4xl md:text-5xl font-black tracking-tight leading-tight">Ready for a spotless home?</h2>
                <p className="text-blue-50 text-xl font-medium opacity-90">Book your hourly cleaning service today.</p>
                <div className="mt-4 inline-flex items-center justify-center md:justify-start gap-4 bg-white/10 w-fit px-6 py-3 rounded-2xl backdrop-blur-sm">
                  <span className="text-white font-medium text-lg">Starting from</span>
                  <span className="text-white text-3xl font-black">AED 35<span className="text-lg font-bold text-blue-100">/hr</span></span>
                </div>
              </div>
              <div className="relative z-10 flex flex-col gap-4 w-full md:w-auto">
                <button onClick={() => setView('contact')} className="bg-white text-primary hover:bg-slate-50 h-14 px-10 rounded-xl font-black text-xl shadow-xl transition-all transform hover:-translate-y-1">
                  Get a Quote Now
                </button>
                <p className="text-blue-100 text-sm font-medium opacity-80">Minimum 2 hours required per booking</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TrustCard: React.FC<{ icon: string, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-8 shadow-sm hover:shadow-xl transition-all duration-300">
    <div className="text-primary h-14 w-14 flex items-center justify-center rounded-2xl bg-blue-50 dark:bg-blue-900/30 shrink-0">
      <span className="material-symbols-outlined text-3xl">{icon}</span>
    </div>
    <div className="flex flex-col gap-2">
      <h3 className="text-slate-900 dark:text-white text-xl font-black leading-tight">{title}</h3>
      <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed">{desc}</p>
    </div>
  </div>
);

const UserType: React.FC<{ img: string, title: string, desc: string }> = ({ img, title, desc }) => (
  <div className="flex flex-col items-start gap-6 p-8 rounded-3xl bg-[#f8fafc] dark:bg-slate-800/50 hover:bg-blue-50 dark:hover:bg-slate-800 transition-all duration-300 group">
    <div className="w-full h-52 rounded-2xl bg-cover bg-center mb-2 overflow-hidden shadow-lg">
      <div 
        className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
        style={{ backgroundImage: `url('${img}')` }}
      ></div>
    </div>
    <div className="flex flex-col gap-3">
      <h3 className="text-slate-900 dark:text-white text-2xl font-black">{title}</h3>
      <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">{desc}</p>
    </div>
  </div>
);

const Accordion: React.FC<{ title: string, icon: string, children: React.ReactNode }> = ({ title, icon, children }) => (
  <details className="group flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 open:shadow-xl transition-all duration-300">
    <summary className="flex cursor-pointer items-center justify-between gap-6 p-6 select-none">
      <div className="flex items-center gap-4">
        <div className="size-10 rounded-xl bg-blue-50 dark:bg-slate-700 flex items-center justify-center text-primary group-open:bg-primary group-open:text-white transition-colors duration-300">
          <span className="material-symbols-outlined text-2xl">{icon}</span>
        </div>
        <p className="text-slate-900 dark:text-white text-lg font-bold leading-normal">{title}</p>
      </div>
      <span className="material-symbols-outlined text-slate-400 transition-transform duration-300 group-open:rotate-180">expand_more</span>
    </summary>
    <div className="px-6 pb-8 pl-20">
      <p className="text-slate-600 dark:text-slate-300 text-base font-normal leading-relaxed">
        {children}
      </p>
    </div>
  </details>
);

export default HourlyServicesPage;
