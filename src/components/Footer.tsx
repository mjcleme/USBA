import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center mb-4">
              <div className="relative h-12 w-12 mr-3">
                <img
                  src="/usba-logo.jpg"
                  alt="USBA"
                  className="h-full w-full object-contain brightness-0 invert"
                />
              </div>
              <h3 className="text-xl font-bold text-usba-gold">USBA</h3>
            </div>
            <p className="text-gray-400 text-sm">
              Utah School Boards Association - Building Better Boards through training, resources, and advocacy.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/events" className="text-gray-400 hover:text-usba-gold">Events Calendar</Link></li>
              <li><Link href="/resources" className="text-gray-400 hover:text-usba-gold">Resources</Link></li>
              <li><Link href="/training" className="text-gray-400 hover:text-usba-gold">Training</Link></li>
              <li><Link href="/legislative" className="text-gray-400 hover:text-usba-gold">Legislative Info</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/resources#master-boards" className="text-gray-400 hover:text-usba-gold">Master Boards Certification</Link></li>
              <li><Link href="/resources#policy-manual" className="text-gray-400 hover:text-usba-gold">Policy Manual</Link></li>
              <li><Link href="/resources#superintendent-search" className="text-gray-400 hover:text-usba-gold">Superintendent Search</Link></li>
              <li><Link href="/resources#evaluations" className="text-gray-400 hover:text-usba-gold">Evaluations</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Utah School Boards Association</li>
              <li>Email: <a href="mailto:info@usba.cc" className="hover:text-usba-gold">info@usba.cc</a></li>
              <li className="pt-4">
                <Link href="/contact" className="inline-block bg-usba-gold text-gray-900 px-4 py-2 rounded hover:bg-yellow-500 transition-colors">
                  Get in Touch
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Utah School Boards Association. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
