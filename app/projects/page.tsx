"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Play,
  Calendar,
  Users,
  Award,
  Zap,
  Brain,
  Rocket,
  Cog,
  Camera,
  Cpu,
  Database,
  Globe,
} from "lucide-react"

// Floating Navbar Component (simplified for projects page)
function ProjectsNavbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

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
        <Link href="/">
          <motion.div
            className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-magenta-400 bg-clip-text text-transparent cursor-pointer"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            AdAstra
          </motion.div>
        </Link>

        <Link href="/">
          <Button
            variant="outline"
            className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black bg-transparent"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Home
          </Button>
        </Link>
      </div>
    </motion.nav>
  )
}

// Project Card Component
function ProjectCard({ project, index }: { project: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <Card className="bg-gray-900/80 border-gray-700 hover:border-purple-400 transition-all duration-300 overflow-hidden h-full">
        <div className="relative overflow-hidden">
          <img
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <Badge className="absolute top-4 right-4 bg-green-600 hover:bg-green-700">{project.status}</Badge>
          <div className="absolute bottom-4 left-4 flex space-x-2">
            {project.featured && (
              <Badge className="bg-yellow-600 hover:bg-yellow-700">
                <Award className="w-3 h-3 mr-1" />
                Featured
              </Badge>
            )}
          </div>
        </div>

        <CardContent className="p-6 flex flex-col flex-grow">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-bold group-hover:text-purple-400 transition-colors">{project.title}</h3>
            <div className="text-2xl">{project.icon}</div>
          </div>

          <p className="text-gray-300 mb-4 flex-grow">{project.description}</p>

          <div className="mb-4">
            <h4 className="text-sm font-semibold text-purple-400 mb-2">Key Features:</h4>
            <ul className="text-sm text-gray-300 space-y-1">
              {project.features.map((feature: string, idx: number) => (
                <li key={idx} className="flex items-center">
                  <Zap className="w-3 h-3 mr-2 text-yellow-400" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.map((tech: string, techIndex: number) => (
              <Badge key={techIndex} variant="outline" className="border-gray-600 text-gray-300 text-xs">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              {project.timeline}
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              {project.teamSize} members
            </div>
          </div>

          <div className="flex space-x-2">
            <Button
              variant="outline"
              className="flex-1 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black bg-transparent group text-sm"
            >
              <Play className="mr-2 w-3 h-3 group-hover:scale-110 transition-transform" />
              View Demo
            </Button>
            <Button
              variant="outline"
              className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black bg-transparent"
              size="sm"
            >
              <Github className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black bg-transparent"
              size="sm"
            >
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all")

  const projects = [
    {
      title: "Swadeshi Surveillance Drone",
      description:
        "Advanced indigenous border monitoring system designed for Indian Armed Forces with AI-powered threat detection and real-time communication capabilities.",
      image: "/placeholder.svg?height=300&width=400",
      icon: <Rocket className="w-6 h-6" />,
      status: "Deployed",
      featured: true,
      category: "defense",
      technologies: ["Python", "OpenCV", "ROS", "TensorFlow", "C++", "GPS"],
      features: [
        "Real-time object detection and tracking",
        "Encrypted communication systems",
        "Weather-resistant design",
        "12-hour flight endurance",
      ],
      timeline: "Jan 2023 - Dec 2023",
      teamSize: 8,
    },
    {
      title: "Kisan Mitra AgriBot",
      description:
        "AI-powered farming assistant for precision agriculture in rural India, helping farmers optimize crop yield and reduce resource wastage.",
      image: "/placeholder.svg?height=300&width=400",
      icon: <Brain className="w-6 h-6" />,
      status: "Active",
      featured: true,
      category: "agriculture",
      technologies: ["IoT", "Machine Learning", "Arduino", "React", "Node.js", "MongoDB"],
      features: [
        "Soil moisture and pH monitoring",
        "Automated irrigation control",
        "Crop disease detection",
        "Weather prediction integration",
      ],
      timeline: "Mar 2023 - Ongoing",
      teamSize: 6,
    },
    {
      title: "Urban Delivery Swarm",
      description:
        "Multi-drone coordination system for last-mile delivery in Indian cities, optimizing routes and ensuring safe autonomous navigation.",
      image: "/placeholder.svg?height=300&width=400",
      icon: <Globe className="w-6 h-6" />,
      status: "Testing",
      featured: false,
      category: "logistics",
      technologies: ["ROS", "Python", "5G", "Cloud", "Docker", "Kubernetes"],
      features: [
        "Swarm intelligence algorithms",
        "Dynamic route optimization",
        "Collision avoidance system",
        "Real-time package tracking",
      ],
      timeline: "Jun 2023 - Mar 2024",
      teamSize: 10,
    },
    {
      title: "Smart Factory Automation",
      description:
        "Industrial IoT solution for manufacturing automation with predictive maintenance and quality control systems.",
      image: "/placeholder.svg?height=300&width=400",
      icon: <Cog className="w-6 h-6" />,
      status: "Development",
      featured: false,
      category: "industrial",
      technologies: ["PLC", "SCADA", "Python", "InfluxDB", "Grafana", "MQTT"],
      features: [
        "Predictive maintenance alerts",
        "Quality control automation",
        "Energy consumption optimization",
        "Real-time production monitoring",
      ],
      timeline: "Sep 2023 - Jun 2024",
      teamSize: 7,
    },
    {
      title: "Disaster Response Robot",
      description:
        "Search and rescue robot designed for disaster scenarios, capable of navigating through debris and detecting survivors.",
      image: "/placeholder.svg?height=300&width=400",
      icon: <Camera className="w-6 h-6" />,
      status: "Prototype",
      featured: true,
      category: "rescue",
      technologies: ["ROS", "LIDAR", "Computer Vision", "Raspberry Pi", "Arduino"],
      features: [
        "Thermal imaging for survivor detection",
        "Debris navigation capabilities",
        "Two-way communication system",
        "Modular sensor integration",
      ],
      timeline: "Nov 2023 - May 2024",
      teamSize: 5,
    },
    {
      title: "Autonomous Campus Security",
      description:
        "AI-powered security system with mobile patrol robots and intelligent surveillance for campus safety.",
      image: "/placeholder.svg?height=300&width=400",
      icon: <Database className="w-6 h-6" />,
      status: "Pilot",
      featured: false,
      category: "security",
      technologies: ["Computer Vision", "Face Recognition", "ROS", "PostgreSQL", "Redis"],
      features: [
        "Facial recognition system",
        "Automated patrol routes",
        "Incident detection and reporting",
        "Integration with existing security systems",
      ],
      timeline: "Aug 2023 - Apr 2024",
      teamSize: 9,
    },
  ]

  const categories = [
    { id: "all", name: "All Projects", icon: <Cpu className="w-4 h-4" /> },
    { id: "defense", name: "Defense", icon: <Rocket className="w-4 h-4" /> },
    { id: "agriculture", name: "Agriculture", icon: <Brain className="w-4 h-4" /> },
    { id: "logistics", name: "Logistics", icon: <Globe className="w-4 h-4" /> },
    { id: "industrial", name: "Industrial", icon: <Cog className="w-4 h-4" /> },
    { id: "rescue", name: "Rescue", icon: <Camera className="w-4 h-4" /> },
    { id: "security", name: "Security", icon: <Database className="w-4 h-4" /> },
  ]

  const filteredProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter)

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <ProjectsNavbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-magenta-400 bg-clip-text text-transparent">
              Our Projects
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Innovative solutions that are transforming industries and making India proud on the global stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setFilter(category.id)}
                variant={filter === category.id ? "default" : "outline"}
                className={`${
                  filter === category.id
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white"
                    : "border-gray-600 text-gray-300 hover:border-purple-400 hover:text-purple-400"
                } transition-all duration-300`}
              >
                {category.icon}
                <span className="ml-2">{category.name}</span>
              </Button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <ProjectCard key={`${filter}-${index}`} project={project} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-gray-900/50 to-black/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Want to Collaborate?
            </h2>
            <p className="text-lg text-gray-300 mb-8">Join us in building the future of robotics and AI technology</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#join">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4"
                >
                  Join Our Team
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black px-8 py-4 bg-transparent"
              >
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
