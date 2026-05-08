export default function Training() {
  const trainingTopics = [
    {
      category: 'Legal & Compliance',
      priority: 'High Demand',
      topics: [
        { name: 'Legal Issues', demand: '59%' },
        { name: 'Open Meeting Law Training', demand: '38%' },
        { name: 'Board Ethics', demand: '36%' },
      ]
    },
    {
      category: 'Financial Management',
      priority: 'Critical Need',
      topics: [
        { name: 'Truth in Taxation', demand: '57%' },
        { name: 'School Finance', demand: '47%' },
        { name: 'How State Appropriations Work', demand: '56%' },
      ]
    },
    {
      category: 'Governance & Leadership',
      priority: 'High Priority',
      topics: [
        { name: 'Board Policy Development', demand: '52%' },
        { name: 'Board-Superintendent Relationship', demand: '42%' },
        { name: 'Board President/Vice President Training', demand: '32%' },
        { name: 'Strategic Planning', demand: '33%' },
      ]
    },
    {
      category: 'Community Relations',
      priority: 'Growing Need',
      topics: [
        { name: 'Building Trust with Your Community', demand: '53%' },
        { name: 'Public Relations/Social Media', demand: '44%' },
        { name: 'Effective Collaboration', demand: '36%' },
      ]
    },
  ]

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 text-usba-blue">Training Opportunities</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            USBA provides comprehensive training designed to help board members be more effective in their roles. Our training programs are based on member feedback and aligned with the challenges you face.
          </p>
        </div>

        {/* Training Programs Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="text-4xl font-bold text-usba-blue mb-2">75+</div>
            <div className="text-gray-600">Annual Training Sessions</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="text-4xl font-bold text-usba-blue mb-2">500+</div>
            <div className="text-gray-600">Board Members Trained</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="text-4xl font-bold text-usba-blue mb-2">8.5/10</div>
            <div className="text-gray-600">Average Training Rating</div>
          </div>
        </div>

        {/* Priority Training Topics */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-usba-blue">Priority Training Topics</h2>
          <p className="text-gray-600 mb-6">Based on 2026 Needs Assessment - Topics ranked by member demand</p>

          <div className="space-y-6">
            {trainingTopics.map((category, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-usba-blue to-usba-light-blue text-white p-4 flex justify-between items-center">
                  <h3 className="text-xl font-bold">{category.category}</h3>
                  <span className="bg-usba-gold text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                    {category.priority}
                  </span>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    {category.topics.map((topic, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                        <span className="font-medium text-gray-800">{topic.name}</span>
                        <div className="flex items-center space-x-4">
                          <span className="text-sm text-gray-600">{topic.demand} member demand</span>
                          <button className="bg-usba-light-blue text-white px-4 py-1 rounded text-sm font-semibold hover:bg-usba-blue transition-colors">
                            View Training
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* New Board Member Training */}
        <div className="mb-12">
          <div className="bg-usba-blue text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">New Board Member Institute</h2>
            <p className="text-lg mb-6">
              Comprehensive onboarding program for new school board members. Rated 8.9/10 by participants.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="font-bold mb-3">Required Topics:</h4>
                <ul className="space-y-2 text-sm">
                  <li>✓ Board Roles & Responsibilities</li>
                  <li>✓ Open Meeting Law (OPMA)</li>
                  <li>✓ Board Ethics & Conduct</li>
                  <li>✓ Board-Superintendent Relationship</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-3">Additional Sessions:</h4>
                <ul className="space-y-2 text-sm">
                  <li>✓ School Finance Basics</li>
                  <li>✓ Policy Development</li>
                  <li>✓ Strategic Planning</li>
                  <li>✓ Working with the Public</li>
                </ul>
              </div>
            </div>
            <button className="bg-usba-gold text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors">
              Register for Next Institute
            </button>
          </div>
        </div>

        {/* Mentorship Program */}
        <div className="mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-usba-blue mb-4">Board Member Mentorship Program</h2>
            <p className="text-gray-700 mb-6">
              Connect with experienced board members for one-on-one guidance and support.
              <span className="font-semibold text-usba-blue"> 41% of experienced board members are willing to serve as mentors.</span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="border-l-4 border-usba-gold pl-4">
                <h4 className="font-bold text-usba-blue mb-2">For New Board Members:</h4>
                <p className="text-gray-700 text-sm">
                  Get paired with an experienced mentor who can answer questions, share insights, and help you navigate your first year on the board.
                </p>
              </div>
              <div className="border-l-4 border-usba-blue pl-4">
                <h4 className="font-bold text-usba-blue mb-2">For Experienced Members:</h4>
                <p className="text-gray-700 text-sm">
                  Share your knowledge and help strengthen board governance across Utah by mentoring new board members.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="bg-usba-blue text-white px-6 py-3 rounded font-semibold hover:bg-usba-light-blue transition-colors">
                Request a Mentor
              </button>
              <button className="bg-white border-2 border-usba-blue text-usba-blue px-6 py-3 rounded font-semibold hover:bg-gray-50 transition-colors">
                Become a Mentor
              </button>
            </div>
          </div>
        </div>

        {/* Custom Training */}
        <div className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-usba-blue mb-4">Custom Board Training</h2>
          <p className="text-gray-700 mb-6">
            USBA offers customized training sessions for individual boards, tailored to your specific needs and challenges.
            Rated 7.0/10 by boards who have used this service.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded shadow">
              <h4 className="font-semibold text-usba-blue mb-2">Board Retreats</h4>
              <p className="text-sm text-gray-600">Strategic planning and team building sessions</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h4 className="font-semibold text-usba-blue mb-2">Topic-Specific Training</h4>
              <p className="text-sm text-gray-600">Focused sessions on specific challenges</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h4 className="font-semibold text-usba-blue mb-2">Conflict Resolution</h4>
              <p className="text-sm text-gray-600">Facilitated sessions to address board dynamics</p>
            </div>
          </div>
          <button className="bg-usba-blue text-white px-6 py-3 rounded font-semibold hover:bg-usba-light-blue transition-colors">
            Request Custom Training
          </button>
        </div>
      </div>
    </div>
  )
}
