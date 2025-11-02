"use client"

import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import FeaturedProducts from "./components/FeaturedProducts"
import Testimonials from "./components/Testimonials"
import Footer from "./components/Footer"
import "./App.css"

function App() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <Hero scrollY={scrollY} />
      <FeaturedProducts />
      <Testimonials scrollY={scrollY} />
      <Footer />
    </div>
  )
}

export default App

