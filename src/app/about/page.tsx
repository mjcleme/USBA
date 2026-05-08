export default function About() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 text-usba-blue">About USBA</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            The Utah School Boards Association is a professional organization dedicated to supporting school board members across Utah with training, resources, and advocacy.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-usba-blue mb-4">Our Mission</h2>
            <p className="text-gray-700">
              To build better boards by providing comprehensive training, resources, and advocacy that empowers school board members to govern effectively and serve their communities with excellence.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-usba-blue mb-4">Our Vision</h2>
            <p className="text-gray-700">
              Excellence in education governance through informed, skilled, and ethical school board leadership that puts student success at the center of every decision.
            </p>
          </div>
        </div>

        {/* What We Do */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-usba-blue mb-6">What We Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-usba-blue to-usba-light-blue text-white p-6 rounded-lg">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-bold mb-3">Training & Development</h3>
              <p className="text-sm">
                Comprehensive training programs including Master Boards Certification, new board member institutes, and specialized workshops.
              </p>
            </div>
            <div className="bg-gradient-to-br from-usba-blue to-usba-light-blue text-white p-6 rounded-lg">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-bold mb-3">Resources & Support</h3>
              <p className="text-sm">
                Policy manuals, evaluation tools, search services, and ongoing support to help boards govern effectively.
              </p>
            </div>
            <div className="bg-gradient-to-br from-usba-blue to-usba-light-blue text-white p-6 rounded-lg">
              <div className="text-4xl mb-4">🏛️</div>
              <h3 className="text-xl font-bold mb-3">Legislative Advocacy</h3>
              <p className="text-sm">
                Representing school boards at the state Capitol, tracking legislation, and coordinating advocacy efforts.
              </p>
            </div>
          </div>
        </div>

        {/* By the Numbers */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-usba-blue mb-6">USBA by the Numbers</h2>
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold text-usba-blue mb-2">40+</div>
                <div className="text-gray-600 text-sm">School Districts</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-usba-blue mb-2">500+</div>
                <div className="text-gray-600 text-sm">Board Members</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-usba-blue mb-2">75+</div>
                <div className="text-gray-600 text-sm">Annual Events</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-usba-blue mb-2">84%</div>
                <div className="text-gray-600 text-sm">Complete Master Boards</div>
              </div>
            </div>
          </div>
        </div>

        {/* Member Satisfaction */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-usba-blue mb-6">Member Feedback (2026 Needs Assessment)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold text-usba-blue mb-4">What's Working Well</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Annual Conference rated 9.1/10 (most valued event)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Policy Reference Manual rated 9.4/10</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Master Boards Certification rated 9.1/10</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Leadership Academy rated 9.5/10</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>90% read monthly newsletter</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold text-usba-blue mb-4">Areas for Improvement</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">⚠</span>
                  <span>Website calendar needs better updates and Zoom links</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">⚠</span>
                  <span>Legislative advocacy effectiveness</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">⚠</span>
                  <span>More timely legislative session communication</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">⚠</span>
                  <span>Resources easier to find and navigate</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">⚠</span>
                  <span>Board member mentorship program</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Governance */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-usba-blue mb-6">Governance & Leadership</h2>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold text-usba-blue mb-4">Board of Directors</h3>
            <p className="text-gray-700 mb-6">
              USBA is governed by a Board of Directors comprised of school board members from districts across Utah, ensuring that the association represents the diverse needs of its members.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="bg-gray-100 w-32 h-32 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-4xl">👤</span>
                </div>
                <h4 className="font-bold text-usba-blue">President</h4>
                <p className="text-sm text-gray-600">Board leadership</p>
              </div>
              <div className="text-center">
                <div className="bg-gray-100 w-32 h-32 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-4xl">👤</span>
                </div>
                <h4 className="font-bold text-usba-blue">Vice President</h4>
                <p className="text-sm text-gray-600">Board leadership</p>
              </div>
              <div className="text-center">
                <div className="bg-gray-100 w-32 h-32 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-4xl">👥</span>
                </div>
                <h4 className="font-bold text-usba-blue">Board Members</h4>
                <p className="text-sm text-gray-600">Regional representation</p>
              </div>
            </div>
          </div>
        </div>

        {/* Partner Organizations */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-usba-blue mb-6">Partner Organizations</h2>
          <div className="bg-gray-50 p-8 rounded-lg">
            <p className="text-gray-700 mb-6">
              USBA collaborates with other education organizations to strengthen public education in Utah:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded shadow">
                <h4 className="font-bold text-usba-blue mb-2">USSA</h4>
                <p className="text-sm text-gray-600">Utah School Superintendents Association</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h4 className="font-bold text-usba-blue mb-2">UASBO</h4>
                <p className="text-sm text-gray-600">Utah Association of School Business Officials</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h4 className="font-bold text-usba-blue mb-2">USBE</h4>
                <p className="text-sm text-gray-600">Utah State Board of Education</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h4 className="font-bold text-usba-blue mb-2">NSBA</h4>
                <p className="text-sm text-gray-600">National School Boards Association</p>
              </div>
            </div>
          </div>
        </div>

        {/* Get Involved */}
        <div className="bg-usba-blue text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Get Involved with USBA</h3>
          <p className="mb-6">
            Whether you're a new board member or experienced leader, there are many ways to engage with USBA and contribute to building better boards across Utah.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="bg-usba-gold text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors">
              Contact Us
            </a>
            <a href="/events" className="bg-white text-usba-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              View Events
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
