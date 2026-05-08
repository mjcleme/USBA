export default function Legislative() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 text-usba-blue">Legislative Advocacy</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            USBA represents Utah school boards at the state Capitol, advocating for policies that support effective governance and quality education for all students.
          </p>
        </div>

        {/* Legislative Program Rating */}
        <div className="bg-yellow-50 border-l-4 border-usba-gold p-6 mb-12">
          <h3 className="text-lg font-bold text-gray-900 mb-2">🔧 We're Working to Improve</h3>
          <p className="text-gray-700">
            Your feedback from the 2026 Needs Assessment showed that legislative advocacy is a top priority (rated 3.39/5 importance), but effectiveness needs improvement. We're committed to:
          </p>
          <ul className="mt-3 space-y-1 text-sm text-gray-700">
            <li>• More timely communication during legislative sessions</li>
            <li>• Weekly JLC (Joint Legislative Committee) position reports</li>
            <li>• Better coordination with legislators</li>
            <li>• Enhanced grassroots advocacy support</li>
          </ul>
        </div>

        {/* Key Programs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Joint Legislative Committee */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-usba-blue mb-4">Joint Legislative Committee (JLC)</h2>
            <p className="text-gray-700 mb-4">
              The JLC brings together representatives from USBA, USSA (Utah School Superintendents Association), and UASBO (Utah Association of School Business Officials) to coordinate public education advocacy.
            </p>
            <div className="bg-gray-50 p-4 rounded mb-4">
              <h4 className="font-semibold text-usba-blue mb-2">What We Do:</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Review proposed legislation</li>
                <li>✓ Develop unified positions</li>
                <li>✓ Coordinate testimony and advocacy</li>
                <li>✓ Track bills affecting education</li>
              </ul>
            </div>
            <p className="text-sm text-gray-600 italic">
              Rated 8.3/10 by members who participate
            </p>
          </div>

          {/* Day on the Hill */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-usba-blue mb-4">Day on the Hill</h2>
            <p className="text-gray-700 mb-4">
              Our annual advocacy day brings school board members to the Capitol to meet with legislators, learn about pending bills, and make their voices heard.
            </p>
            <div className="bg-gray-50 p-4 rounded mb-4">
              <h4 className="font-semibold text-usba-blue mb-2">What to Expect:</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Legislative briefings</li>
                <li>✓ Scheduled legislator meetings</li>
                <li>✓ Capitol tours</li>
                <li>✓ Advocacy training</li>
              </ul>
            </div>
            <p className="text-sm text-gray-600 italic">
              Rated 8.5/10 by attending board members
            </p>
          </div>
        </div>

        {/* Legislative Priorities */}
        <div className="mb-12">
          <div className="bg-usba-blue text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-6">2026 Legislative Priorities</h2>
            <p className="mb-6">Developed through the Delegate Assembly with input from school boards across Utah.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold mb-3 text-usba-gold">Funding & Resources</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Adequate and equitable school funding</li>
                  <li>• Facilities funding and capital improvements</li>
                  <li>• Transportation funding</li>
                  <li>• Special education funding</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3 text-usba-gold">Governance & Policy</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Local control and flexibility</li>
                  <li>• Board authority and responsibilities</li>
                  <li>• Accountability measures</li>
                  <li>• Policy implementation timelines</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-white/20">
              <p className="text-sm">
                Full legislative priorities are developed and approved by delegates at the annual Delegate Assembly.
              </p>
            </div>
          </div>
        </div>

        {/* How to Get Involved */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-usba-blue mb-6">How to Get Involved</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-4xl mb-4">📧</div>
              <h3 className="text-xl font-bold text-usba-blue mb-3">Stay Informed</h3>
              <p className="text-gray-700 text-sm mb-4">
                Subscribe to legislative updates and alerts during the session to stay current on bills affecting education.
              </p>
              <button className="text-usba-light-blue hover:text-usba-blue font-semibold text-sm">
                Subscribe Now →
              </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-4xl mb-4">🗣️</div>
              <h3 className="text-xl font-bold text-usba-blue mb-3">Contact Legislators</h3>
              <p className="text-gray-700 text-sm mb-4">
                Learn how to effectively communicate with your legislators about issues affecting your district.
              </p>
              <button className="text-usba-light-blue hover:text-usba-blue font-semibold text-sm">
                Get Tips →
              </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-4xl mb-4">🏛️</div>
              <h3 className="text-xl font-bold text-usba-blue mb-3">Attend Events</h3>
              <p className="text-gray-700 text-sm mb-4">
                Participate in Day on the Hill, JLC meetings, and other legislative events throughout the year.
              </p>
              <button className="text-usba-light-blue hover:text-usba-blue font-semibold text-sm">
                View Events →
              </button>
            </div>
          </div>
        </div>

        {/* Legislative Resources */}
        <div className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-usba-blue mb-6">Legislative Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-usba-blue mb-3">Bill Tracking</h4>
              <p className="text-sm text-gray-700 mb-3">
                Monitor education-related bills, track JLC positions, and stay updated on legislative action.
              </p>
              <a href="https://le.utah.gov" target="_blank" rel="noopener noreferrer" className="text-usba-light-blue hover:text-usba-blue font-semibold text-sm">
                Utah Legislature Website →
              </a>
            </div>
            <div>
              <h4 className="font-bold text-usba-blue mb-3">Advocacy Training</h4>
              <p className="text-sm text-gray-700 mb-3">
                Learn effective advocacy techniques, how to testify at committee hearings, and build relationships with legislators.
              </p>
              <a href="/training" className="text-usba-light-blue hover:text-usba-blue font-semibold text-sm">
                View Training Options →
              </a>
            </div>
            <div>
              <h4 className="font-bold text-usba-blue mb-3">Policy Alerts</h4>
              <p className="text-sm text-gray-700 mb-3">
                Receive timely alerts about bills that require immediate action or board awareness.
              </p>
              <button className="text-usba-light-blue hover:text-usba-blue font-semibold text-sm">
                Sign Up for Alerts →
              </button>
            </div>
            <div>
              <h4 className="font-bold text-usba-blue mb-3">Sample Communications</h4>
              <p className="text-sm text-gray-700 mb-3">
                Access templates and examples for contacting legislators, testifying, and writing position statements.
              </p>
              <button className="text-usba-light-blue hover:text-usba-blue font-semibold text-sm">
                Download Templates →
              </button>
            </div>
          </div>
        </div>

        {/* Contact Legislative Team */}
        <div className="mt-12 bg-usba-blue text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Questions About Legislative Issues?</h3>
          <p className="mb-6">Our legislative team is here to help answer questions and provide guidance.</p>
          <a href="/contact" className="inline-block bg-usba-gold text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors">
            Contact Legislative Team
          </a>
        </div>
      </div>
    </div>
  )
}
