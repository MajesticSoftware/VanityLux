'use client'

import { motion } from 'framer-motion'

const collections = [
  {
    title: 'Diamond Rings',
    description: 'Timeless elegance for eternal moments',
    icon: '💎',
    featured: true
  },
  {
    title: 'Necklaces',
    description: 'Statement pieces that captivate',
    icon: '✨',
    featured: false
  },
  {
    title: 'Earrings',
    description: 'Delicate brilliance for every occasion',
    icon: '💫',
    featured: false
  },
  {
    title: 'Bracelets',
    description: 'Adorning wrists with luxury',
    icon: '⭐',
    featured: false
  },
  {
    title: 'Watches',
    description: 'Precision meets prestige',
    icon: '🌟',
    featured: false
  },
  {
    title: 'Custom Design',
    description: 'Your vision, our craftsmanship',
    icon: '💠',
    featured: true
  },
]

export default function Collections() {
  return (
    <section id="collections" className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.4em] uppercase">Discover</span>
          <h2 className="text-4xl md:text-5xl font-extralight text-white mt-4 tracking-[0.1em]">
            Our Collections
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6" />
          <p className="text-white/60 max-w-2xl mx-auto mt-6 font-light">
            Each piece in our collection is carefully selected to represent the highest 
            standards of quality, craftsmanship, and timeless design.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`group relative p-8 border border-white/10 hover:border-gold/50 transition-all duration-500 cursor-pointer ${
                collection.featured ? 'bg-gradient-to-br from-gold/10 to-transparent' : 'bg-white/5'
              }`}
            >
              {collection.featured && (
                <div className="absolute top-4 right-4 text-xs text-gold tracking-[0.2em] uppercase">
                  Featured
                </div>
              )}
              <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {collection.icon}
              </div>
              <h3 className="text-xl text-white font-light tracking-[0.1em] mb-3">
                {collection.title}
              </h3>
              <p className="text-white/50 text-sm font-light">
                {collection.description}
              </p>
              <div className="mt-6 flex items-center text-gold text-sm tracking-[0.15em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>Explore</span>
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
