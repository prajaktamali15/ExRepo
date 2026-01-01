"use client";

import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white font-sans">
      {/* Header/Navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
              <span className="text-xl font-bold text-blue-900">E</span>
            </div>
            <h1 className="text-2xl font-bold text-blue-900">Electro<span className="text-yellow-500">Pro</span></h1>
          </div>
          <nav>
            <ul className="flex space-x-8">
              <li><a href="#home" className="text-blue-900 hover:text-yellow-500 font-medium">Home</a></li>
              <li><a href="#services" className="text-blue-900 hover:text-yellow-500 font-medium">Services</a></li>
              <li><a href="#about" className="text-blue-900 hover:text-yellow-500 font-medium">About</a></li>
              <li><a href="#contact" className="text-blue-900 hover:text-yellow-500 font-medium">Contact</a></li>
            </ul>
          </nav>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-2 px-6 rounded-full transition duration-300">
            Call Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-16 md:py-24 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Professional Electrical Services</h1>
            <p className="text-xl mb-8 text-blue-100">Licensed, insured, and experienced electricians ready to handle all your electrical needs safely and efficiently.</p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-full text-lg transition duration-300">
                Get Free Quote
              </button>
              <button className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300">
                View Services
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="bg-white p-2 rounded-xl shadow-2xl">
              <Image
                src="/globe.svg"
                alt="Professional Electrician"
                width={500}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-blue-900">Our Electrical Services</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">We provide comprehensive electrical services for residential, commercial, and industrial clients.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Residential Wiring",
                description: "Complete home electrical installations, rewiring, and upgrades to meet modern electrical needs.",
                icon: "🏠"
              },
              {
                title: "Commercial Services",
                description: "Office and business electrical solutions including lighting, power systems, and safety compliance.",
                icon: "🏢"
              },
              {
                title: "Emergency Repairs",
                description: "24/7 emergency electrical services for urgent repairs and safety issues.",
                icon: "⚡"
              },
              {
                title: "Lighting Installation",
                description: "Interior and exterior lighting design and installation for both aesthetics and functionality.",
                icon: "💡"
              },
              {
                title: "Panel Upgrades",
                description: "Electrical panel replacements and upgrades to accommodate modern power requirements.",
                icon: "🔌"
              },
              {
                title: "Smart Home Systems",
                description: "Installation and setup of smart home electrical systems and automation.",
                icon: "智能家居"
              }
            ].map((service, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-lg transition duration-300 text-center">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-blue-900">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-blue-900">Why Choose Our Electrical Services</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">We stand out from the competition with our commitment to quality and safety.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Licensed & Insured",
                description: "All our electricians are fully licensed and insured for your peace of mind.",
                icon: "✅"
              },
              {
                title: "24/7 Availability",
                description: "Emergency services available around the clock for urgent electrical issues.",
                icon: "⏰"
              },
              {
                title: "Quality Guarantee",
                description: "We stand behind our work with comprehensive warranties on all services.",
                icon: "🔧"
              },
              {
                title: "Fair Pricing",
                description: "Transparent pricing with no hidden fees or surprise charges.",
                icon: "💰"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-blue-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-blue-900">Customer Testimonials</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Don't just take our word for it - hear from our satisfied customers.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "The team was professional and efficient. Fixed our electrical issue quickly and at a fair price. Highly recommend!",
                author: "Sarah Johnson"
              },
              {
                quote: "I've used their services for both home and office. Reliable, knowledgeable, and trustworthy electricians.",
                author: "Michael Chen"
              },
              {
                quote: "Emergency call at 11 PM and they were there within the hour. Saved the day when our breaker kept tripping.",
                author: "Robert Williams"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                <p className="font-bold text-blue-900">- {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Need Electrical Services?</h2>
            <p className="text-xl mb-8 text-blue-100">Contact us today for a free estimate or to schedule your service.</p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="bg-blue-800 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-2">Call Us</h3>
                <p className="text-2xl font-bold text-yellow-400">(555) 123-4567</p>
              </div>
              <div className="bg-blue-800 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-2">Email Us</h3>
                <p className="text-xl text-yellow-400">contact@electropro.com</p>
              </div>
              <div className="bg-blue-800 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-2">Service Area</h3>
                <p className="text-xl text-yellow-400">Metro Area</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-yellow-400">Electro<span className="text-white">Pro</span></h3>
              <p className="text-gray-400">Professional electrical services with a commitment to safety and quality.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="text-gray-400 hover:text-yellow-400">Home</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-yellow-400">Services</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-yellow-400">About</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-yellow-400">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-yellow-400">Residential</a></li>
                <li><a href="#" className="text-gray-400 hover:text-yellow-400">Commercial</a></li>
                <li><a href="#" className="text-gray-400 hover:text-yellow-400">Emergency</a></li>
                <li><a href="#" className="text-gray-400 hover:text-yellow-400">Maintenance</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li>123 Electric Ave</li>
                <li>Electrical City, EC 12345</li>
                <li>(555) 123-4567</li>
                <li>contact@electropro.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} ElectroPro Electrical Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
