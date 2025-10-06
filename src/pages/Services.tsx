import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Code2,
  Smartphone,
  Database,
  Cloud,
  Globe,
  Shield,
  Zap,
  Users,
  ArrowRight,
  CheckCircle,
  Monitor,
  Settings,
  BarChart3,
  Target,
  Rocket,
  Eye,
  Heart,
  Award,
  Clock,
  MapPin,
  Sparkles,
  TrendingUp,
  Brain,
  TestTube,
  Search,
  Palette,
  Share2,
  Gift,
  FileText
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      id: 'seo',
      icon: Search,
      title: 'Search Engine Optimization',
      subtitle: 'Rank Higher, Grow Faster',
      description: 'Comprehensive SEO strategies to improve your website visibility, drive organic traffic, and increase conversions through proven optimization techniques.',
      features: [
        'Keyword Research & Analysis',
        'On-Page Optimization',
        'Off-Page Optimization & Link Building',
        'Technical SEO Audits',
        'Content Creation & Optimization',
        'Local SEO Optimization',
        'Analytics & Performance Tracking',
      ],
      technologies: ['Google Analytics', 'Search Console', 'Ahrefs', 'SEMrush', 'Moz', 'Screaming Frog'],
      color: 'from-purple-500 to-violet-500',
      process: [
        'SEO Audit & Analysis',
        'Strategy Development',
        'Implementation',
        'Monitoring & Reporting',
      ],
      image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'web',
      icon: Globe,
      title: 'Web Application Development',
      subtitle: 'Modern, Responsive & Scalable',
      description: 'Build powerful web applications using cutting-edge technologies that deliver exceptional user experiences and drive business growth.',
      features: [
        'React & Next.js Development',
        'Progressive Web Apps (PWAs)',
        'E-commerce Solutions',
        'Custom Web Portals',
        'API Integration',
        'Performance Optimization',
      ],
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
      color: 'from-blue-500 to-cyan-500',
      process: [
        'Requirements Analysis',
        'UI/UX Design',
        'Development & Testing',
        'Deployment & Launch',
      ],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'mobile',
      icon: Smartphone,
      title: 'Mobile App Development',
      subtitle: 'Native & Cross-Platform',
      description: 'Create stunning mobile applications for iOS and Android that provide seamless user experiences and drive engagement.',
      features: [
        'iOS & Android Development',
        'React Native Apps',
        'Flutter Applications',
        'Mobile UI/UX Design',
        'App Store Optimization',
        'Push Notifications',
      ],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'GraphQL'],
      color: 'from-green-500 to-emerald-500',
      process: [
        'Strategy & Planning',
        'Design Prototyping',
        'Development',
        'Testing & Launch',
      ],
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'backend',
      icon: Database,
      title: 'Backend Development & APIs',
      subtitle: 'Scalable & Secure',
      description: 'Build robust backend systems and APIs that power your applications with high performance, security, and scalability.',
      features: [
        'REST & GraphQL APIs',
        'Microservices Architecture',
        'Database Design',
        'Cloud Infrastructure',
        'Authentication Systems',
        'Real-time Features',
      ],
      technologies: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker'],
      color: 'from-purple-500 to-violet-500',
      process: [
        'System Design',
        'API Development',
        'Database Setup',
        'Security Implementation',
      ],
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'cloud',
      icon: Cloud,
      title: 'Cloud Solutions & DevOps',
      subtitle: 'Scalable Infrastructure',
      description: 'Deploy and manage your applications with robust cloud infrastructure and automated DevOps pipelines.',
      features: [
        'Cloud Architecture',
        'CI/CD Pipelines',
        'Containerization',
        'Serverless Solutions',
        'Monitoring & Logging',
        'Disaster Recovery',
      ],
      technologies: ['AWS', 'Azure', 'Google Cloud', 'Kubernetes', 'Terraform', 'Jenkins'],
      color: 'from-orange-500 to-red-500',
      process: [
        'Infrastructure Planning',
        'Environment Setup',
        'Automation',
        'Monitoring & Maintenance',
      ],
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
  ];

  const serviceBenefits = [
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level security protocols and compliance standards',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Zap,
      title: 'High Performance',
      description: 'Optimized solutions for maximum speed and efficiency',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Dedicated teams working closely with your business',
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: Settings,
      title: 'Custom Solutions',
      description: 'Tailored approaches for unique business needs',
      color: 'from-orange-500 to-red-500'
    },
  ];

   const addonServices = [
      {
        category: '🖼️ Offline / Print Promotional Design Services',
        icon: FileText,
        color: 'from-blue-500 to-cyan-500',
        services: [
          'Brochure Design - Professional brochures featuring your website URL and QR code to guide customers online',
          'Flyer / Pamphlet Design - Perfect for local distribution, events, and product launches',
          'Flex / Banner Design - Eye-catching designs for exhibitions, storefronts, and outdoor promotions',
          'Poster Design - Promote events, offers, or announcements with impactful visual posters',
          'Business Card Design - Branded cards with website, email, social media, and QR code integration',
          'Letterhead & Envelope Design - Consistent branding for all official communications',
          'Product Packaging & Label Design - Showcase your brand identity and website presence on products'
        ]
      },
      {
        category: '💻 Online / Digital Marketing Collateral',
        icon: Share2,
        color: 'from-green-500 to-emerald-500',
        services: [
          'Social Media Post Templates - Ready-to-use branded templates for regular, professional posting',
          'Ad Banner Design - Optimized creatives for Google Ads, Facebook Ads, Instagram Ads, and more',
          'Email Newsletter Templates - Attractive layouts for offers, launches, and promotions',
          'Digital Posters & Event Invitations - Tailored for online campaigns and virtual events',
          'Website Launch Announcement Creatives - Spread the word about your new website across all platforms',
          'QR Code Creation - Custom QR codes linked directly to your website for easy access',
          'Digital Brand Kit - Complete set of branded assets for consistent online presence'
        ]
      }
    ];

  const approach = [
    {
      step: '01',
      title: 'Discovery & Strategy',
      description: 'We begin by understanding your business goals, target audience, and technical requirements.',
      icon: Target,
      color: 'text-blue-500'
    },
    {
      step: '02',
      title: 'Design & Planning',
      description: 'Creating detailed specifications, wireframes, and project timelines.',
      icon: Palette,
      color: 'text-green-500'
    },
    {
      step: '03',
      title: 'Development & Testing',
      description: 'Agile development with continuous testing and quality assurance.',
      icon: Code2,
      color: 'text-purple-500'
    },
    {
      step: '04',
      title: 'Deployment & Support',
      description: 'Seamless launch and ongoing maintenance with 24/7 support.',
      icon: Rocket,
      color: 'text-orange-500'
    },
  ];

  const technologies = [
    {
      category: 'Frontend',
      icon: Globe, // Use single icon instead of array
      technologies: ['React', 'Vue.js', 'Angular', 'TypeScript', 'Tailwind CSS'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      category: 'Backend',
      icon: Database, // Use single icon instead of array
      technologies: ['Node.js', 'Python', 'Java', 'PostgreSQL', 'MongoDB'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      category: 'Mobile',
      icon: Smartphone, // Use single icon instead of array
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
      color: 'from-purple-500 to-violet-500'
    },
    {
      category: 'DevOps',
      icon: Settings, // Use single icon instead of array
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform'],
      color: 'from-orange-500 to-red-500'
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-800/70"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-syne font-bold text-4xl lg:text-5xl mb-6">
              Our Services
            </h1>
            <p className="font-sora text-lg text-white/90 max-w-2xl mx-auto">
              Comprehensive technology solutions designed to transform your business 
              and accelerate your digital journey with innovation and excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Technology Services" 
                  className="w-full h-[400px] sm:h-[500px] lg:h-[550px] object-cover"
                />
              </div>
            </motion.div>

            {/* Right Side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
                  What We Offer
                </p>
              </div>
              
              <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-800 mb-4 sm:mb-6">
                Comprehensive <span className="text-green-600">Digital Solutions</span>
              </h2>
              
              <p className="font-sora text-base sm:text-lg text-neutral-600 mb-6 sm:mb-8 leading-relaxed">
                From concept to deployment, we provide end-to-end technology services that 
                drive growth, enhance efficiency, and create exceptional digital experiences 
                for your customers.
              </p>

              {/* Benefits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {serviceBenefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center space-x-3 p-3 rounded-lg bg-neutral-50"
                  >
                    <div className={`w-10 h-10 bg-gradient-to-r ${benefit.color} rounded-lg flex items-center justify-center`}>
                      <benefit.icon className="text-white" size={18} />
                    </div>
                    <div>
                      <h4 className="font-syne font-semibold text-neutral-800 text-sm">{benefit.title}</h4>
                      <p className="font-sora text-xs text-neutral-600">{benefit.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-16 sm:py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 sm:mb-16"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
                Our Expertise
              </p>
            </div>
            <h2 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
              Specialized <span className="text-green-600">Services</span>
            </h2>
            <p className="font-sora text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto">
              Tailored solutions for every stage of your digital transformation journey
            </p>
          </motion.div>

          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="scroll-mt-24"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}>
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                      <service.icon className="text-white" size={32} />
                    </div>
                    <h3 className="font-syne font-bold text-3xl text-neutral-800 mb-3">
                      {service.title}
                    </h3>
                    <p className="font-sora text-green-600 font-medium mb-6">
                      {service.subtitle}
                    </p>
                    <p className="font-sora text-neutral-700 leading-relaxed mb-8">
                      {service.description}
                    </p>
                    
                    {/* Features */}
                    <div className="grid grid-cols-1 gap-3 mb-8">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-3">
                          <CheckCircle className="text-green-500 flex-shrink-0" size={18} />
                          <span className="font-sora text-neutral-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="mb-8">
                      <h4 className="font-syne font-semibold text-lg text-neutral-800 mb-3">
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-white rounded-full text-sm font-sora text-neutral-700 border border-neutral-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-sora font-semibold rounded-full hover:bg-green-700 transition-all duration-300 group"
                    >
                      Start Project
                      <ArrowRight
                        size={18}
                        className="ml-2 group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                  </div>

                  {/* Image & Process */}
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="relative">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-64 object-cover rounded-2xl mb-6"
                      />
                      <div className="bg-white p-6 rounded-2xl shadow-lg">
                        <h4 className="font-syne font-semibold text-lg text-neutral-800 mb-4">
                          Development Process
                        </h4>
                        <div className="space-y-3">
                          {service.process.map((step, stepIndex) => (
                            <div key={stepIndex} className="flex items-center space-x-3">
                              <div className={`w-8 h-8 bg-gradient-to-r ${service.color} rounded-full flex items-center justify-center text-white font-syne font-semibold text-sm`}>
                                {stepIndex + 1}
                              </div>
                              <span className="font-sora text-neutral-700 text-sm">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Boost Your Impact */}

      <section className="py-16 sm:py-20 bg-gradient-to-br from-neutral-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 sm:mb-16"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
                Boost Your Impact
              </p>
            </div>
            <h2 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
               Our <span className="text-green-600">Add-On Services</span>
            </h2>
            <p className="font-sora text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto">
              Boost your website's impact with professional offline and digital promotional designs that drive attention and engagement
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {addonServices.map((category, index) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden h-full">
                  <div className="p-8">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center text-white`}>
                        <category.icon size={24} />
                      </div>
                      <h3 className="font-syne font-bold text-xl text-neutral-800">
                        {category.category}
                      </h3>
                    </div>
                    
                    <div className="space-y-4">
                      {category.services.map((service, serviceIndex) => (
                        <div key={serviceIndex} className="flex items-start space-x-3">
                          <Gift className="text-green-500 flex-shrink-0 mt-1" size={16} />
                          <span className="font-sora text-neutral-700 text-sm leading-relaxed">
                            {service}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className={`bg-gradient-to-r ${category.color} h-2 w-0 group-hover:w-full transition-all duration-500`}></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional CTA for Add-on Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mt-12"
          >
            <p className="font-sora text-neutral-600 mb-6">
              Enhance your digital presence with our comprehensive add-on services
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-green-600 text-white font-syne font-semibold rounded-full hover:bg-green-700 transition-all duration-300 group"
            >
              Get Add-On Services
              <ArrowRight
                size={20}
                className="ml-2 group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 sm:mb-16"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
                How We Work
              </p>
            </div>
            <h2 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
              Our <span className="text-green-600">Approach</span>
            </h2>
            <p className="font-sora text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto">
              A structured methodology that ensures success at every stage of your project
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {approach.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="bg-neutral-50 p-8 rounded-2xl hover:bg-green-50 transition-all duration-300 hover:shadow-lg">
                  <div className={`w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 border-2 ${step.color}`}>
                    <step.icon className={step.color} size={28} />
                  </div>
                  <div className="font-syne font-bold text-2xl text-neutral-800 mb-2">{step.step}</div>
                  <h3 className="font-syne font-semibold text-lg text-neutral-800 mb-3">
                    {step.title}
                  </h3>
                  <p className="font-sora text-neutral-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Technology Stack */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-neutral-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 sm:mb-16"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
                Technology Stack
              </p>
            </div>
            <h2 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
              Our <span className="text-green-600">Technologies</span>
            </h2>
            <p className="font-sora text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto">
              Leveraging the latest technologies to build robust and scalable solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className={`w-12 h-12 bg-gradient-to-r ${tech.color} rounded-2xl flex items-center justify-center text-white`}>
                          <tech.icon size={24} />
                        </div>
                        <div>
                          <h3 className="font-syne font-bold text-2xl text-neutral-800">
                            {tech.category}
                          </h3>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {tech.technologies.map((technology, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs font-sora font-medium"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className={`bg-gradient-to-r ${tech.color} h-2 w-0 group-hover:w-full transition-all duration-500`}></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
    <section className="relative bg-tech">
           <div className="absolute inset-0 bg-overlay"></div>
           <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
             <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-white">
               <div className="md:w-3/5 text-center md:text-left">
                 <h1 className="font-syne text-4xl md:text-5xl font-bold leading-tight">
                   Ready to Transform {" "}
                   <span className="text-primary-600">Your Business?</span>
                 </h1>
                 <p className="font-sora mt-4 text-lg text-gray-300">
Let's discuss your project requirements and create a solution that drives your business forward.                 </p>
               </div>
               <div className="md:w-2/5 flex justify-center md:justify-end mt-8 md:mt-0 gap-10">
                 <Link
                   to="/contact"
                   className="inline-block px-8 py-4 border-2 border-primary-600 text-primary font-syne font-semibold rounded-full hover:bg-primary hover:text-white transition-colors duration-300"
                 >
                   Start Your Project
                 </Link>
                  <Link
                   to="/contact"
                   className="inline-block px-8 py-4 border-2 border-primary-600 text-primary font-syne font-semibold rounded-full hover:bg-primary hover:text-white transition-colors duration-300"
                 >
                   Learn About Us
                 </Link>
               </div>
             </div>
             <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20">
               <svg
                 fill="none"
                 height="200"
                 viewBox="0 0 200 200"
                 width="200"
                 xmlns="http://www.w3.org/2000/svg"
               >
                 <g>
                   <circle
                     cx="100"
                     cy="40"
                     r="10"
                     stroke="#16a34a"
                     strokeWidth="2"
                   ></circle>
                   <circle
                     cx="150"
                     cy="70"
                     r="10"
                     stroke="#16a34a"
                     strokeWidth="2"
                   ></circle>
                   <circle
                     cx="150"
                     cy="130"
                     r="10"
                     stroke="#16a34a"
                     strokeWidth="2"
                   ></circle>
                   <circle
                     cx="100"
                     cy="160"
                     r="10"
                     stroke="#16a34a"
                     strokeWidth="2"
                   ></circle>
                   <circle
                     cx="50"
                     cy="130"
                     r="10"
                     stroke="#16a34a"
                     strokeWidth="2"
                   ></circle>
                   <circle
                     cx="50"
                     cy="70"
                     r="10"
                     stroke="#16a34a"
                     strokeWidth="2"
                   ></circle>
                   <circle
                     cx="100"
                     cy="100"
                     r="10"
                     stroke="#16a34a"
                     strokeWidth="2"
                   ></circle>
                   <line
                     stroke="#16a34a"
                     strokeWidth="2"
                     x1="100"
                     x2="100"
                     y1="50"
                     y2="90"
                   ></line>
                   <line
                     stroke="#16a34a"
                     strokeWidth="2"
                     x1="140.71"
                     x2="109.29"
                     y1="75.71"
                     y2="94.29"
                   ></line>
                   <line
                     stroke="#16a34a"
                     strokeWidth="2"
                     x1="140.71"
                     x2="109.29"
                     y1="124.29"
                     y2="105.71"
                   ></line>
                   <line
                     stroke="#16a34a"
                     strokeWidth="2"
                     x1="100"
                     x2="100"
                     y1="150"
                     y2="110"
                   ></line>
                   <line
                     stroke="#16a34a"
                     strokeWidth="2"
                     x1="59.29"
                     x2="90.71"
                     y1="124.29"
                     y2="105.71"
                   ></line>
                   <line
                     stroke="#16a34a"
                     strokeWidth="2"
                     x1="59.29"
                     x2="90.71"
                     y1="75.71"
                     y2="94.29"
                   ></line>
                   <line
                     stroke="#16a34a"
                     strokeWidth="2"
                     x1="100"
                     x2="143.3"
                     y1="40"
                     y2="65"
                   ></line>
                   <line
                     stroke="#16a34a"
                     strokeWidth="2"
                     x1="150"
                     x2="150"
                     y1="80"
                     y2="120"
                   ></line>
                   <line
                     stroke="#16a34a"
                     strokeWidth="2"
                     x1="143.3"
                     x2="100"
                     y1="135"
                     y2="160"
                   ></line>
                   <line
                     stroke="#16a34a"
                     strokeWidth="2"
                     x1="56.7"
                     x2="100"
                     y1="135"
                     y2="160"
                   ></line>
                   <line
                     stroke="#16a34a"
                     strokeWidth="2"
                     x1="50"
                     x2="50"
                     y1="120"
                     y2="80"
                   ></line>
                   <line
                     stroke="#16a34a"
                     strokeWidth="2"
                     x1="56.7"
                     x2="100"
                     y1="65"
                     y2="40"
                   ></line>
                 </g>
               </svg>
             </div>
           </div>
   
           <style jsx>{`
             .bg-tech {
               background-image: url("https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
               background-size: cover;
               background-position: center;
             }
             .bg-overlay {
               background-color: rgba(0, 0, 0, 0.7);
             }
           `}</style>
         </section>
    </div>
  );
};

export default Services;




// import React from 'react';
// import { motion } from 'framer-motion';
// import { Link } from 'react-router-dom';
// import {
//   Code2,
//   Smartphone,
//   Database,
//   Cloud,
//   Globe,
//   Shield,
//   Zap,
//   Users,
//   ArrowRight,
//   CheckCircle,
//   Monitor,
//   Settings,
//   BarChart3,
//   Target,
//   Rocket,
//   Eye,
//   Heart,
//   Award,
//   Clock,
//   MapPin,
//   Sparkles,
//   TrendingUp,
//   Brain,
//   TestTube,
//   Search,
//   Palette
// } from 'lucide-react';

// const Services = () => {
//   const services = [
//     {
//       id: 'seo',
//       icon: Search,
//       title: 'Search Engine Optimization',
//       subtitle: 'Rank Higher, Grow Faster',
//       description: 'Comprehensive SEO strategies to improve your website visibility, drive organic traffic, and increase conversions through proven optimization techniques.',
//       features: [
//         'Keyword Research & Analysis',
//         'On-Page Optimization',
//         'Off-Page Optimization & Link Building',
//         'Technical SEO Audits',
//         'Content Creation & Optimization',
//         'Local SEO Optimization',
//         'Analytics & Performance Tracking',
//       ],
//       technologies: ['Google Analytics', 'Search Console', 'Ahrefs', 'SEMrush', 'Moz', 'Screaming Frog'],
//       color: 'from-purple-500 to-violet-500',
//       process: [
//         'SEO Audit & Analysis',
//         'Strategy Development',
//         'Implementation',
//         'Monitoring & Reporting',
//       ],
//       image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
//     },
//     {
//       id: 'web',
//       icon: Globe,
//       title: 'Web Application Development',
//       subtitle: 'Modern, Responsive & Scalable',
//       description: 'Build powerful web applications using cutting-edge technologies that deliver exceptional user experiences and drive business growth.',
//       features: [
//         'React & Next.js Development',
//         'Progressive Web Apps (PWAs)',
//         'E-commerce Solutions',
//         'Custom Web Portals',
//         'API Integration',
//         'Performance Optimization',
//       ],
//       technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
//       color: 'from-blue-500 to-cyan-500',
//       process: [
//         'Requirements Analysis',
//         'UI/UX Design',
//         'Development & Testing',
//         'Deployment & Launch',
//       ],
//       image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
//     },
//     {
//       id: 'mobile',
//       icon: Smartphone,
//       title: 'Mobile App Development',
//       subtitle: 'Native & Cross-Platform',
//       description: 'Create stunning mobile applications for iOS and Android that provide seamless user experiences and drive engagement.',
//       features: [
//         'iOS & Android Development',
//         'React Native Apps',
//         'Flutter Applications',
//         'Mobile UI/UX Design',
//         'App Store Optimization',
//         'Push Notifications',
//       ],
//       technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'GraphQL'],
//       color: 'from-green-500 to-emerald-500',
//       process: [
//         'Strategy & Planning',
//         'Design Prototyping',
//         'Development',
//         'Testing & Launch',
//       ],
//       image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
//     },
//     {
//       id: 'backend',
//       icon: Database,
//       title: 'Backend Development & APIs',
//       subtitle: 'Scalable & Secure',
//       description: 'Build robust backend systems and APIs that power your applications with high performance, security, and scalability.',
//       features: [
//         'REST & GraphQL APIs',
//         'Microservices Architecture',
//         'Database Design',
//         'Cloud Infrastructure',
//         'Authentication Systems',
//         'Real-time Features',
//       ],
//       technologies: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker'],
//       color: 'from-purple-500 to-violet-500',
//       process: [
//         'System Design',
//         'API Development',
//         'Database Setup',
//         'Security Implementation',
//       ],
//       image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
//     },
//     {
//       id: 'cloud',
//       icon: Cloud,
//       title: 'Cloud Solutions & DevOps',
//       subtitle: 'Scalable Infrastructure',
//       description: 'Deploy and manage your applications with robust cloud infrastructure and automated DevOps pipelines.',
//       features: [
//         'Cloud Architecture',
//         'CI/CD Pipelines',
//         'Containerization',
//         'Serverless Solutions',
//         'Monitoring & Logging',
//         'Disaster Recovery',
//       ],
//       technologies: ['AWS', 'Azure', 'Google Cloud', 'Kubernetes', 'Terraform', 'Jenkins'],
//       color: 'from-orange-500 to-red-500',
//       process: [
//         'Infrastructure Planning',
//         'Environment Setup',
//         'Automation',
//         'Monitoring & Maintenance',
//       ],
//       image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
//     },
//   ];

//   const serviceBenefits = [
//     {
//       icon: Shield,
//       title: 'Enterprise Security',
//       description: 'Bank-level security protocols and compliance standards',
//       color: 'from-blue-500 to-cyan-500'
//     },
//     {
//       icon: Zap,
//       title: 'High Performance',
//       description: 'Optimized solutions for maximum speed and efficiency',
//       color: 'from-green-500 to-emerald-500'
//     },
//     {
//       icon: Users,
//       title: 'Team Collaboration',
//       description: 'Dedicated teams working closely with your business',
//       color: 'from-purple-500 to-violet-500'
//     },
//     {
//       icon: Settings,
//       title: 'Custom Solutions',
//       description: 'Tailored approaches for unique business needs',
//       color: 'from-orange-500 to-red-500'
//     },
//   ];

//   const approach = [
//     {
//       step: '01',
//       title: 'Discovery & Strategy',
//       description: 'We begin by understanding your business goals, target audience, and technical requirements.',
//       icon: Target,
//       color: 'text-blue-500'
//     },
//     {
//       step: '02',
//       title: 'Design & Planning',
//       description: 'Creating detailed specifications, wireframes, and project timelines.',
//       icon: Palette,
//       color: 'text-green-500'
//     },
//     {
//       step: '03',
//       title: 'Development & Testing',
//       description: 'Agile development with continuous testing and quality assurance.',
//       icon: Code2,
//       color: 'text-purple-500'
//     },
//     {
//       step: '04',
//       title: 'Deployment & Support',
//       description: 'Seamless launch and ongoing maintenance with 24/7 support.',
//       icon: Rocket,
//       color: 'text-orange-500'
//     },
//   ];

//   const technologies = [
//     {
//       category: 'Frontend',
//       icon: Globe, // Use single icon instead of array
//       technologies: ['React', 'Vue.js', 'Angular', 'TypeScript', 'Tailwind CSS'],
//       color: 'from-blue-500 to-cyan-500'
//     },
//     {
//       category: 'Backend',
//       icon: Database, // Use single icon instead of array
//       technologies: ['Node.js', 'Python', 'Java', 'PostgreSQL', 'MongoDB'],
//       color: 'from-green-500 to-emerald-500'
//     },
//     {
//       category: 'Mobile',
//       icon: Smartphone, // Use single icon instead of array
//       technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
//       color: 'from-purple-500 to-violet-500'
//     },
//     {
//       category: 'DevOps',
//       icon: Settings, // Use single icon instead of array
//       technologies: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform'],
//       color: 'from-orange-500 to-red-500'
//     },
//   ];

//   return (
//     <div className="min-h-screen">
//       {/* Hero Section */}
//       <section className="relative h-[700px] flex items-center justify-center overflow-hidden">
//         <div 
//           className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
//           style={{
//             backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
//           }}
//         >
//           <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-800/70"></div>
//         </div>
        
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <h1 className="font-syne font-bold text-4xl lg:text-5xl mb-6">
//               Our Services
//             </h1>
//             <p className="font-sora text-lg text-white/90 max-w-2xl mx-auto">
//               Comprehensive technology solutions designed to transform your business 
//               and accelerate your digital journey with innovation and excellence.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* Services Overview */}
//       <section className="py-16 sm:py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
//             {/* Left Side - Image */}
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8 }}
//               className="relative"
//             >
//               <div className="relative overflow-hidden rounded-2xl">
//                 <img 
//                   src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
//                   alt="Technology Services" 
//                   className="w-full h-[400px] sm:h-[500px] lg:h-[550px] object-cover"
//                 />
//               </div>
//             </motion.div>

//             {/* Right Side - Content */}
//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, delay: 0.2 }}
//             >
//               <div className="inline-flex items-center gap-2 mb-4">
//                 <span className="w-3 h-3 bg-green-500 rounded-full"></span>
//                 <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
//                   What We Offer
//                 </p>
//               </div>
              
//               <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-800 mb-4 sm:mb-6">
//                 Comprehensive <span className="text-green-600">Digital Solutions</span>
//               </h2>
              
//               <p className="font-sora text-base sm:text-lg text-neutral-600 mb-6 sm:mb-8 leading-relaxed">
//                 From concept to deployment, we provide end-to-end technology services that 
//                 drive growth, enhance efficiency, and create exceptional digital experiences 
//                 for your customers.
//               </p>

//               {/* Benefits Grid */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 {serviceBenefits.map((benefit, index) => (
//                   <motion.div
//                     key={benefit.title}
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.6, delay: index * 0.1 }}
//                     className="flex items-center space-x-3 p-3 rounded-lg bg-neutral-50"
//                   >
//                     <div className={`w-10 h-10 bg-gradient-to-r ${benefit.color} rounded-lg flex items-center justify-center`}>
//                       <benefit.icon className="text-white" size={18} />
//                     </div>
//                     <div>
//                       <h4 className="font-syne font-semibold text-neutral-800 text-sm">{benefit.title}</h4>
//                       <p className="font-sora text-xs text-neutral-600">{benefit.description}</p>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Detailed Services */}
//       <section className="py-16 sm:py-20 bg-neutral-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-12 sm:mb-16"
//           >
//             <div className="inline-flex items-center gap-2 mb-4">
//               <span className="w-3 h-3 bg-green-500 rounded-full"></span>
//               <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
//                 Our Expertise
//               </p>
//             </div>
//             <h2 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
//               Specialized <span className="text-green-600">Services</span>
//             </h2>
//             <p className="font-sora text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto">
//               Tailored solutions for every stage of your digital transformation journey
//             </p>
//           </motion.div>

//           <div className="space-y-20">
//             {services.map((service, index) => (
//               <motion.div
//                 key={service.id}
//                 id={service.id}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.8, delay: index * 0.2 }}
//                 className="scroll-mt-24"
//               >
//                 <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
//                   index % 2 === 1 ? 'lg:flex-row-reverse' : ''
//                 }`}>
//                   {/* Content */}
//                   <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
//                     <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
//                       <service.icon className="text-white" size={32} />
//                     </div>
//                     <h3 className="font-syne font-bold text-3xl text-neutral-800 mb-3">
//                       {service.title}
//                     </h3>
//                     <p className="font-sora text-green-600 font-medium mb-6">
//                       {service.subtitle}
//                     </p>
//                     <p className="font-sora text-neutral-700 leading-relaxed mb-8">
//                       {service.description}
//                     </p>
                    
//                     {/* Features */}
//                     <div className="grid grid-cols-1 gap-3 mb-8">
//                       {service.features.map((feature, featureIndex) => (
//                         <div key={featureIndex} className="flex items-center space-x-3">
//                           <CheckCircle className="text-green-500 flex-shrink-0" size={18} />
//                           <span className="font-sora text-neutral-700 text-sm">{feature}</span>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Technologies */}
//                     <div className="mb-8">
//                       <h4 className="font-syne font-semibold text-lg text-neutral-800 mb-3">
//                         Technologies
//                       </h4>
//                       <div className="flex flex-wrap gap-2">
//                         {service.technologies.map((tech, techIndex) => (
//                           <span
//                             key={techIndex}
//                             className="px-3 py-1 bg-white rounded-full text-sm font-sora text-neutral-700 border border-neutral-200"
//                           >
//                             {tech}
//                           </span>
//                         ))}
//                       </div>
//                     </div>

//                     <Link
//                       to="/contact"
//                       className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-sora font-semibold rounded-full hover:bg-green-700 transition-all duration-300 group"
//                     >
//                       Start Project
//                       <ArrowRight
//                         size={18}
//                         className="ml-2 group-hover:translate-x-1 transition-transform"
//                       />
//                     </Link>
//                   </div>

//                   {/* Image & Process */}
//                   <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
//                     <div className="relative">
//                       <img 
//                         src={service.image} 
//                         alt={service.title}
//                         className="w-full h-64 object-cover rounded-2xl mb-6"
//                       />
//                       <div className="bg-white p-6 rounded-2xl shadow-lg">
//                         <h4 className="font-syne font-semibold text-lg text-neutral-800 mb-4">
//                           Development Process
//                         </h4>
//                         <div className="space-y-3">
//                           {service.process.map((step, stepIndex) => (
//                             <div key={stepIndex} className="flex items-center space-x-3">
//                               <div className={`w-8 h-8 bg-gradient-to-r ${service.color} rounded-full flex items-center justify-center text-white font-syne font-semibold text-sm`}>
//                                 {stepIndex + 1}
//                               </div>
//                               <span className="font-sora text-neutral-700 text-sm">{step}</span>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Our Approach */}
//       <section className="py-16 sm:py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-12 sm:mb-16"
//           >
//             <div className="inline-flex items-center gap-2 mb-4">
//               <span className="w-3 h-3 bg-green-500 rounded-full"></span>
//               <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
//                 How We Work
//               </p>
//             </div>
//             <h2 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
//               Our <span className="text-green-600">Approach</span>
//             </h2>
//             <p className="font-sora text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto">
//               A structured methodology that ensures success at every stage of your project
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {approach.map((step, index) => (
//               <motion.div
//                 key={step.step}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 className="text-center group"
//               >
//                 <div className="bg-neutral-50 p-8 rounded-2xl hover:bg-green-50 transition-all duration-300 hover:shadow-lg">
//                   <div className={`w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 border-2 ${step.color}`}>
//                     <step.icon className={step.color} size={28} />
//                   </div>
//                   <div className="font-syne font-bold text-2xl text-neutral-800 mb-2">{step.step}</div>
//                   <h3 className="font-syne font-semibold text-lg text-neutral-800 mb-3">
//                     {step.title}
//                   </h3>
//                   <p className="font-sora text-neutral-600 text-sm leading-relaxed">
//                     {step.description}
//                   </p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>
      

//       {/* Technology Stack */}
//       <section className="py-16 sm:py-20 bg-gradient-to-br from-neutral-50 to-green-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-12 sm:mb-16"
//           >
//             <div className="inline-flex items-center gap-2 mb-4">
//               <span className="w-3 h-3 bg-green-500 rounded-full"></span>
//               <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
//                 Technology Stack
//               </p>
//             </div>
//             <h2 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
//               Our <span className="text-green-600">Technologies</span>
//             </h2>
//             <p className="font-sora text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto">
//               Leveraging the latest technologies to build robust and scalable solutions
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
//             {technologies.map((tech, index) => (
//               <motion.div
//                 key={tech.category}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 className="group"
//               >
//                 <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
//                   <div className="p-8">
//                     <div className="flex items-center justify-between mb-6">
//                       <div className="flex items-center space-x-3">
//                         <div className={`w-12 h-12 bg-gradient-to-r ${tech.color} rounded-2xl flex items-center justify-center text-white`}>
//                           <tech.icon size={24} />
//                         </div>
//                         <div>
//                           <h3 className="font-syne font-bold text-2xl text-neutral-800">
//                             {tech.category}
//                           </h3>
//                         </div>
//                       </div>
//                     </div>
                    
//                     <div className="flex flex-wrap gap-2">
//                       {tech.technologies.map((technology, techIndex) => (
//                         <span 
//                           key={techIndex}
//                           className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs font-sora font-medium"
//                         >
//                           {technology}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
                  
//                   <div className={`bg-gradient-to-r ${tech.color} h-2 w-0 group-hover:w-full transition-all duration-500`}></div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//     <section className="relative bg-tech">
//            <div className="absolute inset-0 bg-overlay"></div>
//            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
//              <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-white">
//                <div className="md:w-3/5 text-center md:text-left">
//                  <h1 className="font-syne text-4xl md:text-5xl font-bold leading-tight">
//                    Ready to Transform {" "}
//                    <span className="text-primary-600">Your Business?</span>
//                  </h1>
//                  <p className="font-sora mt-4 text-lg text-gray-300">
// Let's discuss your project requirements and create a solution that drives your business forward.                 </p>
//                </div>
//                <div className="md:w-2/5 flex justify-center md:justify-end mt-8 md:mt-0 gap-10">
//                  <Link
//                    to="/contact"
//                    className="inline-block px-8 py-4 border-2 border-primary-600 text-primary font-syne font-semibold rounded-full hover:bg-primary hover:text-white transition-colors duration-300"
//                  >
//                    Start Your Project
//                  </Link>
//                   <Link
//                    to="/contact"
//                    className="inline-block px-8 py-4 border-2 border-primary-600 text-primary font-syne font-semibold rounded-full hover:bg-primary hover:text-white transition-colors duration-300"
//                  >
//                    Learn About Us
//                  </Link>
//                </div>
//              </div>
//              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20">
//                <svg
//                  fill="none"
//                  height="200"
//                  viewBox="0 0 200 200"
//                  width="200"
//                  xmlns="http://www.w3.org/2000/svg"
//                >
//                  <g>
//                    <circle
//                      cx="100"
//                      cy="40"
//                      r="10"
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                    ></circle>
//                    <circle
//                      cx="150"
//                      cy="70"
//                      r="10"
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                    ></circle>
//                    <circle
//                      cx="150"
//                      cy="130"
//                      r="10"
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                    ></circle>
//                    <circle
//                      cx="100"
//                      cy="160"
//                      r="10"
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                    ></circle>
//                    <circle
//                      cx="50"
//                      cy="130"
//                      r="10"
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                    ></circle>
//                    <circle
//                      cx="50"
//                      cy="70"
//                      r="10"
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                    ></circle>
//                    <circle
//                      cx="100"
//                      cy="100"
//                      r="10"
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                    ></circle>
//                    <line
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                      x1="100"
//                      x2="100"
//                      y1="50"
//                      y2="90"
//                    ></line>
//                    <line
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                      x1="140.71"
//                      x2="109.29"
//                      y1="75.71"
//                      y2="94.29"
//                    ></line>
//                    <line
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                      x1="140.71"
//                      x2="109.29"
//                      y1="124.29"
//                      y2="105.71"
//                    ></line>
//                    <line
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                      x1="100"
//                      x2="100"
//                      y1="150"
//                      y2="110"
//                    ></line>
//                    <line
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                      x1="59.29"
//                      x2="90.71"
//                      y1="124.29"
//                      y2="105.71"
//                    ></line>
//                    <line
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                      x1="59.29"
//                      x2="90.71"
//                      y1="75.71"
//                      y2="94.29"
//                    ></line>
//                    <line
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                      x1="100"
//                      x2="143.3"
//                      y1="40"
//                      y2="65"
//                    ></line>
//                    <line
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                      x1="150"
//                      x2="150"
//                      y1="80"
//                      y2="120"
//                    ></line>
//                    <line
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                      x1="143.3"
//                      x2="100"
//                      y1="135"
//                      y2="160"
//                    ></line>
//                    <line
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                      x1="56.7"
//                      x2="100"
//                      y1="135"
//                      y2="160"
//                    ></line>
//                    <line
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                      x1="50"
//                      x2="50"
//                      y1="120"
//                      y2="80"
//                    ></line>
//                    <line
//                      stroke="#16a34a"
//                      strokeWidth="2"
//                      x1="56.7"
//                      x2="100"
//                      y1="65"
//                      y2="40"
//                    ></line>
//                  </g>
//                </svg>
//              </div>
//            </div>
   
//            <style jsx>{`
//              .bg-tech {
//                background-image: url("https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
//                background-size: cover;
//                background-position: center;
//              }
//              .bg-overlay {
//                background-color: rgba(0, 0, 0, 0.7);
//              }
//            `}</style>
//          </section>
//     </div>
//   );
// };

// export default Services;