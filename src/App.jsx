import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  ArrowRight, 
  Target, 
  Zap, 
  Users, 
  Phone, 
  Mail, 
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  ChevronDown,
  Play,
  Star,
  CheckCircle,
  Brain,
  TrendingUp,
  BarChart3,
  Lightbulb,
  Rocket,
  Shield,
  Globe,
  Cpu,
  Eye,
  MousePointer,
  Sparkles,
  Layers,
  Palette,
  Video,
  Camera,
  PenTool,
  MessageSquare,
  Search,
  Settings,
  Award,
  Clock,
  Headphones
} from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import { Badge } from './components/ui/badge';
import './App.css';

// Import images
import logo from './assets/logo.png';
import teamWorking from './assets/team-working.png';
import aiInnovation from './assets/ai-innovation.jpg';
import aiMarketing from './assets/ai-marketing.png';
import professionalTeam from './assets/professional-team.jpg';
import socialMediaAds from './assets/social-media-ads.jpg';

// Particle component for background
const Particle = ({ delay = 0 }) => (
  <motion.div
    className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-60"
    initial={{ 
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      scale: 0
    }}
    animate={{
      y: [null, -100, -200],
      opacity: [0.6, 0.3, 0],
      scale: [0, 1, 0]
    }}
    transition={{
      duration: 3 + Math.random() * 2,
      delay: delay,
      repeat: Infinity,
      ease: "easeOut"
    }}
  />
);

