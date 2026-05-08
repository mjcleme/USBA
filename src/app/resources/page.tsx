export default function Resources() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 text-usba-blue">Resources</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Access comprehensive tools, templates, and support services designed to help school boards govern effectively.
          </p>
        </div>

        {/* Master Boards Certification */}
        <section id="master-boards" className="mb-12 scroll-mt-24">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="bg-usba-gold p-3 rounded-lg mr-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-usba-blue">Master Boards Certification</h2>
                <p className="text-gray-600">Comprehensive training program - Rated 9.1/10 by members</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              The Master Boards Certification program provides essential training covering Open Meeting Law, Land Trust requirements, board ethics, and governance best practices. Complete the program to earn your certification and demonstrate your commitment to effective board service.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 p-4 rounded">
                <h4 className="font-semibold text-usba-blue mb-2">Includes:</h4>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>✓ Open Meeting Law Training (OPMA)</li>
                  <li>✓ Land Trust Training</li>
                  <li>✓ Board Ethics & Governance</li>
                  <li>✓ Annual Continuing Education</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded">
                <h4 className="font-semibold text-usba-blue mb-2">Benefits:</h4>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>✓ Meets State Requirements</li>
                  <li>✓ CEU Credits</li>
                  <li>✓ Certificate of Completion</li>
                  <li>✓ Online & In-Person Options</li>
                </ul>
              </div>
            </div>
            <button className="bg-usba-blue text-white px-6 py-3 rounded font-semibold hover:bg-usba-light-blue transition-colors">
              Access Master Boards Training
            </button>
          </div>
        </section>

        {/* Policy Reference Manual */}
        <section id="policy-manual" className="mb-12 scroll-mt-24">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="bg-usba-gold p-3 rounded-lg mr-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-usba-blue">Policy Reference Manual</h2>
                <p className="text-gray-600">Updated policy templates and guidance - Rated 9.4/10 by members</p>
              </div>
            </div>
            <p className="text-gray-700 mb-6">
              Access comprehensive policy templates, updates, and guidance to help your board develop and maintain effective governance policies. Includes monthly policy webinars to review changes and answer questions.
            </p>
            <div className="bg-blue-50 border-l-4 border-usba-blue p-4 mb-6">
              <p className="text-sm text-gray-700">
                <strong>Monthly Policy Webinars:</strong> Join our highly-rated monthly sessions to stay current with policy changes, legal updates, and best practices.
              </p>
            </div>
            <button className="bg-usba-blue text-white px-6 py-3 rounded font-semibold hover:bg-usba-light-blue transition-colors">
              Access Policy Manual
            </button>
          </div>
        </section>

        {/* Superintendent & BA Services */}
        <section id="superintendent-search" className="mb-12 scroll-mt-24">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-usba-blue mb-6">Superintendent & Business Administrator Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Superintendent Search */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-usba-blue mb-3">Superintendent Search</h3>
                <p className="text-gray-700 mb-4">
                  Professional search services to help you find the right leader for your district. Rated 8.7/10 by districts who have used this service.
                </p>
                <ul className="space-y-2 text-sm text-gray-700 mb-4">
                  <li>✓ Candidate Screening</li>
                  <li>✓ Interview Coordination</li>
                  <li>✓ Background Checks</li>
                  <li>✓ Contract Negotiation Support</li>
                </ul>
                <button className="w-full bg-usba-light-blue text-white px-4 py-2 rounded font-semibold hover:bg-usba-blue transition-colors">
                  Learn More
                </button>
              </div>

              {/* BA Search */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-usba-blue mb-3">Business Administrator Search</h3>
                <p className="text-gray-700 mb-4">
                  Specialized search services for finding qualified business administrators. Rated 8.8/10 by districts.
                </p>
                <ul className="space-y-2 text-sm text-gray-700 mb-4">
                  <li>✓ Targeted Recruitment</li>
                  <li>✓ Credential Verification</li>
                  <li>✓ Reference Checking</li>
                  <li>✓ Transition Support</li>
                </ul>
                <button className="w-full bg-usba-light-blue text-white px-4 py-2 rounded font-semibold hover:bg-usba-blue transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Evaluation Services */}
        <section id="evaluations" className="mb-12 scroll-mt-24">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-usba-blue mb-6">Evaluation Tools & Templates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Superintendent Evaluation */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-usba-blue mb-3">Superintendent Evaluation</h3>
                <p className="text-gray-700 mb-4">
                  Comprehensive evaluation templates and rubrics to conduct meaningful, substantive performance reviews.
                </p>
                <button className="bg-usba-blue text-white px-6 py-2 rounded font-semibold hover:bg-usba-light-blue transition-colors">
                  Download Template
                </button>
              </div>

              {/* BA Evaluation */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-usba-blue mb-3">Business Administrator Evaluation</h3>
                <p className="text-gray-700 mb-4">
                  Tailored evaluation tools focused on financial management, compliance, and operational effectiveness.
                </p>
                <button className="bg-usba-blue text-white px-6 py-2 rounded font-semibold hover:bg-usba-light-blue transition-colors">
                  Download Template
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Resources */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-usba-blue mb-6">Additional Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-bold text-usba-blue mb-2">Guide to Effective School Boards</h4>
                <p className="text-sm text-gray-700 mb-3">Essential handbook for board governance and operations.</p>
                <a href="#" className="text-usba-light-blue hover:text-usba-blue text-sm font-semibold">Download PDF →</a>
              </div>
              <div>
                <h4 className="font-bold text-usba-blue mb-2">AXISPLUS Benefits</h4>
                <p className="text-sm text-gray-700 mb-3">Exclusive member discounts and benefits program.</p>
                <a href="#" className="text-usba-light-blue hover:text-usba-blue text-sm font-semibold">Learn More →</a>
              </div>
              <div>
                <h4 className="font-bold text-usba-blue mb-2">Individual Board Training</h4>
                <p className="text-sm text-gray-700 mb-3">Customized training sessions with USBA officers for your board.</p>
                <a href="#" className="text-usba-light-blue hover:text-usba-blue text-sm font-semibold">Request Training →</a>
              </div>
            </div>
          </div>
        </section>

        {/* Need Help */}
        <div className="bg-usba-blue text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Need Help Finding Resources?</h3>
          <p className="mb-6">Our team is here to help you navigate our resources and find what you need.</p>
          <a href="/contact" className="inline-block bg-usba-gold text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors">
            Contact Us
          </a>
        </div>
      </div>
    </div>
  )
}
