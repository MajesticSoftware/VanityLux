'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <section id="contact" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-gold/5" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.4em] uppercase">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-extralight text-white mt-4 tracking-[0.1em]">
            Book an Appointment
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6" />
          <p className="text-white/60 max-w-xl mx-auto mt-6 font-light">
            Schedule a private consultation with our jewelry experts. 
            We&apos;ll help you find the perfect piece for any occasion.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white/50 text-xs tracking-[0.2em] uppercase mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:border-gold focus:outline-none transition-colors duration-300"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="block text-white/50 text-xs tracking-[0.2em] uppercase mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:border-gold focus:outline-none transition-colors duration-300"
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white/50 text-xs tracking-[0.2em] uppercase mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:border-gold focus:outline-none transition-colors duration-300"
                placeholder="(123) 456-7890"
              />
            </div>
            <div>
              <label className="block text-white/50 text-xs tracking-[0.2em] uppercase mb-2">
                Service Interest
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:border-gold focus:outline-none transition-colors duration-300 appearance-none cursor-pointer"
                required
              >
                <option value="" className="bg-black">Select a service</option>
                <option value="engagement" className="bg-black">Engagement Rings</option>
                <option value="wedding" className="bg-black">Wedding Bands</option>
                <option value="custom" className="bg-black">Custom Design</option>
                <option value="consultation" className="bg-black">General Consultation</option>
                <option value="event" className="bg-black">Private Event</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-white/50 text-xs tracking-[0.2em] uppercase mb-2">
              Message
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={5}
              className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:border-gold focus:outline-none transition-colors duration-300 resize-none"
              placeholder="Tell us about what you're looking for..."
            />
          </div>

          <div className="text-center pt-4">
            <button
              type="submit"
              className="px-12 py-4 bg-gold text-black text-sm tracking-[0.2em] uppercase font-medium hover:bg-white transition-all duration-300"
            >
              Request Appointment
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  )
}