// Floating elements component
const FloatingElements = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => (
      <Particle key={i} delay={i * 0.2} />
    ));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 border border-blue-300/30 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-40 right-20 w-16 h-16 border border-red-300/30 rounded-lg"
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-40 left-20 w-12 h-12 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full"
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'about', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const services = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Social Media Advertising",
      description: "Advanced AI-driven campaigns across all major platforms with real-time optimization and predictive analytics.",
      features: [
        "Facebook & Instagram Ads",
        "TikTok & YouTube Campaigns", 
        "LinkedIn B2B Marketing",
        "Twitter/X Advertising",
        "Snapchat & Pinterest Ads",
        "Real-time Performance Tracking",
        "A/B Testing & Optimization",
        "Audience Segmentation"
      ],
      image: socialMediaAds,
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Content Creation & Production",
      description: "Full-spectrum content creation powered by AI insights and creative excellence for maximum engagement.",
      features: [
        "Video Production & Editing",
        "Motion Graphics & Animation", 
        "Graphic Design & Branding",
        "Copywriting & Storytelling",
        "Photography & Visual Assets",
        "Interactive Content",
        "3D Renders & Visualizations",
        "Brand Guidelines Development"
      ],
      image: teamWorking,
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-Powered Marketing Intelligence",
      description: "Cutting-edge artificial intelligence solutions that revolutionize your marketing approach and decision-making.",
      features: [
        "AI Content Optimization",
        "Predictive Analytics",
        "Automated Ad Placement",
        "Sentiment Analysis",
        "Customer Journey Mapping",
        "Behavioral Targeting",
        "Performance Forecasting",
        "Competitive Intelligence"
      ],
      image: aiMarketing,
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Strategic Marketing Consulting",
      description: "Comprehensive strategic planning and consulting services to align your marketing with business objectives.",
      features: [
        "Marketing Strategy Development",
        "Brand Positioning & Messaging",
        "Market Research & Analysis",
        "Competitive Landscape Mapping",
        "Customer Persona Development",
        "Marketing Funnel Optimization",
        "ROI & KPI Framework",
        "Growth Hacking Strategies"
      ],
      image: professionalTeam,
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Data Analytics & Insights",
      description: "Advanced data analytics and business intelligence to drive informed marketing decisions and growth.",
      features: [
        "Marketing Attribution Modeling",
        "Customer Lifetime Value Analysis",
        "Conversion Rate Optimization",
        "Multi-channel Analytics",
        "Custom Dashboard Creation",
        "Automated Reporting",
        "Predictive Modeling",
        "Data Visualization"
      ],
      image: aiInnovation,
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Digital Transformation",
      description: "Complete digital ecosystem transformation to modernize your marketing infrastructure and processes.",
      features: [
        "Marketing Automation Setup",
        "CRM Integration & Optimization",
        "E-commerce Platform Development",
        "API Integrations",
        "Cloud Migration Services",
        "Digital Workflow Optimization",
        "Technology Stack Consulting",
        "Training & Support"
      ],
      image: teamWorking,
      color: "from-teal-500 to-blue-500"
    }
  ];

  const stats = [
    { number: "500+", label: "Successful Campaigns", icon: <Rocket className="w-6 h-6" /> },
    { number: "99.2%", label: "Client Satisfaction", icon: <Star className="w-6 h-6" /> },
    { number: "15M+", label: "Reach Generated", icon: <Eye className="w-6 h-6" /> },
    { number: "24/7", label: "AI Monitoring", icon: <Shield className="w-6 h-6" /> }
  ];

  const technologies = [
    { name: "Machine Learning", icon: <Cpu className="w-6 h-6" /> },
    { name: "Predictive Analytics", icon: <TrendingUp className="w-6 h-6" /> },
    { name: "Computer Vision", icon: <Eye className="w-6 h-6" /> },
    { name: "Natural Language Processing", icon: <MessageSquare className="w-6 h-6" /> },
    { name: "Real-time Optimization", icon: <Zap className="w-6 h-6" /> },
    { name: "Advanced Automation", icon: <Settings className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden">
      <FloatingElements />
      
      {/* Cursor follower */}
      <motion.div
        className="fixed w-6 h-6 bg-blue-400/30 rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-xl z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              className="flex items-center space-x-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <img src={logo} alt="Dive Studio" className="h-10 w-auto filter brightness-0 invert" />
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['home', 'services', 'about', 'contact'].map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize font-medium transition-all duration-300 relative ${
                    activeSection === item 
                      ? 'text-blue-400' 
                      : 'text-white/80 hover:text-blue-400'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                  {activeSection === item && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400"
                      layoutId="activeTab"
                    />
                  )}
                </motion.button>
              ))}
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white border-0 shadow-lg shadow-red-500/25"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Get Started
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white/80 hover:text-blue-400"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              className="md:hidden bg-black/40 backdrop-blur-xl border-t border-white/10"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                {['home', 'services', 'about', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block w-full text-left px-3 py-2 text-white/80 hover:text-blue-400 capitalize"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" ref={heroRef} className="pt-16 min-h-screen flex items-center relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 to-purple-900/40"></div>
          <img 
            src={aiInnovation} 
            alt="AI Innovation" 
            className="w-full h-full object-cover opacity-20"
          />
        </motion.div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Sparkles className="w-4 h-4 text-blue-400 mr-2" />
                <span className="text-sm font-medium text-white/90">AI-Powered Digital Marketing</span>
              </motion.div>

              <h1 className="text-5xl lg:text-8xl font-bold mb-6 leading-tight">
                <motion.span 
                  className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
                  initial={{ opacity: 0, x: -50 }}
                  animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  Dive
                </motion.span>
                <motion.span 
                  className="text-white ml-4"
                  initial={{ opacity: 0, x: 50 }}
                  animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  into
                </motion.span>
                <br />
                <motion.span 
                  className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 50 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  Real
                </motion.span>
                <motion.span 
                  className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent ml-4"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  Impact
                </motion.span>
              </h1>

              <motion.p 
                className="text-xl text-white/80 mb-8 leading-relaxed max-w-2xl"
                initial={{ opacity: 0, y: 30 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                Transform your digital presence with cutting-edge AI technology, strategic marketing intelligence, 
                and creative excellence that drives unprecedented growth and engagement.
              </motion.p>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <Button 
                  size="lg" 
                  onClick={() => scrollToSection('services')}
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white group shadow-lg shadow-blue-500/25 border-0"
                >
                  <Rocket className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  Explore Services
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => scrollToSection('contact')}
                  className="border-white/30 text-white hover:bg-white/10 backdrop-blur-md"
                >
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Start Conversation
                </Button>
              </motion.div>

              {/* Technology badges */}
              <motion.div 
                className="flex flex-wrap gap-3 mt-8"
                initial={{ opacity: 0, y: 30 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                {technologies.slice(0, 3).map((tech, index) => (
                  <Badge key={index} variant="secondary" className="bg-white/10 text-white/90 border-white/20 backdrop-blur-md">
                    {tech.icon}
                    <span className="ml-2">{tech.name}</span>
                  </Badge>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: 45 }}
              animate={isHeroInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative"
            >
              <div className="relative z-10">
                <motion.div
                  className="relative overflow-hidden rounded-3xl shadow-2xl shadow-blue-500/20"
                  whileHover={{ scale: 1.02, rotateY: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src={professionalTeam} 
                    alt="Professional Team" 
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>
                </motion.div>

                {/* Floating cards */}
                <motion.div 
                  className="absolute -top-6 -right-6 bg-white/10 backdrop-blur-xl p-4 rounded-xl border border-white/20"
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="flex items-center space-x-2">
                    <Brain className="w-6 h-6 text-blue-400" />
                    <span className="text-sm font-medium text-white">AI-Powered</span>
                  </div>
                </motion.div>

                <motion.div 
                  className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-xl p-4 rounded-xl border border-white/20"
                  animate={{ y: [5, -5, 5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                >
                  <div className="flex items-center space-x-2">
                    <Award className="w-6 h-6 text-green-400" />
                    <span className="text-sm font-medium text-white">Award Winning</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="absolute bottom-20 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              {stats.map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="text-center group"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex justify-center mb-2 text-blue-400 group-hover:text-cyan-400 transition-colors">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-white/70 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Layers className="w-4 h-4 text-purple-400 mr-2" />
              <span className="text-sm font-medium text-white/90">Comprehensive Solutions</span>
            </motion.div>

            <h2 className="text-5xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent mb-6">
              Our Services
            </h2>
            <p className="text-xl text-white/70 max-w-4xl mx-auto leading-relaxed">
              Comprehensive digital marketing solutions powered by cutting-edge AI technology, 
              strategic intelligence, and creative excellence to transform your business presence.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="h-full bg-white/5 backdrop-blur-xl border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden">
                  <CardHeader className="relative">
                    <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <div className="text-white">{service.icon}</div>
                    </div>
                    <CardTitle className="text-xl mb-2 text-white group-hover:text-blue-200 transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-white/70 leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6 relative overflow-hidden rounded-xl">
                      <motion.img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <motion.div 
                          key={featureIndex} 
                          className="flex items-center text-sm text-white/80 group-hover:text-white transition-colors"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: featureIndex * 0.05 }}
                          viewport={{ once: true }}
                        >
                          <CheckCircle className="w-3 h-3 text-green-400 mr-2 flex-shrink-0" />
                          <span className="text-xs">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-blue-900/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Lightbulb className="w-4 h-4 text-yellow-400 mr-2" />
                <span className="text-sm font-medium text-white/90">Innovation & Excellence</span>
              </motion.div>

              <h2 className="text-5xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-8">
                About Dive Studio
              </h2>
              <p className="text-lg text-white/80 mb-6 leading-relaxed">
                At Dive Studio, we're pioneering the future of digital marketing through the seamless integration 
                of artificial intelligence, strategic thinking, and creative excellence. Our mission transcends 
                traditional marketing boundaries to create authentic, impactful connections.
              </p>
              <p className="text-lg text-white/80 mb-8 leading-relaxed">
                We specialize in transforming businesses through data-driven insights, AI-powered automation, 
                and innovative content strategies that deliver measurable results and sustainable growth.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <motion.div
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Target className="w-8 h-8 text-blue-400 mb-4" />
                  <h3 className="font-semibold text-white mb-3">Our Mission</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    To revolutionize digital marketing through AI innovation, creating authentic 
                    connections that drive real business impact and sustainable growth.
                  </p>
                </motion.div>
                <motion.div
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Rocket className="w-8 h-8 text-purple-400 mb-4" />
                  <h3 className="font-semibold text-white mb-3">Our Vision</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    To be the global leader in AI-powered marketing solutions, transforming 
                    how businesses connect with their audiences in the digital age.
                  </p>
                </motion.div>
              </div>

              <div className="flex flex-wrap gap-3">
                {technologies.map((tech, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center px-3 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="text-blue-400 mr-2">{tech.icon}</div>
                    <span className="text-sm text-white/90">{tech.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10">
                <motion.div
                  className="relative overflow-hidden rounded-3xl shadow-2xl shadow-purple-500/20"
                  whileHover={{ scale: 1.02, rotateY: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src={aiMarketing} 
                    alt="AI Marketing" 
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent"></div>
                </motion.div>

                {/* Floating elements */}
                <motion.div 
                  className="absolute -top-8 -left-8 bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20"
                  animate={{ rotate: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="text-center">
                    <Clock className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">24/7</div>
                    <div className="text-xs text-white/70">AI Monitoring</div>
                  </div>
                </motion.div>

                <motion.div 
                  className="absolute -bottom-8 -right-8 bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20"
                  animate={{ rotate: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                >
                  <div className="text-center">
                    <TrendingUp className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">300%</div>
                    <div className="text-xs text-white/70">Avg Growth</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-cyan-900/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <MessageSquare className="w-4 h-4 text-cyan-400 mr-2" />
              <span className="text-sm font-medium text-white/90">Let's Connect</span>
            </motion.div>

            <h2 className="text-5xl font-bold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent mb-6">
              Get in Touch
            </h2>
            <p className="text-xl text-white/70 max-w-4xl mx-auto leading-relaxed">
              Ready to transform your digital presence? Let's discuss how our AI-powered solutions 
              can drive unprecedented growth for your business.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-white/5 backdrop-blur-xl border-white/10 h-full">
                <CardHeader>
                  <CardTitle className="text-3xl mb-6 text-white">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-8">
                  <motion.div 
                    className="flex items-center space-x-4 group"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Phone className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-lg">Phone</h3>
                      <p className="text-white/70 text-lg">0540461484</p>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center space-x-4 group"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Mail className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-lg">Email</h3>
                      <p className="text-white/70 text-lg">hello@divestudio.agency</p>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center space-x-4 group"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <MapPin className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-lg">Address</h3>
                      <p className="text-white/70 text-lg">Birkhadem résidence kouchkar</p>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="flex items-center space-x-4 group"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Headphones className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-lg">Support</h3>
                      <p className="text-white/70 text-lg">24/7 AI-Powered Assistance</p>
                    </div>
                  </motion.div>

                  <div className="pt-8">
                    <h3 className="font-semibold text-white text-lg mb-6">Follow Our Journey</h3>
                    <div className="flex space-x-4">
                      {[
                        { icon: Facebook, color: "from-blue-600 to-blue-700" },
                        { icon: Instagram, color: "from-pink-600 to-purple-600" },
                        { icon: Twitter, color: "from-blue-400 to-blue-500" },
                        { icon: Linkedin, color: "from-blue-700 to-blue-800" }
                      ].map((social, index) => (
                        <motion.div
                          key={index}
                          whileHover={{ scale: 1.1, y: -5 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button 
                            size="lg" 
                            className={`bg-gradient-to-r ${social.color} hover:shadow-lg transition-all duration-300 border-0`}
                          >
                            <social.icon className="w-5 h-5" />
                          </Button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-white/5 backdrop-blur-xl border-white/10 h-full">
                <CardHeader>
                  <CardTitle className="text-3xl mb-6 text-white">Start Your Transformation</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-white/90 mb-3">
                          First Name
                        </label>
                        <Input 
                          placeholder="John" 
                          className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-400 backdrop-blur-md"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white/90 mb-3">
                          Last Name
                        </label>
                        <Input 
                          placeholder="Doe" 
                          className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-400 backdrop-blur-md"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-white/90 mb-3">
                        Email
                      </label>
                      <Input 
                        type="email" 
                        placeholder="john@company.com" 
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-400 backdrop-blur-md"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-white/90 mb-3">
                        Company
                      </label>
                      <Input 
                        placeholder="Your Company Name" 
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-400 backdrop-blur-md"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-white/90 mb-3">
                        Project Details
                      </label>
                      <Textarea 
                        placeholder="Tell us about your goals, challenges, and how we can help transform your digital presence..."
                        rows={5}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-400 backdrop-blur-md resize-none"
                      />
                    </div>
                    
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button 
                        type="submit" 
                        className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:from-blue-700 hover:via-purple-700 hover:to-cyan-700 text-white text-lg py-6 shadow-lg shadow-blue-500/25 border-0"
                      >
                        <Rocket className="mr-3 h-5 w-5" />
                        Launch Your Transformation
                        <ArrowRight className="ml-3 h-5 w-5" />
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-xl border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <img src={logo} alt="Dive Studio" className="h-10 w-auto filter brightness-0 invert" />
              </div>
              <p className="text-white/70 mb-8 max-w-md leading-relaxed">
                Pioneering the future of digital marketing through AI innovation, strategic intelligence, 
                and creative excellence. Transform your business with solutions that drive real impact.
              </p>
              <div className="flex space-x-4">
                {[
                  { icon: Facebook, color: "hover:text-blue-400" },
                  { icon: Instagram, color: "hover:text-pink-400" },
                  { icon: Twitter, color: "hover:text-blue-300" },
                  { icon: Linkedin, color: "hover:text-blue-500" }
                ].map((social, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className={`p-3 text-white/60 ${social.color} transition-all duration-300`}
                    >
                      <social.icon className="w-6 h-6" />
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-6 text-white text-lg">Services</h3>
              <ul className="space-y-3 text-white/70">
                {[
                  "Social Media Advertising",
                  "Content Creation",
                  "AI Marketing Intelligence",
                  "Strategic Consulting",
                  "Data Analytics",
                  "Digital Transformation"
                ].map((service, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <a href="#" className="hover:text-white transition-colors duration-300 flex items-center">
                      <ArrowRight className="w-3 h-3 mr-2 opacity-0 hover:opacity-100 transition-opacity" />
                      {service}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-6 text-white text-lg">Contact</h3>
              <ul className="space-y-4 text-white/70">
                <li className="flex items-center">
                  <Phone className="w-4 h-4 mr-3 text-blue-400" />
                  0540461484
                </li>
                <li className="flex items-center">
                  <Mail className="w-4 h-4 mr-3 text-red-400" />
                  hello@divestudio.agency
                </li>
                <li className="flex items-start">
                  <MapPin className="w-4 h-4 mr-3 text-green-400 mt-1" />
                  Birkhadem résidence kouchkar
                </li>
                <li className="flex items-center">
                  <Clock className="w-4 h-4 mr-3 text-purple-400" />
                  24/7 AI Support
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-16 pt-8 text-center">
            <p className="text-white/60">
              &copy; 2024 Dive Studio. All rights reserved. | 
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent font-semibold ml-2">
                Dive into real.impact
              </span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

