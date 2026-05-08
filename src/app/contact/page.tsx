'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    district: '',
    role: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert('Form submitted! (This is a demo - form submission would be implemented with your backend)')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4 text-usba-blue">Contact USBA</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're here to support you. Reach out with questions, feedback, or to learn more about our services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="bg-usba-blue text-white p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>

              {/* Email */}
              <div className="mb-6">
                <div className="flex items-center mb-2">
                  <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <h3 className="font-semibold">Email</h3>
                </div>
                <a href="mailto:info@usba.cc" className="text-usba-gold hover:underline">
                  info@usba.cc
                </a>
              </div>

              {/* Office Hours */}
              <div className="mb-6">
                <div className="flex items-center mb-2">
                  <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="font-semibold">Office Hours</h3>
                </div>
                <p className="text-sm">Monday - Friday</p>
                <p className="text-sm">8:00 AM - 5:00 PM MST</p>
              </div>

              {/* Quick Links */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="/resources#master-boards" className="text-usba-gold hover:underline">
                      Master Boards Login
                    </a>
                  </li>
                  <li>
                    <a href="/events" className="text-usba-gold hover:underline">
                      Event Registration
                    </a>
                  </li>
                  <li>
                    <a href="/resources#policy-manual" className="text-usba-gold hover:underline">
                      Policy Manual Access
                    </a>
                  </li>
                  <li>
                    <a href="/legislative" className="text-usba-gold hover:underline">
                      Legislative Updates
                    </a>
                  </li>
                </ul>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="font-semibold mb-3">Connect With Us</h3>
                <div className="flex space-x-4">
                  <a href="#" className="hover:text-usba-gold transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a href="#" className="hover:text-usba-gold transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* FAQs */}
            <div className="mt-8 bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold text-usba-blue mb-4">Frequently Asked</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="/resources#master-boards" className="text-usba-light-blue hover:text-usba-blue font-semibold">
                    How do I access Master Boards?
                  </a>
                </li>
                <li>
                  <a href="/events" className="text-usba-light-blue hover:text-usba-blue font-semibold">
                    When is the Annual Conference?
                  </a>
                </li>
                <li>
                  <a href="/training" className="text-usba-light-blue hover:text-usba-blue font-semibold">
                    What training is required for new board members?
                  </a>
                </li>
                <li>
                  <a href="/resources#policy-manual" className="text-usba-light-blue hover:text-usba-blue font-semibold">
                    How do I access the Policy Manual?
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-usba-blue mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-usba-blue focus:border-transparent"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-usba-blue focus:border-transparent"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="district" className="block text-sm font-semibold text-gray-700 mb-2">
                      School District
                    </label>
                    <input
                      type="text"
                      id="district"
                      name="district"
                      value={formData.district}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-usba-blue focus:border-transparent"
                      placeholder="Your district name"
                    />
                  </div>
                  <div>
                    <label htmlFor="role" className="block text-sm font-semibold text-gray-700 mb-2">
                      Role
                    </label>
                    <select
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-usba-blue focus:border-transparent"
                    >
                      <option value="">Select your role</option>
                      <option value="board-member">Board Member</option>
                      <option value="superintendent">Superintendent</option>
                      <option value="business-admin">Business Administrator</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-usba-blue focus:border-transparent"
                    placeholder="What is this regarding?"
                  />
                </div>

                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-usba-blue focus:border-transparent"
                    placeholder="Tell us how we can help..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-usba-blue text-white py-3 rounded-lg font-semibold hover:bg-usba-light-blue transition-colors"
                >
                  Send Message
                </button>
              </form>

              <p className="mt-6 text-sm text-gray-600 text-center">
                * Required fields. We typically respond within 1-2 business days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
