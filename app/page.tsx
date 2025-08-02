"use client"

import type React from "react"
import Link from "next/link"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Rocket,
  Trophy,
  Users,
  Github,
  Linkedin,
  Instagram,
  Star,
  ArrowRight,
  Play,
  Award,
  Zap,
  Brain,
  Cog,
  Menu,
  X,
  ChevronDown,
} from "lucide-react"

// Floating Navbar Component - Mobile Optimized
function FloatingNavbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    const handleScroll = () => setScrolled(window.scrollY > 50)

    checkMobile()
    handleScroll()

    window.addEventListener("resize", checkMobile)
    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("resize", checkMobile)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Vision", href: "#vision" },
    { name: "Projects", href: "/projects" },
    { name: "Achievements", href: "/achievements" },
    { name: "Join", href: "#join" },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      // Mobile-optimized smooth scrolling
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      })

      // Add small delay for mobile browsers
      if (isMobile) {
        setTimeout(() => {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
            inline: "nearest",
          })
        }, 100)
      }
    }
    setIsOpen(false)
  }

  const handleNavigation = (item: { name: string; href: string }) => {
    const isInternalSection = item.href.startsWith("#")

    if (isInternalSection) {
      scrollToSection(item.href)
    } else {
      // For external pages, close menu and navigate
      setIsOpen(false)
      // Navigation will be handled by Link component
    }
  }

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-2 sm:top-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ease-out ${
        scrolled
          ? "bg-black/95 backdrop-blur-xl shadow-2xl shadow-purple-500/20"
          : "bg-black/60 backdrop-blur-lg shadow-lg shadow-black/20"
      } rounded-2xl border border-purple-500/40 hover:border-purple-400/60 px-4 sm:px-8 py-3 sm:py-4 mx-2 w-[calc(100%-1rem)] sm:w-auto max-w-5xl`}
    >
      <div className="flex items-center justify-between">
        <motion.div
          className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-magenta-400 bg-clip-text text-transparent cursor-pointer"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scrollToSection("#home")}
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          style={{ backgroundSize: "200% 200%" }}
        >
          AdAstra
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-2 lg:space-x-4 ml-8">
          {navItems.map((item, index) => {
            const isInternalSection = item.href.startsWith("#")

            if (isInternalSection) {
              return (
                <motion.button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="relative px-4 lg:px-6 py-2 lg:py-3 text-sm lg:text-base font-medium text-gray-300 hover:text-white transition-all duration-300 rounded-xl group overflow-hidden"
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "rgba(139, 92, 246, 0.1)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl opacity-0 group-hover:opacity-100"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10">{item.name}</span>
                  <motion.div
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-3/4 transition-all duration-300 rounded-full"
                    layoutId={`navbar-indicator-${index}`}
                  />
                  <motion.div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: "radial-gradient(circle at center, rgba(139, 92, 246, 0.3) 0%, transparent 70%)",
                      filter: "blur(8px)",
                    }}
                  />
                </motion.button>
              )
            } else {
              return (
                <Link key={item.name} href={item.href}>
                  <motion.div
                    className="relative px-4 lg:px-6 py-2 lg:py-3 text-sm lg:text-base font-medium text-gray-300 hover:text-white transition-all duration-300 rounded-xl group overflow-hidden cursor-pointer"
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "rgba(139, 92, 246, 0.1)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl opacity-0 group-hover:opacity-100"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative z-10">{item.name}</span>
                    <motion.div
                      className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-3/4 transition-all duration-300 rounded-full"
                      layoutId={`navbar-indicator-${index}`}
                    />
                    <motion.div
                      className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: "radial-gradient(circle at center, rgba(139, 92, 246, 0.3) 0%, transparent 70%)",
                        filter: "blur(8px)",
                      }}
                    />
                  </motion.div>
                </Link>
              )
            }
          })}
        </div>

        {/* Mobile Menu Button - Optimized */}
        <motion.button
          className="md:hidden relative p-3 text-white rounded-xl bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300 min-h-[48px] min-w-[48px] flex items-center justify-center"
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.9 }}
          whileHover={
            !isMobile
              ? {
                  scale: 1.05,
                  backgroundColor: "rgba(139, 92, 246, 0.2)",
                }
              : {}
          }
        >
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="relative"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.button>
      </div>

      {/* Mobile Menu - Highly Optimized */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden mt-4 pt-4 border-t border-purple-500/30 overflow-hidden"
          >
            <div className="space-y-1">
              {navItems.map((item, index) => {
                const isInternalSection = item.href.startsWith("#")

                if (isInternalSection) {
                  return (
                    <motion.button
                      key={item.name}
                      onClick={() => handleNavigation(item)}
                      className="block w-full text-left py-4 px-4 text-gray-300 hover:text-white transition-all duration-300 rounded-xl hover:bg-gradient-to-r hover:from-purple-600/20 hover:to-blue-600/20 border border-transparent hover:border-purple-500/30 group relative overflow-hidden min-h-[52px] touch-manipulation"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.3 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 group-active:opacity-100"
                        initial={{ scale: 0.8 }}
                        whileHover={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="font-medium text-base">{item.name}</span>
                        <motion.div
                          className="opacity-0 group-hover:opacity-100 group-active:opacity-100"
                          initial={{ x: -10 }}
                          whileHover={{ x: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ArrowRight className="w-4 h-4 text-purple-400" />
                        </motion.div>
                      </div>
                    </motion.button>
                  )
                } else {
                  return (
                    <Link key={item.name} href={item.href} onClick={() => setIsOpen(false)}>
                      <motion.div
                        className="block w-full text-left py-4 px-4 text-gray-300 hover:text-white transition-all duration-300 rounded-xl hover:bg-gradient-to-r hover:from-purple-600/20 hover:to-blue-600/20 border border-transparent hover:border-purple-500/30 group relative overflow-hidden cursor-pointer min-h-[52px] touch-manipulation"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 group-active:opacity-100"
                          initial={{ scale: 0.8 }}
                          whileHover={{ scale: 1 }}
                          transition={{ duration: 0.2 }}
                        />
                        <div className="relative z-10 flex items-center justify-between">
                          <span className="font-medium text-base">{item.name}</span>
                          <motion.div
                            className="opacity-0 group-hover:opacity-100 group-active:opacity-100"
                            initial={{ x: -10 }}
                            whileHover={{ x: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ArrowRight className="w-4 h-4 text-purple-400" />
                          </motion.div>
                        </div>
                      </motion.div>
                    </Link>
                  )
                }
              })}
            </div>

            {/* Mobile menu footer - Simplified */}
            <motion.div
              className="mt-4 pt-4 border-t border-purple-500/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-center text-xs text-gray-500">Tap to explore AdAstra</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

// Optimized Stars Background for Mobile
function GlowingStarsBackground() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const starCount = isMobile ? 30 : 80
  const orbCount = isMobile ? 5 : 15

  return (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(starCount)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-0.5 h-0.5 sm:w-1 sm:h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {[...Array(orbCount)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute w-1 h-1 sm:w-2 sm:h-2 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `radial-gradient(circle, ${
              ["#3b82f6", "#8b5cf6", "#ec4899"][Math.floor(Math.random() * 3)]
            }, transparent)`,
          }}
          animate={{
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Number.POSITIVE_INFINITY,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  )
}

// Mobile-optimized Sparkles Text Component
function SparklesText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const sparkleCount = isMobile ? 3 : 6

  return (
    <div className={`relative inline-block ${className}`}>
      {children}
      {[...Array(sparkleCount)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-0.5 h-0.5 sm:w-1 sm:h-1 bg-yellow-400 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.3,
          }}
        />
      ))}
    </div>
  )
}

// Mobile-optimized Card Hover Effect
function CardHoverEffect({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  return (
    <motion.div
      className={`relative group ${className}`}
      whileHover={!isMobile ? { scale: 1.02 } : {}}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}

// Mobile-optimized Wavy Background
function WavyBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
        <motion.path
          d="M0,400 C300,200 600,600 1200,400 L1200,800 L0,800 Z"
          fill="url(#waveGradient)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.05" />
          </linearGradient>
        </defs>
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export default function AdAstraHomepage() {
  const { scrollYProgress } = useScroll()
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const heroRef = useRef(null)
  const isHeroInView = useInView(heroRef, { once: true })

  const heroY = useTransform(scrollYProgress, [0, 1], [0, -50])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  const whatWeDo = [
    {
      title: "Drone Development",
      icon: <Rocket className="w-6 h-6 sm:w-8 sm:h-8" />,
      content: "Advanced UAV systems for surveillance, delivery, and agricultural applications across India",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "AI + Robotics",
      icon: <Brain className="w-6 h-6 sm:w-8 sm:h-8" />,
      content: "Intelligent automation solutions for Indian manufacturing and service industries",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "Industrial Tie-ups",
      icon: <Cog className="w-6 h-6 sm:w-8 sm:h-8" />,
      content: "Partnerships with Tata, Mahindra, and emerging Indian tech startups",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      title: "Workshops + Training",
      icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" />,
      content: "Skill development programs aligned with Digital India and Make in India initiatives",
      gradient: "from-orange-500 to-red-500",
    },
  ]

  const projects = [
    {
      title: "Swadeshi Surveillance Drone",
      desc: "Indigenous border monitoring system for Indian Armed Forces",
      image: "/placeholder.svg?height=300&width=400",
      tech: ["Python", "OpenCV", "ROS", "TensorFlow"],
      achievement: "Selected for DefExpo 2024",
    },
    {
      title: "Kisan Mitra AgriBot",
      desc: "AI-powered farming assistant for precision agriculture in rural India",
      image: "/placeholder.svg?height=300&width=400",
      tech: ["IoT", "Machine Learning", "Arduino", "React"],
      achievement: "Winner - Smart India Hackathon 2023",
    },
    {
      title: "Urban Delivery Swarm",
      desc: "Multi-drone coordination system for last-mile delivery in Indian cities",
      image: "/placeholder.svg?height=300&width=400",
      tech: ["ROS", "Python", "5G", "Cloud"],
      achievement: "Funded by Startup India",
    },
  ]

  const achievements = [
    {
      year: "2024",
      title: "National Robotics Championship",
      desc: "1st Place - All India Council for Technical Education (AICTE)",
      icon: <Trophy className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-yellow-400 to-orange-500",
    },
    {
      year: "2023",
      title: "Smart India Hackathon",
      desc: "Grand Winner - Ministry of Electronics & IT",
      icon: <Award className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-blue-400 to-purple-500",
    },
    {
      year: "2023",
      title: "IIT Bombay TechFest",
      desc: "Best Innovation Award - Robotics Category",
      icon: <Star className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-green-400 to-cyan-500",
    },
    {
      year: "2022",
      title: "AdAstra Foundation",
      desc: "Established with support from CIT Alumni Network",
      icon: <Rocket className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-purple-400 to-pink-500",
    },
  ]

  const testimonials = [
    {
      name: "Arjun Sharma",
      role: "Alumni, Software Engineer at Flipkart",
      quote:
        "AdAstra transformed me from a curious first-year to a confident robotics engineer. The hands-on projects prepared me for real-world challenges in the Indian tech ecosystem.",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Dr. Priya Nair",
      role: "Faculty Advisor, Dept. of Electronics",
      quote:
        "These students consistently push boundaries. Their work on indigenous drone technology is contributing to India's self-reliance in defense and agriculture.",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Rahul Gupta",
      role: "Final Year, Placed at Tata Consultancy Services",
      quote:
        "From zero coding knowledge to building AI-powered robots - AdAstra's mentorship and project-based learning made the impossible possible!",
      image: "/placeholder.svg?height=60&width=60",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <FloatingNavbar />

      {/* Hero Section - Mobile Optimized */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-4" ref={heroRef}>
        <GlowingStarsBackground />

        <motion.div className="text-center max-w-6xl mx-auto z-10" style={{ y: heroY, opacity: heroOpacity }}>
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <motion.h1
              className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-magenta-400 bg-clip-text text-transparent leading-tight"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              style={{ backgroundSize: "200% 200%" }}
            >
              AdAstra
            </motion.h1>

            <motion.div
              className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-light mb-4 sm:mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <SparklesText>Rise Above. Build Beyond.</SparklesText>
            </motion.div>

            <motion.p
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-8 sm:mb-12 max-w-4xl mx-auto leading-relaxed px-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              The official Robotics & Drone Club of CIT – where innovation takes flight across Bharat
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 via-purple-600 to-magenta-600 hover:from-blue-700 hover:via-purple-700 hover:to-magenta-700 text-white px-8 sm:px-12 py-4 sm:py-6 text-lg sm:text-xl rounded-full group relative overflow-hidden touch-manipulation"
              onClick={() => document.querySelector("#join")?.scrollIntoView({ behavior: "smooth" })}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
              <span className="relative z-10 flex items-center">
                Join the Movement
                <ArrowRight className="ml-2 sm:ml-3 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-2 transition-transform" />
              </span>
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <ChevronDown className="w-6 h-6 text-gray-400" />
        </motion.div>
      </section>

      {/* Our Vision Section - Mobile Optimized */}
      <section id="vision" className="relative py-16 sm:py-24 lg:py-32 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-8 sm:mb-12">
              <SparklesText className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Our Vision
              </SparklesText>
            </h2>
            <motion.p
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
            >
              To pioneer <span className="text-blue-400 font-semibold">Innovation</span> in robotics, achieve complete{" "}
              <span className="text-purple-400 font-semibold">Autonomy</span> in drone technology, and elevate Indian{" "}
              <span className="text-magenta-400 font-semibold">Engineering</span> to new heights through intelligent
              systems that serve humanity.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* What We Do Section - Mobile Optimized */}
      <section id="projects" className="relative py-16 sm:py-24 lg:py-32 px-4">
        <WavyBackground>
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12 sm:mb-20"
            >
              <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                What We Do
              </h2>
              <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
                Transforming ideas into reality through cutting-edge technology and Indian innovation
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {whatWeDo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <CardHoverEffect>
                    <Card className="bg-gray-900/80 border-gray-700 hover:border-purple-400 transition-all duration-300 h-full">
                      <CardContent className="p-6 sm:p-8">
                        <div className="flex items-center mb-4 sm:mb-6">
                          <div className={`p-3 sm:p-4 rounded-xl bg-gradient-to-r ${item.gradient} mr-3 sm:mr-4`}>
                            {item.icon}
                          </div>
                          <h3 className="text-xl sm:text-2xl font-bold">{item.title}</h3>
                        </div>
                        <p className="text-gray-300 text-base sm:text-lg leading-relaxed">{item.content}</p>
                      </CardContent>
                    </Card>
                  </CardHoverEffect>
                </motion.div>
              ))}
            </div>
          </div>
        </WavyBackground>
      </section>

      {/* Featured Projects Section - Mobile Optimized */}
      <section className="relative py-16 sm:py-24 lg:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-20"
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-magenta-400 to-blue-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-lg sm:text-xl text-gray-300">Innovation that's making India proud on the global stage</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <CardHoverEffect>
                  <Card className="bg-gray-900/80 border-gray-700 hover:border-purple-400 transition-all duration-300 overflow-hidden group h-full">
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-48 sm:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <Badge className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-green-600 hover:bg-green-700 text-xs sm:text-sm">
                        {project.achievement}
                      </Badge>
                    </div>
                    <CardContent className="p-4 sm:p-6 flex flex-col flex-grow">
                      <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 group-hover:text-purple-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base flex-grow">{project.desc}</p>
                      <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
                        {project.tech.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="outline" className="border-gray-600 text-gray-300 text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        className="w-full border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black bg-transparent group text-sm sm:text-base touch-manipulation"
                      >
                        <Play className="mr-2 w-3 h-3 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" />
                        View Demo
                      </Button>
                    </CardContent>
                  </Card>
                </CardHoverEffect>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Timeline - Mobile Optimized */}
      <section
        id="achievements"
        className="relative py-16 sm:py-24 lg:py-32 px-4 bg-gradient-to-r from-gray-900/50 to-black/50"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-20"
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Our Journey
            </h2>
            <p className="text-lg sm:text-xl text-gray-300">Milestones that shaped India's robotics future</p>
          </motion.div>

          <div className="relative">
            {/* Mobile Timeline - Vertical */}
            <div className="md:hidden space-y-8">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative pl-8"
                >
                  <div className="absolute left-0 top-0 w-6 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-black" />
                  <div className="absolute left-3 top-6 w-0.5 h-full bg-gradient-to-b from-blue-600 via-purple-600 to-magenta-600" />

                  <CardHoverEffect>
                    <Card className="bg-gray-900/90 border-gray-700 hover:border-purple-400 transition-all duration-300">
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex items-center mb-3">
                          <Badge className={`bg-gradient-to-r ${achievement.color} text-black mr-3 text-xs sm:text-sm`}>
                            {achievement.year}
                          </Badge>
                          <div className="text-yellow-400">{achievement.icon}</div>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold mb-2">{achievement.title}</h3>
                        <p className="text-gray-300 text-sm sm:text-base">{achievement.desc}</p>
                      </CardContent>
                    </Card>
                  </CardHoverEffect>
                </motion.div>
              ))}
            </div>

            {/* Desktop Timeline - Horizontal */}
            <div className="hidden md:block">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600 via-purple-600 to-magenta-600 rounded-full" />

              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center mb-16 ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
                >
                  <div className={`w-5/12 ${index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}>
                    <CardHoverEffect>
                      <Card className="bg-gray-900/90 border-gray-700 hover:border-purple-400 transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="flex items-center mb-3">
                            <Badge className={`bg-gradient-to-r ${achievement.color} text-black mr-3`}>
                              {achievement.year}
                            </Badge>
                            <div className="text-yellow-400">{achievement.icon}</div>
                          </div>
                          <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
                          <p className="text-gray-300">{achievement.desc}</p>
                        </CardContent>
                      </Card>
                    </CardHoverEffect>
                  </div>

                  <motion.div
                    className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-black"
                    whileInView={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    viewport={{ once: true }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section - Mobile Optimized */}
      <section className="relative py-16 sm:py-24 lg:py-32 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12 sm:mb-20"
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-blue-400 to-magenta-400 bg-clip-text text-transparent">
              Voices of Innovation
            </h2>
            <p className="text-lg sm:text-xl text-gray-300">Stories from the AdAstra family</p>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.6 }}
            >
              <CardHoverEffect>
                <Card className="bg-gray-900/90 border-gray-700 p-4 sm:p-8">
                  <CardContent className="p-4 sm:p-8">
                    <div className="flex flex-col sm:flex-row items-center justify-center mb-4 sm:mb-6">
                      <img
                        src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                        alt={testimonials[currentTestimonial].name}
                        className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-purple-400 mb-3 sm:mb-0 sm:mr-4"
                        loading="lazy"
                      />
                      <div className="text-center sm:text-left">
                        <h4 className="text-lg sm:text-xl font-bold text-white">
                          {testimonials[currentTestimonial].name}
                        </h4>
                        <p className="text-purple-400 text-sm sm:text-base">{testimonials[currentTestimonial].role}</p>
                      </div>
                    </div>
                    <p className="text-base sm:text-xl md:text-2xl text-gray-300 italic leading-relaxed">
                      "{testimonials[currentTestimonial].quote}"
                    </p>
                  </CardContent>
                </Card>
              </CardHoverEffect>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center mt-6 sm:mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all duration-300 touch-manipulation ${
                  index === currentTestimonial ? "bg-purple-400 scale-125" : "bg-gray-600 hover:bg-gray-500"
                }`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>

          {/* Hashtag Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-12 sm:mt-16"
          >
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 text-sm sm:text-lg">
              {["#AdAstraRoar", "#SilentAchievers", "#MakeInIndia", "#DigitalBharat", "#InnovateIndia"].map(
                (hashtag, index) => (
                  <motion.span
                    key={hashtag}
                    className="text-blue-400 hover:text-purple-400 cursor-pointer transition-colors touch-manipulation"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {hashtag}
                  </motion.span>
                ),
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Join Us CTA Section - Mobile Optimized */}
      <section id="join" className="relative py-16 sm:py-24 lg:py-32 px-4">
        <WavyBackground>
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                <SparklesText>Be the Future</SparklesText>
              </h2>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 sm:mb-12">
                Your journey to revolutionize Indian robotics starts here
              </p>

              <CardHoverEffect>
                <Card className="bg-gray-900/90 border-gray-700 p-4 sm:p-8">
                  <CardContent className="space-y-4 sm:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <Input
                        placeholder="Your Name"
                        className="bg-black/50 border-gray-600 focus:border-purple-400 text-white placeholder-gray-400 h-12 sm:h-14 touch-manipulation"
                      />
                      <Input
                        placeholder="Email Address"
                        type="email"
                        className="bg-black/50 border-gray-600 focus:border-purple-400 text-white placeholder-gray-400 h-12 sm:h-14 touch-manipulation"
                      />
                    </div>
                    <Input
                      placeholder="Area of Interest (Drones, AI, Robotics, IoT, etc.)"
                      className="bg-black/50 border-gray-600 focus:border-purple-400 text-white placeholder-gray-400 h-12 sm:h-14 touch-manipulation"
                    />
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        size="lg"
                        className="w-full bg-gradient-to-r from-purple-600 via-blue-600 to-magenta-600 hover:from-purple-700 hover:via-blue-700 hover:to-magenta-700 text-white py-6 sm:py-8 text-lg sm:text-xl font-semibold relative overflow-hidden group touch-manipulation min-h-[56px]"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "100%" }}
                          transition={{ duration: 0.6 }}
                        />
                        <span className="relative z-10 flex items-center justify-center">
                          <Rocket className="mr-2 sm:mr-3 w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-12 transition-transform" />
                          Launch with AdAstra
                          <Zap className="ml-2 sm:ml-3 w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
                        </span>
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </CardHoverEffect>
            </motion.div>
          </div>
        </WavyBackground>
      </section>

      {/* Footer - Mobile Optimized */}
      <footer className="relative py-12 sm:py-16 px-4 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 sm:mb-12">
            <div className="sm:col-span-2">
              <motion.h3
                className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4"
                whileHover={{ scale: 1.05 }}
              >
                AdAstra
              </motion.h3>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
                Where innovation takes flight across Bharat. Join us in shaping the future of robotics and drone
                technology for a self-reliant India.
              </p>
              <div className="flex space-x-4">
                {[
                  { icon: <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />, color: "hover:text-pink-400" },
                  { icon: <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />, color: "hover:text-blue-400" },
                  { icon: <Github className="w-4 h-4 sm:w-5 sm:h-5" />, color: "hover:text-gray-300" },
                ].map((social, index) => (
                  <motion.button
                    key={index}
                    className={`p-3 sm:p-4 rounded-full border border-gray-600 text-gray-400 ${social.color} transition-all duration-300 hover:border-current hover:scale-110 touch-manipulation min-h-[48px] min-w-[48px] flex items-center justify-center`}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {social.icon}
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-purple-400">Quick Links</h4>
              <div className="space-y-2 sm:space-y-3">
                {["Team", "Events", "Resources", "Certificates", "Gallery"].map((link, index) => (
                  <motion.div
                    key={link}
                    className="text-gray-300 hover:text-white cursor-pointer transition-colors text-sm sm:text-base touch-manipulation py-1"
                    whileHover={{ x: 5 }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {link}
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-blue-400">Our Partners</h4>
              <div className="space-y-2 sm:space-y-3 text-gray-400 text-sm sm:text-base">
                <div>Tata Group</div>
                <div>Mahindra Tech</div>
                <div>Startup India</div>
                <div>DRDO</div>
                <div>IIT Alumni Network</div>
              </div>
            </div>
          </div>

          <motion.div
            className="border-t border-gray-800 pt-6 sm:pt-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-400 text-base sm:text-lg">
              &copy; 2024 AdAstra Robotics & Drone Club. Proudly Made in India 🇮🇳
            </p>
            <p className="text-xs sm:text-sm text-gray-500 mt-2">Empowering the next generation of Indian innovators</p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}
