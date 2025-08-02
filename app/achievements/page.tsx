"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Trophy,
  Award,
  Star,
  Medal,
  Crown,
  Target,
  Zap,
  Users,
  Calendar,
  MapPin,
  ExternalLink,
  Download,
} from "lucide-react"

// Floating Navbar Component (simplified for achievements page)
function AchievementsNavbar() {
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

// Achievement Card Component
function AchievementCard({ achievement, index }: { achievement: any; index: number }) {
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
          <div className={`h-32 bg-gradient-to-r ${achievement.gradient} relative`}>
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute top-4 right-4">
              <Badge className={`${achievement.badgeColor} text-black font-semibold`}>{achievement.category}</Badge>
            </div>
            <div className="absolute bottom-4 left-4 text-white">
              <div className="text-3xl mb-2">{achievement.icon}</div>
              <div className="text-2xl font-bold">{achievement.year}</div>
            </div>
          </div>
        </div>

        <CardContent className="p-6 flex flex-col flex-grow">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-xl font-bold group-hover:text-purple-400 transition-colors mb-2">
                {achievement.title}
              </h3>
              <p className="text-purple-400 font-semibold text-sm mb-2">{achievement.organization}</p>
            </div>
            <div className="text-yellow-400 text-2xl">
              {achievement.rank === 1 && <Crown className="w-6 h-6" />}
              {achievement.rank === 2 && <Medal className="w-6 h-6" />}
              {achievement.rank === 3 && <Award className="w-6 h-6" />}
              {achievement.rank > 3 && <Star className="w-6 h-6" />}
            </div>
          </div>

          <p className="text-gray-300 mb-4 flex-grow">{achievement.description}</p>

          {achievement.highlights && (
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-purple-400 mb-2">Key Highlights:</h4>
              <ul className="text-sm text-gray-300 space-y-1">
                {achievement.highlights.map((highlight: string, idx: number) => (
                  <li key={idx} className="flex items-center">
                    <Zap className="w-3 h-3 mr-2 text-yellow-400" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              {achievement.location}
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              {achievement.date}
            </div>
          </div>

          {achievement.teamMembers && (
            <div className="flex items-center text-sm text-gray-400 mb-4">
              <Users className="w-4 h-4 mr-1" />
              Team: {achievement.teamMembers.join(", ")}
            </div>
          )}

          <div className="flex space-x-2">
            {achievement.certificateUrl && (
              <Button
                variant="outline"
                className="flex-1 border-green-400 text-green-400 hover:bg-green-400 hover:text-black bg-transparent text-sm"
              >
                <Download className="mr-2 w-3 h-3" />
                Certificate
              </Button>
            )}
            {achievement.projectUrl && (
              <Button
                variant="outline"
                className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black bg-transparent"
                size="sm"
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default function AchievementsPage() {
  const [filter, setFilter] = useState("all")

  const achievements = [
    {
      title: "National Robotics Championship",
      organization: "All India Council for Technical Education (AICTE)",
      description:
        "Secured 1st place in the national robotics competition with our autonomous navigation robot, competing against 200+ teams from across India.",
      year: "2024",
      rank: 1,
      category: "Competition",
      location: "New Delhi",
      date: "March 2024",
      icon: <Trophy className="w-8 h-8" />,
      gradient: "from-yellow-400 to-orange-500",
      badgeColor: "bg-yellow-400",
      highlights: [
        "Defeated 200+ teams nationwide",
        "Perfect autonomous navigation score",
        "₹5 Lakh prize money awarded",
        "Featured in national media",
      ],
      teamMembers: ["Arjun Sharma", "Priya Nair", "Rahul Gupta", "Sneha Patel"],
      certificateUrl: "#",
      projectUrl: "#",
      filterCategory: "competition",
    },
    {
      title: "Smart India Hackathon - Grand Winner",
      organization: "Ministry of Electronics & Information Technology",
      description:
        "Won the grand prize for developing an AI-powered agricultural solution that helps farmers optimize crop yield and reduce water usage.",
      year: "2023",
      rank: 1,
      category: "Hackathon",
      location: "Bangalore",
      date: "December 2023",
      icon: <Award className="w-8 h-8" />,
      gradient: "from-blue-400 to-purple-500",
      badgeColor: "bg-blue-400",
      highlights: [
        "36-hour intensive development",
        "Solution deployed in 5 states",
        "₹1 Lakh prize + incubation support",
        "Mentorship from industry experts",
      ],
      teamMembers: ["Vikram Singh", "Anita Desai", "Karan Mehta"],
      certificateUrl: "#",
      projectUrl: "#",
      filterCategory: "hackathon",
    },
    {
      title: "IIT Bombay TechFest - Best Innovation",
      organization: "Indian Institute of Technology Bombay",
      description:
        "Received the Best Innovation Award for our swarm robotics project demonstrating coordinated multi-robot systems.",
      year: "2023",
      rank: 1,
      category: "Innovation",
      location: "Mumbai",
      date: "October 2023",
      icon: <Star className="w-8 h-8" />,
      gradient: "from-green-400 to-cyan-500",
      badgeColor: "bg-green-400",
      highlights: [
        "Innovative swarm intelligence algorithms",
        "Real-time coordination of 10+ robots",
        "Published research paper",
        "Industry collaboration offers",
      ],
      teamMembers: ["Deepak Kumar", "Riya Sharma", "Amit Patel", "Neha Gupta"],
      certificateUrl: "#",
      projectUrl: "#",
      filterCategory: "innovation",
    },
    {
      title: "IEEE International Conference - Best Paper",
      organization: "Institute of Electrical and Electronics Engineers",
      description:
        "Our research paper on 'Autonomous Drone Navigation in GPS-Denied Environments' was awarded Best Paper at IEEE ICRA.",
      year: "2023",
      rank: 1,
      category: "Research",
      location: "London, UK",
      date: "May 2023",
      icon: <Target className="w-8 h-8" />,
      gradient: "from-purple-400 to-pink-500",
      badgeColor: "bg-purple-400",
      highlights: [
        "International recognition",
        "Novel SLAM algorithm development",
        "Cited by 50+ research papers",
        "Collaboration with MIT researchers",
      ],
      teamMembers: ["Dr. Rajesh Kumar", "Sanjay Verma", "Pooja Singh"],
      certificateUrl: "#",
      projectUrl: "#",
      filterCategory: "research",
    },
    {
      title: "Startup India Recognition",
      organization: "Department for Promotion of Industry and Internal Trade",
      description:
        "AdAstra's drone delivery project received official recognition and funding support from the Government of India's Startup India initiative.",
      year: "2023",
      rank: 1,
      category: "Recognition",
      location: "New Delhi",
      date: "August 2023",
      icon: <Crown className="w-8 h-8" />,
      gradient: "from-orange-400 to-red-500",
      badgeColor: "bg-orange-400",
      highlights: [
        "₹50 Lakh funding approved",
        "Tax benefits and exemptions",
        "Mentorship from industry leaders",
        "Access to government contracts",
      ],
      teamMembers: ["Entire AdAstra Team"],
      certificateUrl: "#",
      projectUrl: "#",
      filterCategory: "recognition",
    },
    {
      title: "DRDO Innovation Challenge - Winner",
      organization: "Defence Research and Development Organisation",
      description:
        "Won the DRDO Innovation Challenge for developing indigenous surveillance drone technology for border security applications.",
      year: "2024",
      rank: 1,
      category: "Defense",
      location: "Hyderabad",
      date: "January 2024",
      icon: <Medal className="w-8 h-8" />,
      gradient: "from-red-400 to-pink-500",
      badgeColor: "bg-red-400",
      highlights: [
        "Strategic defense application",
        "Indigenous technology development",
        "Potential for mass production",
        "National security contribution",
      ],
      teamMembers: ["Rajesh Khanna", "Sunita Devi", "Manoj Tiwari"],
      certificateUrl: "#",
      projectUrl: "#",
      filterCategory: "competition",
    },
  ]

  const categories = [
    { id: "all", name: "All Achievements", icon: <Trophy className="w-4 h-4" /> },
    { id: "competition", name: "Competitions", icon: <Trophy className="w-4 h-4" /> },
    { id: "hackathon", name: "Hackathons", icon: <Zap className="w-4 h-4" /> },
    { id: "innovation", name: "Innovation", icon: <Star className="w-4 h-4" /> },
    { id: "research", name: "Research", icon: <Target className="w-4 h-4" /> },
    { id: "recognition", name: "Recognition", icon: <Crown className="w-4 h-4" /> },
  ]

  const filteredAchievements =
    filter === "all" ? achievements : achievements.filter((achievement) => achievement.filterCategory === filter)

  // Statistics
  const stats = [
    { label: "Total Awards", value: "25+", icon: <Trophy className="w-6 h-6" /> },
    { label: "Prize Money Won", value: "₹15L+", icon: <Crown className="w-6 h-6" /> },
    { label: "Research Papers", value: "12", icon: <Target className="w-6 h-6" /> },
    { label: "Team Members", value: "50+", icon: <Users className="w-6 h-6" /> },
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <AchievementsNavbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              Our Achievements
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Milestones that shaped India's robotics future and brought recognition to our innovative work
            </p>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-gray-900/50 to-black/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <Card className="bg-gray-900/80 border-gray-700 hover:border-purple-400 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="text-purple-400 mb-3 flex justify-center">{stat.icon}</div>
                    <div className="text-2xl sm:text-3xl font-bold text-white mb-2">{stat.value}</div>
                    <div className="text-gray-300 text-sm">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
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
                    ? "bg-gradient-to-r from-yellow-600 to-orange-600 text-white"
                    : "border-gray-600 text-gray-300 hover:border-yellow-400 hover:text-yellow-400"
                } transition-all duration-300`}
              >
                {category.icon}
                <span className="ml-2">{category.name}</span>
              </Button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Achievements Grid */}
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
              {filteredAchievements.map((achievement, index) => (
                <AchievementCard key={`${filter}-${index}`} achievement={achievement} index={index} />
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
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Be Part of Our Success Story
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Join AdAstra and help us achieve even greater milestones in robotics and AI
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#join">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white px-8 py-4"
                >
                  Join Our Team
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-4 bg-transparent"
              >
                View All Awards
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
