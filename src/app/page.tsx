'use client'

import dynamic from 'next/dynamic'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Collections from '@/components/Collections'
import Gallery from '@/components/Gallery'
import About from '@/components/About'
import Visit from '@/components/Visit'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

const Scene = dynamic(() => import('@/components/Scene'), { 
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 -z-10 bg-black flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
    </div>
  )
})

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Navigation />
      <div className="relative h-screen">
        <Scene />
        <div className="relative z-10">
          <Hero />
        </div>
      </div>
      <Collections />
      <Gallery />
      <About />
      <Visit />
      <Contact />
      <Footer />
    </main>
  )
}
