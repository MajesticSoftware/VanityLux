'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-gold text-sm tracking-[0.4em] uppercase">About Us</span>
            <h2 className="text-4xl md:text-5xl font-extralight text-white mt-4 tracking-[0.1em] leading-tight">
              A Legacy of <br />
              <span className="text-gold">Brilliance</span>
            </h2>
            <div className="w-24 h-px bg-gold mt-6" />
            
            <div className="mt-8 space-y-6 text-white/70 font-light leading-relaxed">
              <p>
                Step into a polished, beautifully styled studio designed for creators, 
                brands, and professionals seeking a versatile, high-end environment. 
                Located in the heart of Times Square, Vanity Luxe represents the pinnacle 
                of luxury jewelry retail.
              </p>
              <p>
                Our thoughtfully curated space blends elegance and function, featuring 
                clean modern finishes, custom shelving, marble surfaces, and soft velvet 
                seating. Gold accents and illuminated product displays set the tone for 
                upscale experiences.
              </p>
              <p>
                Whether you&apos;re seeking the perfect engagement ring, a statement piece 
                for a special occasion, or simply wish to immerse yourself in the world 
                of fine jewelry, our expert consultants are here to guide you.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-light text-gold">241</div>
                <div className="text-xs text-white/50 tracking-[0.2em] uppercase mt-1">Location</div>
              </div>
              <div>
                <div className="text-3xl font-light text-gold">NYC</div>
                <div className="text-xs text-white/50 tracking-[0.2em] uppercase mt-1">Times Square</div>
              </div>
              <div>
                <div className="text-3xl font-light text-gold">5★</div>
                <div className="text-xs text-white/50 tracking-[0.2em] uppercase mt-1">Rating</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] relative">
              <Image
                src="/images/OverviewLook.jpeg"
                alt="Vanity Luxe Interior"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 border border-gold/30" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 border border-gold/30" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold/10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
