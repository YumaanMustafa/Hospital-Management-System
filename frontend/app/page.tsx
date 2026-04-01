import NavBar from '@/components/NavBar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import WhyChooseUs from '@/components/WhyChooseUs';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <NavBar />
      <Hero />
      <Services />
      <WhyChooseUs />

      {/* Testimonials and Trust Badges Section */}
      <section className="py-20 bg-blue-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-16">
            Testimonials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <p className="text-gray-600 text-sm italic mb-6">
                &quot;International minage your diabetes globally? My patients, whole tntider and comons of a navhobieo.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                <div>
                  <p className="font-bold text-sm text-gray-900">Samoa</p>
                  <p className="text-xs text-gray-500">International patient</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <p className="text-gray-600 text-sm italic mb-6">
                &quot;Glucoses awoleved to compleates he was mmadcal patients with improve the use of our cornmiss.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                <div>
                  <p className="font-bold text-sm text-gray-900">Basa</p>
                  <p className="text-xs text-gray-500">International patient</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <p className="text-gray-600 text-sm italic mb-6">
                &quot;The diabetes and exkesioned war are product to the seacon health senons super offireical patients from patient.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                <div>
                  <p className="font-bold text-sm text-gray-900">Jenny</p>
                  <p className="text-xs text-gray-500">International patient</p>
                </div>
              </div>
            </div>
          </div>

          {/* Badges Row */}
          <div className="flex flex-wrap justify-between items-center gap-8 py-10 border-t border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-full">
                <svg className="w-8 h-8 text-brand-blue" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
              </div>
              <div className="font-bold text-xl leading-tight">HIPAA<br /><span className="text-sm font-normal text-gray-500">compliant</span></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="font-bold text-2xl text-gray-900">ISO</div>
              <div className="text-sm text-gray-500">certified</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500 font-medium">Global patients served:</div>
              <div className="text-4xl font-extrabold text-gray-900">50,000+</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
