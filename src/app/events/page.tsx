export default function Events() {
  const events = [
    {
      title: 'January Annual Conference',
      date: 'January 2026',
      location: 'TBD',
      description: 'Our premier annual event featuring keynote speakers, concurrent sessions, networking opportunities, and the latest in educational leadership.',
      rating: '9.1/10 average rating',
      highlights: ['Keynote Speakers', 'Workshop Sessions', 'Networking', 'CEU Credits'],
    },
    {
      title: 'Day on the Hill',
      date: 'February 2026',
      location: 'Utah State Capitol',
      description: 'Connect with state legislators, learn about pending education legislation, and advocate for public education.',
      rating: '8.5/10 average rating',
      highlights: ['Legislative Briefings', 'Capitol Tours', 'Legislator Meetings', 'Advocacy Training'],
    },
    {
      title: 'New Board Member Institute',
      date: 'Multiple Dates',
      location: 'Various Locations',
      description: 'Comprehensive training for new school board members covering governance, policy, finance, and legal responsibilities.',
      rating: '8.9/10 average rating',
      highlights: ['Board Governance', 'Open Meeting Law', 'School Finance', 'Ethics Training'],
    },
    {
      title: 'Spring Regional Meetings',
      date: 'April 2026',
      location: 'Regional Locations',
      description: 'Convenient regional gatherings for networking, updates, and targeted training sessions.',
      rating: '7.8/10 average rating',
      highlights: ['Regional Updates', 'Networking', 'Targeted Training', 'Q&A Sessions'],
    },
    {
      title: 'Leadership Academy',
      date: 'Fall 2026',
      location: 'Bryce Canyon',
      description: 'Intensive leadership development for board presidents, vice presidents, and aspiring board leaders.',
      rating: '9.5/10 average rating',
      highlights: ['Leadership Skills', 'Team Building', 'Strategic Planning', 'Inspiring Location'],
    },
    {
      title: 'Fall Regional Meetings',
      date: 'September 2026',
      location: 'Regional Locations',
      description: 'Fall updates, legislative preview, and preparation for the upcoming school year challenges.',
      rating: '7.8/10 average rating',
      highlights: ['Legislative Preview', 'Fall Updates', 'Best Practices', 'Networking'],
    },
    {
      title: 'Board President/Vice President Workshop',
      date: 'Various Dates',
      location: 'TBD',
      description: 'Specialized training for board leadership focusing on running effective meetings, board-superintendent relations, and strategic governance.',
      rating: '8.2/10 average rating',
      highlights: ['Meeting Management', 'Leadership Skills', 'Superintendent Relations', 'Conflict Resolution'],
    },
    {
      title: 'Delegate Assembly',
      date: 'TBD',
      location: 'TBD',
      description: 'Annual business meeting where USBA delegates vote on legislative priorities, policies, and association direction.',
      rating: '7.5/10 average rating',
      highlights: ['Policy Voting', 'Legislative Priorities', 'Association Business', 'Member Voice'],
    },
  ]

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 text-usba-blue">Events & Training</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            USBA offers a comprehensive calendar of events designed to support board members throughout the year with training, networking, and professional development opportunities.
          </p>
        </div>

        {/* Event Ratings Summary */}
        <div className="bg-usba-blue text-white p-6 rounded-lg mb-12">
          <h2 className="text-2xl font-bold mb-4">Event Satisfaction Ratings</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-bold text-usba-gold">9.1/10</div>
              <div className="text-sm">Annual Conference (Most Valued)</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-usba-gold">9.5/10</div>
              <div className="text-sm">Leadership Academy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-usba-gold">8.9/10</div>
              <div className="text-sm">New Board Member Institute</div>
            </div>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
              <div className="bg-gradient-to-r from-usba-blue to-usba-light-blue text-white p-6">
                <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
                <div className="flex items-center space-x-4 text-sm">
                  <span>📅 {event.date}</span>
                  <span>📍 {event.location}</span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{event.description}</p>
                <div className="mb-4">
                  <div className="text-sm font-semibold text-usba-gold mb-2">⭐ {event.rating}</div>
                </div>
                <div className="mb-4">
                  <h4 className="font-semibold text-usba-blue mb-2">Highlights:</h4>
                  <div className="flex flex-wrap gap-2">
                    {event.highlights.map((highlight, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
                <button className="w-full bg-usba-gold text-gray-900 py-2 rounded font-semibold hover:bg-yellow-500 transition-colors">
                  Register / Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Calendar Note */}
        <div className="mt-12 bg-yellow-50 border-l-4 border-usba-gold p-6">
          <h3 className="text-lg font-bold text-usba-blue mb-2">📅 Stay Updated</h3>
          <p className="text-gray-700">
            Event dates and registration details are updated regularly. Check back often or contact us for the most current information and Zoom links for virtual sessions.
          </p>
        </div>
      </div>
    </div>
  )
}
