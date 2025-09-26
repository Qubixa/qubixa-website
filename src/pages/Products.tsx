import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Package,
  Mic,
  Shield,
  GraduationCap,
  Database,
  Bot,
  FileCheck,
  Users,
  ArrowRight,
  CheckCircle,
  Star,
  BarChart3,
  Settings,
  Cloud,
  Lock,
  Target,
  Rocket,
  Palette,
  Cpu,
  Server,
  Globe,
  Zap,
  BrainCircuit,
  Network,
  Container,
  Code2,
  Smartphone,
  Cloud as CloudIcon,
  Workflow,
  TestTube2,
  ShipWheel
} from 'lucide-react';

const Products = () => {
  const products = [
    {
      id: 'asset-pro',
      name: 'Qubixa Asset Pro',
      tagline: 'Enterprise Asset Management',
      description: 'Comprehensive asset management solution that helps organizations track, manage, and optimize their resources for maximum efficiency and ROI.',
      icon: Package,
      color: 'from-blue-500 to-cyan-500',
      features: [
        'Real-time Asset Tracking',
        'Maintenance Scheduling',
        'Lifecycle Management',
        'Cost Optimization',
        'Compliance Reporting',
        'Mobile Access',
        'Integration APIs',
        'Custom Workflows',
      ],
      benefits: [
        'Reduce asset downtime by 40%',
        'Improve maintenance efficiency',
        'Lower operational costs',
        'Enhanced compliance tracking',
      ],
      techStack: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Mobile App'],
      industries: ['Manufacturing', 'Healthcare', 'Education', 'Government'],
      demo: 'Available on request',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'speech-pro',
      name: 'Qubixa Speech Pro',
      tagline: 'AI-Powered Speech Recognition',
      description: 'Advanced speech recognition and natural language processing platform that transforms voice into actionable insights with industry-leading accuracy.',
      icon: Mic,
      color: 'from-green-500 to-emerald-500',
      features: [
        'Multi-language Support',
        'Real-time Transcription',
        'Voice Analytics',
        'Custom Voice Models',
        'Noise Cancellation',
        'API Integration',
        'Batch Processing',
        'Speaker Identification',
      ],
      benefits: [
        '99%+ accuracy in transcription',
        'Support for 50+ languages',
        'Real-time processing',
        'Scalable cloud infrastructure',
      ],
      techStack: ['Python', 'TensorFlow', 'FastAPI', 'Docker', 'Kubernetes'],
      industries: ['Media', 'Legal', 'Medical', 'Customer Service'],
      demo: 'Try live demo',
      image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'auditease',
      name: 'AuditEase',
      tagline: 'Compliance Management Platform',
      description: 'Streamlined compliance management platform that simplifies audit processes, ensures regulatory compliance, and reduces risk across your organization.',
      icon: Shield,
      color: 'from-purple-500 to-violet-500',
      features: [
        'Automated Compliance Checks',
        'Risk Assessment Tools',
        'Audit Trail Management',
        'Regulatory Updates',
        'Document Management',
        'Workflow Automation',
        'Reporting Dashboard',
        'Multi-user Access',
      ],
      benefits: [
        'Reduce audit preparation time',
        'Ensure regulatory compliance',
        'Minimize compliance risks',
        'Streamlined documentation',
      ],
      techStack: ['Next.js', 'Express.js', 'MongoDB', 'Docker', 'Microservices'],
      industries: ['Financial Services', 'Healthcare', 'Manufacturing', 'Retail'],
      demo: 'Schedule demo',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'student-hub',
      name: 'Qubixa Student Hub',
      tagline: 'Complete Student Information System',
      description: 'Comprehensive student information system designed for educational institutions to manage student records, academic progress, and administrative processes.',
      icon: GraduationCap,
      color: 'from-orange-500 to-red-500',
      features: [
        'Student Registration',
        'Academic Records',
        'Attendance Tracking',
        'Grade Management',
        'Parent Portal',
        'Staff Management',
        'Fee Management',
        'Report Generation',
      ],
      benefits: [
        'Centralized student data',
        'Improved communication',
        'Automated processes',
        'Enhanced reporting',
      ],
      techStack: ['React', 'Node.js', 'MySQL', 'AWS', 'Progressive Web App'],
      industries: ['Schools', 'Colleges', 'Universities', 'Training Centers'],
      demo: 'Book demonstration',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
  ];

  const productBenefits = [
    {
      icon: Cloud,
      title: 'Cloud Native',
      description: 'Built for scalability and performance in cloud environments',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Bank-level security with advanced encryption protocols',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Settings,
      title: 'Customizable',
      description: 'Flexible configuration to match your business needs',
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Powerful insights with comprehensive reporting tools',
      color: 'from-orange-500 to-red-500'
    },
  ];

  const testimonials = [
    {
      product: 'Asset Pro',
      name: 'Sarah Johnson',
      role: 'Operations Manager, TechCorp',
      content: 'Asset Pro transformed our inventory management. We reduced downtime by 45% and saved thousands in operational costs.',
      rating: 5,
    },
    {
      product: 'Speech Pro',
      name: 'Dr. Michael Chen',
      role: 'Medical Director, HealthPlus',
      content: 'The accuracy of Speech Pro is remarkable. It has streamlined our patient documentation process significantly.',
      rating: 5,
    },
    {
      product: 'AuditEase',
      name: 'Jennifer Martinez',
      role: 'Compliance Officer, FinanceFirst',
      content: 'AuditEase made our audit process so much smoother. What used to take weeks now takes days.',
      rating: 5,
    },
  ];

  const industries = [
    {
      name: 'Healthcare',
      icon: Users,
      description: 'Medical record management and compliance solutions',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Education',
      icon: GraduationCap,
      description: 'Student information systems and learning platforms',
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Manufacturing',
      icon: Package,
      description: 'Asset management and operational efficiency tools',
      color: 'from-purple-500 to-violet-500'
    },
    {
      name: 'Finance',
      icon: BarChart3,
      description: 'Compliance and risk management solutions',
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
            backgroundImage: 'url("https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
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
              Our Products
            </h1>
            <p className="font-sora text-lg text-white/90 max-w-2xl mx-auto">
              Innovative software solutions designed to streamline operations, enhance productivity, 
              and drive business growth across various industries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Overview */}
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
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Qubixa Products" 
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
                  What We Build
                </p>
              </div>
              
              <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-800 mb-4 sm:mb-6">
                Innovative <span className="text-green-600">Software Products</span>
              </h2>
              
              <p className="font-sora text-base sm:text-lg text-neutral-600 mb-6 sm:mb-8 leading-relaxed">
                From enterprise asset management to AI-powered speech recognition, our products 
                are built with cutting-edge technology and designed to solve real-world business 
                challenges.
              </p>

              {/* Benefits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {productBenefits.map((benefit, index) => (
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

      {/* Detailed Products */}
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
                Our Portfolio
              </p>
            </div>
            <h2 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
              Featured <span className="text-green-600">Products</span>
            </h2>
            <p className="font-sora text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto">
              Comprehensive solutions designed to meet the unique needs of various industries
            </p>
          </motion.div>

          <div className="space-y-20">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                id={product.id}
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
                    <div className={`w-16 h-16 bg-gradient-to-r ${product.color} rounded-2xl flex items-center justify-center mb-6`}>
                      <product.icon className="text-white" size={32} />
                    </div>
                    <h3 className="font-syne font-bold text-3xl text-neutral-800 mb-3">
                      {product.name}
                    </h3>
                    <p className="font-sora text-green-600 font-medium mb-6">
                      {product.tagline}
                    </p>
                    <p className="font-sora text-neutral-700 leading-relaxed mb-8">
                      {product.description}
                    </p>
                    
                    {/* Benefits */}
                    <div className="grid grid-cols-1 gap-3 mb-8">
                      {product.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center space-x-3">
                          <CheckCircle className="text-green-500 flex-shrink-0" size={18} />
                          <span className="font-sora text-neutral-700 text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {/* Industries */}
                    <div className="mb-8">
                      <h4 className="font-syne font-semibold text-lg text-neutral-800 mb-3">
                        Target Industries
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {product.industries.map((industry, industryIndex) => (
                          <span
                            key={industryIndex}
                            className="px-3 py-1 bg-white rounded-full text-sm font-sora text-neutral-700 border border-neutral-200"
                          >
                            {industry}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link
                        to="/contact"
                        className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-sora font-semibold rounded-full hover:bg-green-700 transition-all duration-300 group"
                      >
                        {product.demo}
                        <ArrowRight
                          size={18}
                          className="ml-2 group-hover:translate-x-1 transition-transform"
                        />
                      </Link>
                      <Link
                        to="/contact"
                        className="inline-flex items-center px-6 py-3 border-2 border-green-600 text-green-600 font-sora font-semibold rounded-full hover:bg-green-600 hover:text-white transition-all duration-300"
                      >
                        Request Quote
                      </Link>
                    </div>
                  </div>

                  {/* Image & Features */}
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="relative">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-64 object-cover rounded-2xl mb-6"
                      />
                      <div className="bg-white p-6 rounded-2xl shadow-lg">
                        <h4 className="font-syne font-semibold text-lg text-neutral-800 mb-4">
                          Key Features
                        </h4>
                        <div className="space-y-3">
                          {product.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center space-x-3">
                              <div className={`w-8 h-8 bg-gradient-to-r ${product.color} rounded-full flex items-center justify-center text-white font-syne font-semibold text-sm`}>
                                {featureIndex + 1}
                              </div>
                              <span className="font-sora text-neutral-700 text-sm">{feature}</span>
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

      {/* Industries We Serve */}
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
                Industries
              </p>
            </div>
            <h2 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
              Industries We <span className="text-green-600">Serve</span>
            </h2>
            <p className="font-sora text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto">
              Our products are designed to meet the unique challenges of various sectors
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="bg-neutral-50 p-8 rounded-2xl hover:bg-green-50 transition-all duration-300 hover:shadow-lg">
                  <div className={`w-16 h-16 bg-gradient-to-r ${industry.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <industry.icon className="text-white" size={28} />
                  </div>
                  <h3 className="font-syne font-semibold text-xl text-neutral-800 mb-3">
                    {industry.name}
                  </h3>
                  <p className="font-sora text-neutral-600 text-sm leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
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
                Success Stories
              </p>
            </div>
            <h2 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
              What Our <span className="text-green-600">Clients Say</span>
            </h2>
            <p className="font-sora text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto">
              See how our products are helping businesses achieve their goals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-sora font-medium">
                        {testimonial.product}
                      </span>
                      <div className="flex items-center">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="text-yellow-400 fill-current"
                            size={16}
                          />
                        ))}
                      </div>
                    </div>
                    
                    <p className="font-sora text-neutral-700 leading-relaxed mb-6">
                      "{testimonial.content}"
                    </p>
                    
                    <div className="border-t pt-6">
                      <h4 className="font-syne font-semibold text-neutral-800">
                        {testimonial.name}
                      </h4>
                      <p className="font-sora text-sm text-neutral-600">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-green-500 to-cyan-500 h-2 w-0 group-hover:w-full transition-all duration-500"></div>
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
                   Ready to Experience{" "}
                   <span className="text-primary-600">Our Products?</span>
                 </h1>
                 <p className="font-sora mt-4 text-lg text-gray-300">
                   Schedule a personalized demonstration and see how our solutions can transform your business.
                 </p>
               </div>
               <div className="md:w-2/5 flex justify-center md:justify-end mt-8 md:mt-0">
                 <Link
                   to="/contact"
                   className="inline-block px-8 py-4 border-2 border-primary-600 text-primary font-syne font-semibold rounded-full hover:bg-primary hover:text-white transition-colors duration-300"
                 >
                   Schedule Demo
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

export default Products;