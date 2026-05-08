import Link from 'next/link'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-usba-blue to-usba-light-blue text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">Building Better Boards</h1>
            <p className="text-xl mb-8 text-gray-100">
              Supporting Utah school board members with comprehensive training, resources, and advocacy to serve their communities effectively.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/events" className="bg-usba-gold text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors">
                View Events
              </Link>
              <Link href="/resources" className="bg-white text-usba-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Explore Resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-usba-blue mb-2">40+</div>
              <div className="text-gray-600">School Districts</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-usba-blue mb-2">500+</div>
              <div className="text-gray-600">Board Members</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-usba-blue mb-2">75+</div>
              <div className="text-gray-600">Annual Events</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-usba-blue mb-2">24/7</div>
              <div className="text-gray-600">Resource Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-usba-blue">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Master Boards Certification */}
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-usba-gold mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-usba-blue">Master Boards Certification</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive training program covering Open Meeting Law, Land Trust, and essential board governance topics.
              </p>
              <Link href="/resources#master-boards" className="text-usba-light-blue hover:text-usba-blue font-semibold">
                Learn More →
              </Link>
            </div>

            {/* Policy Manual */}
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-usba-gold mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-usba-blue">Policy Reference Manual</h3>
              <p className="text-gray-600 mb-4">
                Up-to-date policy templates and guidance to help boards develop and maintain effective governance policies.
              </p>
              <Link href="/resources#policy-manual" className="text-usba-light-blue hover:text-usba-blue font-semibold">
                Learn More →
              </Link>
            </div>

            {/* Legislative Program */}
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-usba-gold mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-usba-blue">Legislative Advocacy</h3>
              <p className="text-gray-600 mb-4">
                Representing Utah school boards at the Capitol with timely legislative updates and advocacy support.
              </p>
              <Link href="/legislative" className="text-usba-light-blue hover:text-usba-blue font-semibold">
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-usba-blue">Upcoming Events</h2>
            <Link href="/events" className="text-usba-light-blue hover:text-usba-blue font-semibold">
              View All Events →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Event Card 1 */}
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-start space-x-4">
                <div className="bg-usba-blue text-white text-center p-3 rounded">
                  <div className="text-2xl font-bold">Jan</div>
                  <div className="text-sm">2026</div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-usba-blue mb-2">Annual Conference</h3>
                  <p className="text-gray-600 text-sm mb-2">Join us for our premier annual event featuring keynote speakers, workshops, and networking opportunities.</p>
                  <Link href="/events" className="text-usba-light-blue hover:text-usba-blue font-semibold text-sm">
                    Register Now →
                  </Link>
                </div>
              </div>
            </div>

            {/* Event Card 2 */}
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-start space-x-4">
                <div className="bg-usba-blue text-white text-center p-3 rounded">
                  <div className="text-2xl font-bold">Feb</div>
                  <div className="text-sm">2026</div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-usba-blue mb-2">Day on the Hill</h3>
                  <p className="text-gray-600 text-sm mb-2">Connect with legislators and advocate for public education during the legislative session.</p>
                  <Link href="/events" className="text-usba-light-blue hover:text-usba-blue font-semibold text-sm">
                    Learn More →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-usba-blue text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Access our comprehensive resources, register for events, and connect with fellow board members across Utah.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/resources" className="bg-usba-gold text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors">
              Browse Resources
            </Link>
            <Link href="/contact" className="bg-white text-usba-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
