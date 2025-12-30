
import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc] dark:bg-background-dark font-sans antialiased text-slate-900 dark:text-slate-100">
      {/* Hero Section */}
      <section className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white mb-6">
            Get in <span className="text-[#137fec]">Touch</span>
          </h1>
          <p className="text-slate-500 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Have questions about our services or need a custom quote? Our team is here to help you create a cleaner, happier space.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Information Column */}
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white">Contact Information</h2>
                <p className="text-slate-500 dark:text-gray-400">
                  Feel free to reach out through any of our contact channels. Our friendly staff will respond within 24 hours.
                </p>
              </div>

              <div className="flex flex-col gap-8">
                <ContactInfoItem 
                  icon="location_on" 
                  title="Our Office" 
                  desc="Silver Tower, 14th Floor, Business Bay, Dubai, UAE" 
                />
                <ContactInfoItem 
                  icon="call" 
                  title="Call Us" 
                  desc="+971 50 123 4567" 
                />
                <ContactInfoItem 
                  icon="mail" 
                  title="Email Us" 
                  desc="info@ambcleaning.com" 
                />
                <ContactInfoItem 
                  icon="schedule" 
                  title="Working Hours" 
                  desc="Monday - Sunday: 8:00 AM - 8:00 PM" 
                />
              </div>

              {/* Map Placeholder */}
              <div className="mt-4 rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-800 aspect-video relative group">
                <div className="absolute inset-0 bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-2 text-slate-400 group-hover:text-[#137fec] transition-colors">
                    <span className="material-symbols-outlined text-4xl">map</span>
                    <span className="font-bold">Google Maps Placeholder</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100 dark:border-gray-700">
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-gray-300">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-slate-900 focus:ring-2 focus:ring-[#137fec] focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-gray-300">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className="h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-slate-900 focus:ring-2 focus:ring-[#137fec] focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-gray-300">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+971 50 000 0000"
                      className="h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-slate-900 focus:ring-2 focus:ring-[#137fec] focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-gray-300">Service Required</label>
                    <select className="h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-slate-900 focus:ring-2 focus:ring-[#137fec] focus:border-transparent outline-none transition-all cursor-pointer">
                      <option>Hourly Cleaning</option>
                      <option>Residential Cleaning</option>
                      <option>Commercial Cleaning</option>
                      <option>Deep Cleaning</option>
                      <option>Sofa & Carpet</option>
                      <option>Disinfection</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-gray-300">Your Message</label>
                  <textarea 
                    rows={4} 
                    placeholder="Tell us about your cleaning needs..."
                    className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-slate-900 focus:ring-2 focus:ring-[#137fec] focus:border-transparent outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button className="bg-[#137fec] hover:bg-blue-600 text-white h-14 rounded-xl font-black text-lg shadow-xl shadow-[#137fec]/20 transition-all transform hover:-translate-y-1 mt-4">
                  Send Message
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Quote / Testimonial Strip */}
      <section className="bg-[#137fec] py-12">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className="text-white text-xl md:text-2xl font-medium italic opacity-90">
            "Their customer service is just as sparkling as their cleaning. Highly impressed with the responsiveness!"
          </p>
          <p className="text-blue-100 font-bold mt-4 uppercase tracking-widest text-sm">— Michael T., Business Bay</p>
        </div>
      </section>
    </div>
  );
};

const ContactInfoItem: React.FC<{ icon: string, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="flex gap-6 items-start group">
    <div className="size-14 rounded-2xl bg-[#137fec]/10 flex items-center justify-center text-[#137fec] shrink-0 transition-all duration-300 group-hover:bg-[#137fec] group-hover:text-white">
      <span className="material-symbols-outlined text-3xl">{icon}</span>
    </div>
    <div className="flex flex-col gap-1">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
      <p className="text-slate-500 dark:text-gray-400 text-base leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default ContactPage;
