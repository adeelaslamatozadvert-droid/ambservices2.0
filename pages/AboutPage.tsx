
import React from 'react';

interface AboutPageProps {
  setView: (view: 'home' | 'about' | 'services' | 'hourly' | 'contact') => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ setView }) => {
  return (
    <div className="flex flex-col min-h-screen font-display">
      {/* Breadcrumbs */}
      <div className="bg-slate-50 dark:bg-slate-900/50 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex text-sm font-medium text-slate-500 dark:text-slate-400">
            <ol className="flex items-center space-x-2">
              <li><button onClick={() => setView('home')} className="hover:text-primary transition-colors">Home</button></li>
              <li><span className="material-symbols-outlined text-base align-middle">chevron_right</span></li>
              <li><span aria-current="page" className="text-slate-900 dark:text-white">About Us</span></li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <div className="flex flex-col justify-center text-center lg:text-left">
              <div className="inline-flex items-center self-center rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary mb-6 lg:self-start">
                <span className="mr-1 material-symbols-outlined text-base">verified</span>
                Trusted in UAE Since 2019
              </div>
              <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white mb-6">
                Redefining Cleanliness <br className="hidden lg:block"/>
                <span className="text-primary">One Space at a Time</span>
              </h2>
              <p className="mx-auto max-w-xl text-lg text-slate-600 dark:text-slate-300 lg:mx-0">
                Professional, reliable, and hygienic cleaning solutions for residential and commercial spaces across the Emirates. Experience the AMB difference today.
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
                <button onClick={() => setView('services')} className="h-12 rounded-lg bg-primary px-8 text-base font-bold text-white shadow-lg transition-all hover:bg-blue-600">
                  View Our Services
                </button>
                <button onClick={() => setView('contact')} className="flex h-12 items-center justify-center rounded-lg border border-slate-200 bg-white px-8 text-base font-medium text-slate-900 transition-all hover:bg-slate-50 hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700">
                  Learn More
                </button>
              </div>
            </div>
            <div className="relative lg:col-span-1">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 shadow-2xl">
                <div 
                  className="h-full w-full bg-cover bg-center transition-transform hover:scale-105 duration-700" 
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=1200")' }}
                ></div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 hidden lg:flex items-center gap-4 rounded-xl bg-white p-4 shadow-xl dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-green/20 text-accent-green">
                  <span className="material-symbols-outlined">eco</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">Eco-Friendly</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Safe Products Used</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-12 dark:bg-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl font-black text-white sm:text-5xl">5+</span>
              <span className="text-sm font-medium text-primary-light sm:text-base">Years Experience</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl font-black text-white sm:text-5xl">1k+</span>
              <span className="text-sm font-medium text-primary-light sm:text-base">Happy Clients</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl font-black text-white sm:text-5xl">50+</span>
              <span className="text-sm font-medium text-primary-light sm:text-base">Qualified Staff</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl font-black text-white sm:text-5xl">100%</span>
              <span className="text-sm font-medium text-primary-light sm:text-base">Satisfaction Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Values */}
      <section className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">Our Mission & Values</h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              At AMB Cleaning Services, we don't just clean; we care for your environment. Our mission is to deliver spotless results and ensure hygiene safety through our commitment to quality.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {/* Card 1 */}
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-3xl">verified_user</span>
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">Quality Assurance</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                We employ rigorous quality control measures. Our staff is vetted, trained, and monitored to ensure every job meets our high standards.
              </p>
            </div>
            {/* Card 2 */}
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-accent-green-light text-accent-green group-hover:bg-accent-green group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-3xl">sanitizer</span>
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">Hygiene & Safety</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                We use professional-grade equipment and safe, eco-friendly cleaning agents to protect your health and the environment.
              </p>
            </div>
            {/* Card 3 */}
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-3xl">groups</span>
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">Expert Team</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Our team consists of over 50 qualified professionals who are passionate about making your space shine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Image Feature Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-slate-900 text-white shadow-2xl">
            <div className="grid lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <div 
                  className="absolute inset-0 bg-cover bg-center" 
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200")' }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent lg:bg-gradient-to-r"></div>
              </div>
              <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
                <h3 className="text-2xl font-bold sm:text-3xl mb-6">Professional Equipment for Superior Results</h3>
                <p className="text-slate-300 mb-8 text-lg leading-relaxed">
                  We invest in the latest cleaning technology to ensure efficiency and deep cleaning that goes beyond the surface. From industrial vacuums to steam cleaners, our tools are designed to tackle the toughest grime in the UAE's unique climate.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-accent-green shrink-0">check_circle</span>
                    <span className="text-slate-200">Industrial-grade vacuum cleaners for deep dust removal</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-accent-green shrink-0">check_circle</span>
                    <span className="text-slate-200">Steam sanitization for bacteria-free surfaces</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-accent-green shrink-0">check_circle</span>
                    <span className="text-slate-200">Color-coded microfiber cloths to prevent cross-contamination</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">Ready for a spotless space?</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Get in touch with us today for a free consultation and quote. Let AMB Cleaning Services handle the mess while you focus on what matters.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button onClick={() => setView('contact')} className="h-12 rounded-lg bg-primary px-8 text-base font-bold text-white shadow-lg transition-all hover:bg-blue-600">
              Get a Free Quote
            </button>
            <button onClick={() => setView('contact')} className="h-12 rounded-lg border border-slate-300 bg-white px-8 text-base font-medium text-slate-700 shadow-sm transition-all hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
