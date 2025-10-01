// import React from 'react';
// import { motion } from 'framer-motion';
// import { Link } from 'react-router-dom';
// import {
//   Package,
//   Mic,
//   Shield,
//   GraduationCap,
//   Database,
//   Bot,
//   FileCheck,
//   Users,
//   ArrowRight,
//   CheckCircle,
//   Star,
//   BarChart3,
//   Settings,
//   Cloud,
//   Lock,
//   Target,
//   Rocket,
//   Palette,
//   Cpu,
//   Server,
//   Globe,
//   Zap,
//   BrainCircuit,
//   Network,
//   Container,
//   Code2,
//   Smartphone,
//   Cloud as CloudIcon,
//   Workflow,
//   TestTube2,
//   ShipWheel
// } from 'lucide-react';

// const Products = () => {
//   const products = [
//     {
//       id: 'auditease',
//       name: 'AuditEase',
//       tagline: 'Compliance Management Platform',
//       description: 'Streamlined compliance management platform that simplifies audit processes, ensures regulatory compliance, and reduces risk across your organization.',
//       icon: Shield,
//       color: 'from-purple-500 to-violet-500',
//       features: [
//         'Automated Compliance Checks',
//         'Risk Assessment Tools',
//         'Audit Trail Management',
//         'Regulatory Updates',
//         'Document Management',
//         'Workflow Automation',
//         'Reporting Dashboard',
//         'Multi-user Access',
//       ],
//       benefits: [
//         'Reduce audit preparation time',
//         'Ensure regulatory compliance',
//         'Minimize compliance risks',
//         'Streamlined documentation',
//       ],
//       techStack: ['Next.js', 'Express.js', 'MongoDB', 'Docker', 'Microservices'],
//       industries: ['Financial Services', 'Healthcare', 'Manufacturing', 'Retail'],
//       demo: 'Schedule demo',
//       image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
//     },
//     {
//       id: 'student-hub',
//       name: 'Qubixa Student Hub',
//       tagline: 'Complete Student Information System',
//       description: 'Comprehensive student information system designed for educational institutions to manage student records, academic progress, and administrative processes.',
//       icon: GraduationCap,
//       color: 'from-orange-500 to-red-500',
//       features: [
//         'Student Registration',
//         'Academic Records',
//         'Attendance Tracking',
//         'Grade Management',
//         'Parent Portal',
//         'Staff Management',
//         'Fee Management',
//         'Report Generation',
//       ],
//       benefits: [
//         'Centralized student data',
//         'Improved communication',
//         'Automated processes',
//         'Enhanced reporting',
//       ],
//       techStack: ['React', 'Node.js', 'MySQL', 'AWS', 'Progressive Web App'],
//       industries: ['Schools', 'Colleges', 'Universities', 'Training Centers'],
//       demo: 'Book demonstration',
//       image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
//     },
//   ];

//   const productBenefits = [
//     {
//       icon: Cloud,
//       title: 'Cloud Native',
//       description: 'Built for scalability and performance in cloud environments',
//       color: 'from-blue-500 to-cyan-500'
//     },
//     {
//       icon: Lock,
//       title: 'Enterprise Security',
//       description: 'Bank-level security with advanced encryption protocols',
//       color: 'from-green-500 to-emerald-500'
//     },
//     {
//       icon: Settings,
//       title: 'Customizable',
//       description: 'Flexible configuration to match your business needs',
//       color: 'from-purple-500 to-violet-500'
//     },
//     {
//       icon: BarChart3,
//       title: 'Advanced Analytics',
//       description: 'Powerful insights with comprehensive reporting tools',
//       color: 'from-orange-500 to-red-500'
//     },
//   ];

//   const testimonials = [
//     {
//       product: 'Asset Pro',
//       name: 'Sarah Johnson',
//       role: 'Operations Manager, TechCorp',
//       content: 'Asset Pro transformed our inventory management. We reduced downtime by 45% and saved thousands in operational costs.',
//       rating: 5,
//     },
//     {
//       product: 'Speech Pro',
//       name: 'Dr. Michael Chen',
//       role: 'Medical Director, HealthPlus',
//       content: 'The accuracy of Speech Pro is remarkable. It has streamlined our patient documentation process significantly.',
//       rating: 5,
//     },
//     {
//       product: 'AuditEase',
//       name: 'Jennifer Martinez',
//       role: 'Compliance Officer, FinanceFirst',
//       content: 'AuditEase made our audit process so much smoother. What used to take weeks now takes days.',
//       rating: 5,
//     },
//   ];

//   const industries = [
//     {
//       name: 'Healthcare',
//       icon: Users,
//       description: 'Medical record management and compliance solutions',
//       color: 'from-blue-500 to-cyan-500'
//     },
//     {
//       name: 'Education',
//       icon: GraduationCap,
//       description: 'Student information systems and learning platforms',
//       color: 'from-green-500 to-emerald-500'
//     },
//     {
//       name: 'Manufacturing',
//       icon: Package,
//       description: 'Asset management and operational efficiency tools',
//       color: 'from-purple-500 to-violet-500'
//     },
//     {
//       name: 'Finance',
//       icon: BarChart3,
//       description: 'Compliance and risk management solutions',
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
//             backgroundImage: 'url("https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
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
//               Our Products
//             </h1>
//             <p className="font-sora text-lg text-white/90 max-w-2xl mx-auto">
//               Innovative software solutions designed to streamline operations, enhance productivity, 
//               and drive business growth across various industries.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* Products Overview */}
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
//                   src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
//                   alt="Qubixa Products" 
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
//                   What We Build
//                 </p>
//               </div>
              
//               <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-800 mb-4 sm:mb-6">
//                 Innovative <span className="text-green-600">Software Products</span>
//               </h2>
              
//               <p className="font-sora text-base sm:text-lg text-neutral-600 mb-6 sm:mb-8 leading-relaxed">
//                 From enterprise asset management to AI-powered speech recognition, our products 
//                 are built with cutting-edge technology and designed to solve real-world business 
//                 challenges.
//               </p>

//               {/* Benefits Grid */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 {productBenefits.map((benefit, index) => (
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

//       {/* Detailed Products */}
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
//                 Our Portfolio
//               </p>
//             </div>
//             <h2 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
//               Featured <span className="text-green-600">Products</span>
//             </h2>
//             <p className="font-sora text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto">
//               Comprehensive solutions designed to meet the unique needs of various industries
//             </p>
//           </motion.div>

//           <div className="space-y-20">
//             {products.map((product, index) => (
//               <motion.div
//                 key={product.id}
//                 id={product.id}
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
//                     <div className={`w-16 h-16 bg-gradient-to-r ${product.color} rounded-2xl flex items-center justify-center mb-6`}>
//                       <product.icon className="text-white" size={32} />
//                     </div>
//                     <h3 className="font-syne font-bold text-3xl text-neutral-800 mb-3">
//                       {product.name}
//                     </h3>
//                     <p className="font-sora text-green-600 font-medium mb-6">
//                       {product.tagline}
//                     </p>
//                     <p className="font-sora text-neutral-700 leading-relaxed mb-8">
//                       {product.description}
//                     </p>
                    
//                     {/* Benefits */}
//                     <div className="grid grid-cols-1 gap-3 mb-8">
//                       {product.benefits.map((benefit, benefitIndex) => (
//                         <div key={benefitIndex} className="flex items-center space-x-3">
//                           <CheckCircle className="text-green-500 flex-shrink-0" size={18} />
//                           <span className="font-sora text-neutral-700 text-sm">{benefit}</span>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Industries */}
//                     <div className="mb-8">
//                       <h4 className="font-syne font-semibold text-lg text-neutral-800 mb-3">
//                         Target Industries
//                       </h4>
//                       <div className="flex flex-wrap gap-2">
//                         {product.industries.map((industry, industryIndex) => (
//                           <span
//                             key={industryIndex}
//                             className="px-3 py-1 bg-white rounded-full text-sm font-sora text-neutral-700 border border-neutral-200"
//                           >
//                             {industry}
//                           </span>
//                         ))}
//                       </div>
//                     </div>

//                     <div className="flex flex-col sm:flex-row gap-4">
//                       <Link
//                         to="/contact"
//                         className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-sora font-semibold rounded-full hover:bg-green-700 transition-all duration-300 group"
//                       >
//                         {product.demo}
//                         <ArrowRight
//                           size={18}
//                           className="ml-2 group-hover:translate-x-1 transition-transform"
//                         />
//                       </Link>
//                       <Link
//                         to="/contact"
//                         className="inline-flex items-center px-6 py-3 border-2 border-green-600 text-green-600 font-sora font-semibold rounded-full hover:bg-green-600 hover:text-white transition-all duration-300"
//                       >
//                         Request Quote
//                       </Link>
//                     </div>
//                   </div>

//                   {/* Image & Features */}
//                   <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
//                     <div className="relative">
//                       <img 
//                         src={product.image} 
//                         alt={product.name}
//                         className="w-full h-64 object-cover rounded-2xl mb-6"
//                       />
//                       <div className="bg-white p-6 rounded-2xl shadow-lg">
//                         <h4 className="font-syne font-semibold text-lg text-neutral-800 mb-4">
//                           Key Features
//                         </h4>
//                         <div className="space-y-3">
//                           {product.features.map((feature, featureIndex) => (
//                             <div key={featureIndex} className="flex items-center space-x-3">
//                               <div className={`w-8 h-8 bg-gradient-to-r ${product.color} rounded-full flex items-center justify-center text-white font-syne font-semibold text-sm`}>
//                                 {featureIndex + 1}
//                               </div>
//                               <span className="font-sora text-neutral-700 text-sm">{feature}</span>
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

//       {/* Industries We Serve */}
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
//                 Industries
//               </p>
//             </div>
//             <h2 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
//               Industries We <span className="text-green-600">Serve</span>
//             </h2>
//             <p className="font-sora text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto">
//               Our products are designed to meet the unique challenges of various sectors
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {industries.map((industry, index) => (
//               <motion.div
//                 key={industry.name}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 className="text-center group"
//               >
//                 <div className="bg-neutral-50 p-8 rounded-2xl hover:bg-green-50 transition-all duration-300 hover:shadow-lg">
//                   <div className={`w-16 h-16 bg-gradient-to-r ${industry.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
//                     <industry.icon className="text-white" size={28} />
//                   </div>
//                   <h3 className="font-syne font-semibold text-xl text-neutral-800 mb-3">
//                     {industry.name}
//                   </h3>
//                   <p className="font-sora text-neutral-600 text-sm leading-relaxed">
//                     {industry.description}
//                   </p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//      <section className="relative bg-tech">
//            <div className="absolute inset-0 bg-overlay"></div>
//            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
//              <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-white">
//                <div className="md:w-3/5 text-center md:text-left">
//                  <h1 className="font-syne text-4xl md:text-5xl font-bold leading-tight">
//                    Ready to Experience{" "}
//                    <span className="text-primary-600">Our Products?</span>
//                  </h1>
//                  <p className="font-sora mt-4 text-lg text-gray-300">
//                    Schedule a personalized demonstration and see how our solutions can transform your business.
//                  </p>
//                </div>
//                <div className="md:w-2/5 flex justify-center md:justify-end mt-8 md:mt-0">
//                  <Link
//                    to="/contact"
//                    className="inline-block px-8 py-4 border-2 border-primary-600 text-primary font-syne font-semibold rounded-full hover:bg-primary hover:text-white transition-colors duration-300"
//                  >
//                    Schedule Demo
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

// export default Products;



import React, { useState } from 'react';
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
  ShipWheel,
  X,
  CreditCard,
  Calendar,
  Check,
  BookOpen,
  Clock,
  Award,
  CalendarDays,
  DollarSign,
  MessageSquare,
  FileText,
  TrendingUp,
  Smartphone as MobileIcon,
  Home,
  Receipt,
  CreditCard as PaymentIcon,
  UserCheck,
  MessageCircle,
  Key,
  FolderOpen,
  Calculator,
  PieChart,
  Scale,
  Users as EmployeeIcon,
  ShieldCheck,
  TrendingUp as GrowthIcon,
  Cpu as TechIcon
} from 'lucide-react';

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showPricingModal, setShowPricingModal] = useState(false);
  const [activeTab, setActiveTab] = useState('stock-audit');
  const [activeStudentTab, setActiveStudentTab] = useState('features');
  const [activeSocietyTab, setActiveSocietyTab] = useState('features');
  const [activeAccountingTab, setActiveAccountingTab] = useState('services');

  const products = [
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
      description: 'Our Student Management Hub is an all-in-one digital solution designed to simplify and automate day-to-day academic and administrative tasks for schools, colleges, and training institutes. With a centralized platform, institutions can effortlessly manage student records, attendance, grades, schedules, fees, and communication — all while ensuring accuracy, transparency, and efficiency.',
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
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'society-management',
      name: 'Qubixa Society Management',
      tagline: 'Complete Society Management Solution',
      description: 'Our Society Management Software is a smart and user-friendly platform designed to simplify the management of residential and commercial societies. It helps automate daily operations, improve transparency, and enhance communication between residents, management committees, and facility providers.',
      icon: Home,
      color: 'from-indigo-500 to-purple-500',
      features: [
        'Member Management',
        'Accounting & Billing',
        'Online Payments',
        'Visitor Management',
        'Complaint & Helpdesk',
        'Facility Booking',
        'Notices & Communication',
        'Security & Access Control',
      ],
      benefits: [
        'Automated daily operations',
        'Enhanced transparency',
        'Improved communication',
        'Secure data management',
      ],
      techStack: ['React', 'Node.js', 'MySQL', 'AWS', 'Progressive Web App'],
      industries: ['Residential Societies', 'Commercial Complexes', 'Gated Communities'],
      demo: 'Book demonstration',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'accounting-finance',
      name: 'Qubixa Accounting & Finance',
      tagline: 'Complete Financial Management Solution',
      description: 'Our comprehensive Accounting & Finance platform provides end-to-end financial management solutions for businesses of all sizes. From bookkeeping and tax compliance to financial reporting and advisory services, we streamline your financial operations.',
      icon: Calculator,
      color: 'from-green-500 to-emerald-500',
      features: [
        'Bookkeeping & Accounting',
        'Financial Reporting',
        'Taxation & Compliance',
        'Payroll Processing',
        'Audit & Assurance',
        'Management Accounting',
      ],
      benefits: [
        'Cost savings vs in-house team',
        'Access to expert professionals',
        'Scalability to business needs',
        'Compliance assurance',
      ],
      techStack: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Microservices'],
      industries: ['SMEs', 'Enterprises', 'Startups', 'Multinational Companies'],
      demo: 'Book demonstration',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
  ];

  const studentHubData = {
    features: [
      {
        icon: Database,
        title: 'Centralized Student Database',
        description: 'Manage student profiles, academic records, and personal details in one secure place.'
      },
      {
        icon: Clock,
        title: 'Attendance Tracking',
        description: 'Automated daily, weekly, or monthly attendance with comprehensive reports.'
      },
      {
        icon: Award,
        title: 'Grade & Exam Management',
        description: 'Record marks, generate report cards, and track performance trends over time.'
      },
      {
        icon: CalendarDays,
        title: 'Timetable & Scheduling',
        description: 'Create, share, and update class schedules seamlessly across the institution.'
      },
      {
        icon: DollarSign,
        title: 'Fee Management & Payments',
        description: 'Track dues, generate invoices, and enable secure online payment options.'
      },
      {
        icon: MessageSquare,
        title: 'Communication Tools',
        description: 'Send notifications, announcements, and messages to students & parents instantly.'
      },
      {
        icon: FileText,
        title: 'Document Management',
        description: 'Store certificates, assignments, and important files digitally with easy access.'
      },
      {
        icon: TrendingUp,
        title: 'Analytics & Reports',
        description: 'Gain insights into student performance, attendance, and overall progress.'
      },
      {
        icon: MobileIcon,
        title: 'Mobile Access',
        description: 'Easy-to-use apps for teachers, students, and parents on any device.'
      }
    ],
    benefits: [
      'Saves Time – Automates repetitive administrative tasks',
      'Enhances Accuracy – Reduces errors in records, grades, and payments',
      'Boosts Engagement – Improves communication between teachers, students, and parents',
      'Improves Learning Outcomes – Tracks student progress to provide timely support',
      'Cost-Effective – Cuts down paperwork and manual processes',
      'Scalable & Flexible – Adapts to institutions of all sizes',
      'Data Security – Protects sensitive student information with secure access controls'
    ]
  };

  const societyManagementData = {
    features: [
      {
        icon: Users,
        title: 'Member Management',
        description: 'Maintain detailed resident profiles with contact, vehicle, and unit information.'
      },
      {
        icon: Receipt,
        title: 'Accounting & Billing',
        description: 'Automate maintenance fee calculations, generate invoices, and track payments.'
      },
      {
        icon: PaymentIcon,
        title: 'Online Payments',
        description: 'Secure and convenient payment options with instant receipts.'
      },
      {
        icon: UserCheck,
        title: 'Visitor Management',
        description: 'Record visitor entries/exits with gate pass or digital verification.'
      },
      {
        icon: MessageCircle,
        title: 'Complaint & Helpdesk',
        description: 'Easy ticketing system for residents to raise and track complaints.'
      },
      {
        icon: Calendar,
        title: 'Facility Booking',
        description: 'Reserve community halls, gyms, sports areas, and other amenities online.'
      },
      {
        icon: MessageSquare,
        title: 'Notices & Communication',
        description: 'Send announcements, alerts, and updates directly to residents.'
      },
      {
        icon: Key,
        title: 'Security & Access Control',
        description: 'Integration with smart gates, RFID, or QR-based entry systems.'
      },
      {
        icon: FolderOpen,
        title: 'Document Repository',
        description: 'Store society documents, meeting minutes, and circulars securely.'
      },
      {
        icon: MobileIcon,
        title: 'Mobile App Access',
        description: 'Manage society tasks on the go for admins, residents, and security staff.'
      }
    ],
    benefits: [
      'Time-Saving Automation – Reduces manual effort in billing, communication, and record-keeping.',
      'Transparency & Trust – Ensures clear records of finances, notices, and decisions.',
      'Better Communication – Connects residents, committee members, and staff seamlessly.',
      'Financial Accuracy – Eliminates errors in accounting and payment tracking.',
      'Enhanced Security – Monitors visitors, vehicles, and access in real-time.',
      'Convenience for Residents – Pay dues, book facilities, and raise issues from a mobile app.',
      'Scalable & Customizable – Works for small societies as well as large gated communities.',
      'Improved Community Living – Creates a collaborative, well-managed environment.'
    ]
  };

  const accountingFinanceData = {
    services: [
      {
        category: 'Bookkeeping & Accounting',
        items: [
          'Recording daily financial transactions',
          'Accounts receivable/payable management',
          'General ledger maintenance',
          'Bank reconciliation'
        ]
      },
      {
        category: 'Financial Reporting',
        items: [
          'Balance Sheet, P&L, and Cash Flow statements',
          'Management Information System (MIS) reports',
          'Budget vs Actual analysis',
          'Consolidated reporting for multiple entities'
        ]
      },
      {
        category: 'Taxation & Compliance',
        items: [
          'Direct tax (Income Tax, Corporate Tax) filings',
          'Indirect tax (GST, VAT, Sales Tax) compliance',
          'TDS/TCS management',
          'Tax audits & assessments'
        ]
      },
      {
        category: 'Payroll Processing',
        items: [
          'Salary computation & disbursement',
          'Provident Fund (PF), ESIC, Gratuity compliance',
          'Payslips, Form 16, and employee tax declarations'
        ]
      },
      {
        category: 'Audit & Assurance',
        items: [
          'Statutory audit support',
          'Internal audits',
          'Risk assessment & process audits',
          'Compliance audit'
        ]
      },
      {
        category: 'Management Accounting',
        items: [
          'Cost accounting & control',
          'Break-even & profitability analysis',
          'Budgeting & forecasting',
          'Variance analysis'
        ]
      },
      {
        category: 'Corporate Finance & Advisory',
        items: [
          'Working capital management',
          'Investment advisory',
          'Debt & equity funding support',
          'Mergers & acquisitions (M&A) advisory'
        ]
      },
      {
        category: 'Technology-Enabled Services',
        items: [
          'Accounting software setup (Tally, Zoho Books, QuickBooks, SAP, Oracle)',
          'Cloud-based bookkeeping',
          'Automation of invoicing, expense management',
          'Data analytics & dashboards'
        ]
      }
    ],
    benefits: [
      'Cost savings (vs. in-house team)',
      'Access to expert CA/CFA/CPA professionals',
      'Scalability (adjust to volume of business)',
      'Compliance assurance (avoid penalties)',
      'Focus on core business while finance is managed'
    ]
  };

  const auditModules = {
    'stock-audit': {
      title: 'Stock Audit / Inventory Audit',
      features: [
        {
          title: 'Automated Stock Counting',
          description: 'Tracks and reconciles physical stock with recorded data.'
        },
        {
          title: 'Barcode / RFID Scanning Support',
          description: 'Quick scanning of products for faster and more accurate auditing.'
        },
        {
          title: 'Real-Time Inventory Tracking',
          description: 'Updates stock levels instantly across locations.'
        },
        {
          title: 'Multi-Location Management',
          description: 'Consolidated view of stock from warehouses, branches, and outlets.'
        },
        {
          title: 'Audit Trail & History Logs',
          description: 'Records all stock movements, adjustments, and audit results.'
        },
        {
          title: 'Discrepancy Detection',
          description: 'Identifies missing, excess, or damaged inventory.'
        },
        {
          title: 'Integration with ERP / Accounting Systems',
          description: 'Syncs with financial and operational systems for accuracy.'
        },
        {
          title: 'User Role & Access Control',
          description: 'Restricts and monitors access based on roles.'
        },
        {
          title: 'Customizable Reports & Dashboards',
          description: 'Detailed audit reports, variance analysis, and inventory KPIs.'
        },
        {
          title: 'Mobile App Support',
          description: 'On-the-go auditing using smartphones or tablets.'
        }
      ],
      benefits: [
        'Accuracy & Transparency - Minimizes human errors, ensuring reliable stock data.',
        'Fraud & Theft Prevention - Detects discrepancies early, reducing risks of pilferage.',
        'Time & Cost Savings - Speeds up audits compared to manual counting.',
        'Better Compliance - Helps meet statutory requirements (tax, financial reporting).',
        'Optimized Inventory Management - Avoids overstocking or stockouts by providing real-time visibility.',
        'Improved Decision-Making - Data-driven insights for procurement, sales, and finance teams.',
        'Enhanced Productivity - Employees spend less time auditing and more time on value-added tasks.',
        'Scalability - Supports businesses of all sizes, from retail stores to large warehouses.'
      ]
    },
    'concurrent-audit': {
      title: 'Concurrent Audit',
      features: [
        {
          title: 'Real-Time Transaction Monitoring',
          description: 'Tracks financial transactions as they occur.'
        },
        {
          title: 'Automated Compliance Checks',
          description: 'Flags deviations from regulatory guidelines (RBI, SEBI, etc.).'
        },
        {
          title: 'Risk & Fraud Detection',
          description: 'AI/ML-based anomaly detection to spot suspicious activity.'
        },
        {
          title: 'Audit Trail & Logs',
          description: 'Maintains detailed records of all user actions and system changes.'
        },
        {
          title: 'Document & Evidence Management',
          description: 'Digital storage of supporting documents for quick verification.'
        },
        {
          title: 'Alerts & Notifications',
          description: 'Instant alerts for high-risk or policy-violating activities.'
        },
        {
          title: 'Integration with Core Systems',
          description: 'Works with ERP, Core Banking Systems (CBS), and accounting platforms.'
        },
        {
          title: 'Customizable Checklists',
          description: 'Configurable audit templates as per industry/regulatory needs.'
        },
        {
          title: 'Dashboard & Reporting',
          description: 'Graphical dashboards with risk scoring and exception reports.'
        },
        {
          title: 'User Access Control',
          description: 'Role-based permissions for auditors, managers, and administrators.'
        }
      ],
      benefits: [
        'Early Detection of Irregularities - Helps prevent fraud and errors before they escalate.',
        'Regulatory Compliance - Ensures adherence to statutory and industry-specific requirements.',
        'Transparency & Accountability - Full audit trail strengthens trust with regulators and stakeholders.',
        'Operational Efficiency - Automates routine checks, reducing manual workload.',
        'Cost Savings - Prevents financial losses from fraud, errors, or penalties.',
        'Continuous Monitoring - Unlike periodic audits, provides ongoing assurance.',
        'Improved Risk Management - Identifies high-risk areas quickly for corrective action.',
        'Scalability - Suitable for small financial institutions to large enterprises.',
        'Better Decision Support - Data-driven insights for management to improve internal controls.',
        'Remote Accessibility - Cloud-enabled versions allow auditors to monitor from anywhere.'
      ]
    },
    'credit-audit': {
      title: 'Credit / Loan Monitoring Audit',
      features: [
        {
          title: 'Automated Loan Data Validation',
          description: 'Verifies loan documentation, sanction limits, collateral details, and compliance with approval terms.'
        },
        {
          title: 'Real-Time Loan Monitoring',
          description: 'Tracks disbursements, repayments, overdue accounts, and restructuring.'
        },
        {
          title: 'Early Warning System (EWS)',
          description: 'AI/ML-driven alerts for potential defaults, irregularities, or stressed assets.'
        },
        {
          title: 'Regulatory Compliance Checks',
          description: 'Ensures adherence to RBI, Basel norms, and internal credit policies.'
        },
        {
          title: 'Portfolio Risk Analysis',
          description: 'Monitors sector-wise, borrower-wise, and region-wise exposure.'
        },
        {
          title: 'Audit Trail & Exception Reporting',
          description: 'Logs discrepancies, breaches of sanction conditions, and overdue interest.'
        },
        {
          title: 'Credit Rating & Scoring Integration',
          description: 'Links with credit bureaus (CIBIL, Experian, etc.) and internal scoring models.'
        },
        {
          title: 'Collateral & Security Monitoring',
          description: 'Tracks valuation, insurance, and documentation of pledged assets.'
        },
        {
          title: 'Customizable Audit Checklists',
          description: 'Configurable templates for different loan types (term loan, CC/OD, retail, corporate).'
        },
        {
          title: 'Dashboards & MIS Reports',
          description: 'Provides loan performance analytics, NPA trends, and borrower risk profiles.'
        }
      ],
      benefits: [
        'Prevents Loan Defaults & NPAs - Early detection of stressed accounts reduces bad loans.',
        'Regulatory Compliance - Helps meet RBI/NBFC audit requirements and reduces penalty risk.',
        'Fraud & Irregularity Detection - Identifies fake documentation, diversion of funds, and misuse of credit.',
        'Transparency & Accountability - Maintains audit trails for internal and external review.',
        'Risk Management - Enables proactive corrective actions by monitoring high-risk borrowers.',
        'Operational Efficiency - Automates loan auditing, saving time and reducing manual effort.',
        'Cost Savings - Reduces losses from NPAs, frauds, and regulatory penalties.',
        'Better Credit Decisions - Provides insights into borrower behavior, repayment capacity, and portfolio health.',
        'Improved Customer Relationship - Helps in structured loan monitoring, reducing disputes with borrowers.',
        'Scalable & Flexible - Supports multiple loan types, institutions, and compliance frameworks.'
      ]
    },
    'revenue-audit': {
      title: 'Revenue / Expenses Audit',
      features: [
        {
          title: 'Automated Data Validation',
          description: 'Cross-checks recorded revenues and expenses with invoices, receipts, and bank statements.'
        },
        {
          title: 'Revenue Stream Analysis',
          description: 'Monitors multiple income sources (sales, services, investments, etc.).'
        },
        {
          title: 'Expense Tracking & Classification',
          description: 'Categorizes operational, administrative, capital, and overhead expenses.'
        },
        {
          title: 'Variance & Trend Analysis',
          description: 'Compares budgeted vs. actual revenues and expenses.'
        },
        {
          title: 'Tax & Compliance Monitoring',
          description: 'Ensures compliance with GST, VAT, Income Tax, and accounting standards.'
        },
        {
          title: 'Fraud & Error Detection',
          description: 'Identifies duplicate payments, inflated expenses, and revenue leakages.'
        },
        {
          title: 'Integration with ERP / Accounting Systems',
          description: 'Syncs with SAP, Tally, QuickBooks, Oracle, etc.'
        },
        {
          title: 'Customizable Audit Checklists',
          description: 'Different templates for industries like retail, manufacturing, banking, etc.'
        },
        {
          title: 'Audit Trail & Documentation Management',
          description: 'Maintains records for internal and statutory audits.'
        },
        {
          title: 'Reports & Dashboards',
          description: 'Provides detailed MIS reports, profitability analysis, and cost optimization insights.'
        }
      ],
      benefits: [
        'Accuracy in Financial Reporting - Ensures income and expenses are recorded correctly.',
        'Cost Control & Optimization - Identifies unnecessary spending and areas for savings.',
        'Fraud Prevention - Detects revenue leakages, false claims, and financial misstatements.',
        'Regulatory Compliance - Reduces risk of penalties from non-compliance with tax and financial laws.',
        'Budgetary Control - Helps organizations stick to budgets and improve forecasting.',
        'Enhanced Transparency - Provides management and auditors with a clear financial picture.',
        'Time & Effort Savings - Automates reconciliation and reporting tasks.',
        'Better Decision-Making - Enables data-driven decisions on pricing, cost-cutting, and investments.',
        'Improved Profitability - By monitoring revenue leakages and controlling costs.',
        'Scalability - Suitable for SMEs as well as large enterprises with complex revenue/expense structures.'
      ]
    },
    'compliance-audit': {
      title: 'Compliance / Regulatory Audit',
      features: [
        {
          title: 'Automated Compliance Checks',
          description: 'Monitors adherence to statutory, industry-specific, and internal policies.'
        },
        {
          title: 'Regulation Mapping & Repository',
          description: 'Maintains updated databases of relevant laws, rules, and standards (e.g., RBI, SEBI, SOX, GDPR, HIPAA, ISO).'
        },
        {
          title: 'Risk & Control Assessment',
          description: 'Identifies compliance gaps and evaluates associated risks.'
        },
        {
          title: 'Customizable Compliance Checklists',
          description: 'Templates tailored for banking, healthcare, IT, manufacturing, etc.'
        },
        {
          title: 'Real-Time Monitoring & Alerts',
          description: 'Instant notifications for non-compliance or policy breaches.'
        },
        {
          title: 'Audit Trail & Documentation',
          description: 'Maintains detailed records of compliance reviews and corrective actions.'
        },
        {
          title: 'Workflow Automation',
          description: 'Assigns compliance tasks, sets deadlines, and tracks completion.'
        },
        {
          title: 'Integration with ERP & Governance Systems',
          description: 'Connects with existing IT, HR, finance, and operational systems.'
        },
        {
          title: 'Dashboards & Compliance Scorecards',
          description: 'Visual representation of compliance health and risk exposure.'
        },
        {
          title: 'Regulatory Reporting',
          description: 'Generates reports in formats required by regulators and auditors.'
        }
      ],
      benefits: [
        'Reduces Regulatory Risk - Prevents penalties, fines, and reputational damage from non-compliance.',
        'Ensures Transparency & Accountability - Clear audit trail for internal and external regulators.',
        'Enhances Efficiency - Automates repetitive compliance checks, saving time and manpower.',
        'Improved Risk Management - Identifies compliance vulnerabilities before they escalate.',
        'Supports Multi-Jurisdiction Compliance - Helpful for multinational organizations facing diverse regulatory regimes.',
        'Strengthens Governance - Promotes ethical practices and adherence to corporate policies.',
        'Early Warning System - Flags compliance gaps proactively instead of reactive firefighting.',
        'Better Decision-Making - Provides management with insights on regulatory exposure and readiness.',
        'Cost Savings - Avoids losses from non-compliance fines, lawsuits, and inefficiencies.',
        'Scalability & Flexibility - Adapts to changing laws and growing business needs.'
      ]
    }
  };

  const pricingPlans = [
    {
      name: 'Starter',
      price: '$499',
      period: 'month',
      description: 'Perfect for small businesses',
      features: [
        'Up to 5 users',
        'Basic audit modules',
        'Standard support',
        '1GB storage',
        'Basic reporting'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '$899',
      period: 'month',
      description: 'Ideal for growing organizations',
      features: [
        'Up to 20 users',
        'All audit modules',
        'Priority support',
        '10GB storage',
        'Advanced reporting',
        'Custom workflows'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$1,499',
      period: 'month',
      description: 'For large enterprises',
      features: [
        'Unlimited users',
        'All audit modules',
        '24/7 dedicated support',
        'Unlimited storage',
        'Custom integrations',
        'White-label solution',
        'SLA guarantee'
      ],
      popular: false
    }
  ];

  const studentPricingPlans = [
    {
      name: 'Basic',
      price: '$299',
      period: 'month',
      description: 'Perfect for small schools',
      features: [
        'Up to 200 students',
        'Basic features',
        'Email support',
        '5GB storage',
        'Standard reports'
      ],
      popular: false
    },
    {
      name: 'Standard',
      price: '$599',
      period: 'month',
      description: 'Ideal for medium institutions',
      features: [
        'Up to 1000 students',
        'All core features',
        'Priority support',
        '25GB storage',
        'Advanced analytics',
        'Mobile apps'
      ],
      popular: true
    },
    {
      name: 'Premium',
      price: '$999',
      period: 'month',
      description: 'For large educational institutions',
      features: [
        'Unlimited students',
        'All features',
        '24/7 dedicated support',
        'Unlimited storage',
        'Custom integrations',
        'White-label solution',
        'API access'
      ],
      popular: false
    }
  ];

  const societyPricingPlans = [
    {
      name: 'Basic',
      price: '$199',
      period: 'month',
      description: 'Perfect for small societies',
      features: [
        'Up to 50 units',
        'Basic features',
        'Email support',
        '2GB storage',
        'Standard reports'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '$399',
      period: 'month',
      description: 'Ideal for medium societies',
      features: [
        'Up to 200 units',
        'All core features',
        'Priority support',
        '10GB storage',
        'Advanced analytics',
        'Mobile apps'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$699',
      period: 'month',
      description: 'For large gated communities',
      features: [
        'Unlimited units',
        'All features',
        '24/7 dedicated support',
        'Unlimited storage',
        'Custom integrations',
        'White-label solution',
        'API access'
      ],
      popular: false
    }
  ];

  const accountingPricingPlans = [
    {
      name: 'Startup',
      price: '$349',
      period: 'month',
      description: 'Perfect for small businesses',
      features: [
        'Basic bookkeeping',
        'Tax filing support',
        'Email support',
        'Financial reports',
        'Up to 100 transactions/month'
      ],
      popular: false
    },
    {
      name: 'Business',
      price: '$649',
      period: 'month',
      description: 'Ideal for growing businesses',
      features: [
        'Full accounting suite',
        'Tax compliance',
        'Priority support',
        'Advanced reporting',
        'Up to 1000 transactions/month',
        'Payroll processing'
      ],
      popular: true
    },
    {
      name: 'Corporate',
      price: '$1,199',
      period: 'month',
      description: 'For enterprises',
      features: [
        'Complete financial management',
        'Dedicated accountant',
        '24/7 premium support',
        'Custom integrations',
        'Unlimited transactions',
        'Financial advisory'
      ],
      popular: false
    }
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

  const openKnowMoreModal = (product) => {
    setSelectedProduct(product);
    if (product.id === 'student-hub') {
      setActiveStudentTab('features');
    } else if (product.id === 'society-management') {
      setActiveSocietyTab('features');
    } else if (product.id === 'accounting-finance') {
      setActiveAccountingTab('services');
    }
  };

  const closeKnowMoreModal = () => {
    setSelectedProduct(null);
    setActiveTab('stock-audit');
    setActiveSocietyTab('features');
    setActiveAccountingTab('services');
  };

  const openPricingModal = (productId = null) => {
    setShowPricingModal(productId);
  };

  const closePricingModal = () => {
    setShowPricingModal(false);
  };

  const getCurrentPricingPlans = () => {
    switch (showPricingModal) {
      case 'student-hub':
        return studentPricingPlans;
      case 'society-management':
        return societyPricingPlans;
      case 'accounting-finance':
        return accountingPricingPlans;
      default:
        return pricingPlans;
    }
  };

  const getPricingTitle = () => {
    switch (showPricingModal) {
      case 'student-hub':
        return 'Student Hub Pricing';
      case 'society-management':
        return 'Society Management Pricing';
      case 'accounting-finance':
        return 'Accounting & Finance Pricing';
      default:
        return 'AuditEase Pricing';
    }
  };

  const getPricingDescription = () => {
    switch (showPricingModal) {
      case 'student-hub':
        return 'Choose the perfect plan for your educational institution';
      case 'society-management':
        return 'Choose the perfect plan for your society';
      case 'accounting-finance':
        return 'Choose the perfect plan for your financial needs';
      default:
        return 'Choose the perfect plan for your business';
    }
  };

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

                    {/* Updated Button Group - Smaller and in one line */}
                    <div className="flex flex-wrap gap-3">
                      <Link
                        to="/contact"
                        className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-sora font-semibold rounded-full hover:bg-green-700 transition-all duration-300 group text-sm"
                      >
                        {product.demo}
                        <ArrowRight
                          size={16}
                          className="ml-2 group-hover:translate-x-1 transition-transform"
                        />
                      </Link>
                      <button
                        onClick={() => openPricingModal(product.id)}
                        className="inline-flex items-center px-4 py-2 border rounded-full border-green-600 text-green-600 font-sora font-semibold rounded-full hover:bg-green-600 hover:text-white transition-all duration-300 text-sm"
                      >
                        Request Quote
                      </button>
                      <button
                        onClick={() => openKnowMoreModal(product)}
                        className="inline-flex items-center px-4 py-2 bg-purple-600 text-white font-sora font-semibold rounded-full hover:bg-purple-700 transition-all duration-300 text-sm"
                      >
                        Know More
                      </button>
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

      {/* Know More Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
          >
            <div className="flex justify-between items-center p-6 border-b border-neutral-200">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 bg-gradient-to-r ${selectedProduct.color} rounded-xl flex items-center justify-center`}>
                  <selectedProduct.icon className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-syne font-bold text-2xl text-neutral-800">
                    {selectedProduct.name}
                  </h3>
                  <p className="font-sora text-green-600">{selectedProduct.tagline}</p>
                </div>
              </div>
              <button
                onClick={closeKnowMoreModal}
                className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
              >
                <X size={24} className="text-neutral-600" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              {selectedProduct.id === 'auditease' ? (
                <>
                  {/* AuditEase Tabs */}
                  <div className="flex space-x-1 mb-8 bg-neutral-100 p-1 rounded-xl">
                    {Object.keys(auditModules).map((tabKey) => (
                      <button
                        key={tabKey}
                        onClick={() => setActiveTab(tabKey)}
                        className={`flex-1 py-3 px-4 text-sm font-sora font-semibold rounded-lg transition-all duration-300 ${
                          activeTab === tabKey
                            ? 'bg-white text-purple-600 shadow-sm'
                            : 'text-neutral-600 hover:text-neutral-800'
                        }`}
                      >
                        {auditModules[tabKey].title.split(' / ')[0]}
                      </button>
                    ))}
                  </div>

                  {/* AuditEase Tab Content */}
                  <div className="space-y-8">
                    <div>
                      <h4 className="font-syne font-bold text-xl text-neutral-800 mb-6">
                        Features of {auditModules[activeTab].title}
                      </h4>
                      <div className="grid gap-4">
                        {auditModules[activeTab].features.map((feature, index) => (
                          <div key={index} className="flex items-start space-x-4 p-4 bg-neutral-50 rounded-xl">
                            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full flex items-center justify-center text-white font-syne font-semibold text-sm flex-shrink-0">
                              {index + 1}
                            </div>
                            <div>
                              <h5 className="font-syne font-semibold text-neutral-800 mb-1">
                                {feature.title}
                              </h5>
                              <p className="font-sora text-neutral-600 text-sm">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-syne font-bold text-xl text-neutral-800 mb-6">
                        Benefits of {auditModules[activeTab].title}
                      </h4>
                      <div className="grid gap-3">
                        {auditModules[activeTab].benefits.map((benefit, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <CheckCircle className="text-green-500 flex-shrink-0" size={18} />
                            <span className="font-sora text-neutral-700 text-sm">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              ) : selectedProduct.id === 'student-hub' ? (
                <>
                  {/* Student Hub Tabs */}
                  <div className="flex space-x-1 mb-8 bg-neutral-100 p-1 rounded-xl">
                    <button
                      onClick={() => setActiveStudentTab('features')}
                      className={`flex-1 py-3 px-4 text-sm font-sora font-semibold rounded-lg transition-all duration-300 ${
                        activeStudentTab === 'features'
                          ? 'bg-white text-orange-600 shadow-sm'
                          : 'text-neutral-600 hover:text-neutral-800'
                      }`}
                    >
                      Key Features
                    </button>
                    <button
                      onClick={() => setActiveStudentTab('benefits')}
                      className={`flex-1 py-3 px-4 text-sm font-sora font-semibold rounded-lg transition-all duration-300 ${
                        activeStudentTab === 'benefits'
                          ? 'bg-white text-orange-600 shadow-sm'
                          : 'text-neutral-600 hover:text-neutral-800'
                      }`}
                    >
                      Benefits
                    </button>
                  </div>

                  {/* Student Hub Content */}
                  {activeStudentTab === 'features' && (
                    <div>
                      <h4 className="font-syne font-bold text-xl text-neutral-800 mb-6">
                        Comprehensive Features for Educational Excellence
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        {studentHubData.features.map((feature, index) => (
                          <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start space-x-4 p-4 bg-neutral-50 rounded-xl hover:bg-orange-50 transition-colors duration-300"
                          >
                            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                              <feature.icon size={20} />
                            </div>
                            <div>
                              <h5 className="font-syne font-semibold text-neutral-800 mb-2">
                                {feature.title}
                              </h5>
                              <p className="font-sora text-neutral-600 text-sm">
                                {feature.description}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeStudentTab === 'benefits' && (
                    <div>
                      <h4 className="font-syne font-bold text-xl text-neutral-800 mb-6">
                        Transformative Benefits for Educational Institutions
                      </h4>
                      <div className="grid gap-4">
                        {studentHubData.benefits.map((benefit, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center space-x-4 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-100"
                          >
                            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                              <Check size={16} />
                            </div>
                            <span className="font-sora text-neutral-700 text-sm">{benefit}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : selectedProduct.id === 'society-management' ? (
                <>
                  {/* Society Management Tabs */}
                  <div className="flex space-x-1 mb-8 bg-neutral-100 p-1 rounded-xl">
                    <button
                      onClick={() => setActiveSocietyTab('features')}
                      className={`flex-1 py-3 px-4 text-sm font-sora font-semibold rounded-lg transition-all duration-300 ${
                        activeSocietyTab === 'features'
                          ? 'bg-white text-indigo-600 shadow-sm'
                          : 'text-neutral-600 hover:text-neutral-800'
                      }`}
                    >
                      Key Features
                    </button>
                    <button
                      onClick={() => setActiveSocietyTab('benefits')}
                      className={`flex-1 py-3 px-4 text-sm font-sora font-semibold rounded-lg transition-all duration-300 ${
                        activeSocietyTab === 'benefits'
                          ? 'bg-white text-indigo-600 shadow-sm'
                          : 'text-neutral-600 hover:text-neutral-800'
                      }`}
                    >
                      Benefits
                    </button>
                  </div>

                  {/* Society Management Content */}
                  {activeSocietyTab === 'features' && (
                    <div>
                      <h4 className="font-syne font-bold text-xl text-neutral-800 mb-6">
                        Comprehensive Society Management Features
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        {societyManagementData.features.map((feature, index) => (
                          <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start space-x-4 p-4 bg-neutral-50 rounded-xl hover:bg-indigo-50 transition-colors duration-300"
                          >
                            <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                              <feature.icon size={20} />
                            </div>
                            <div>
                              <h5 className="font-syne font-semibold text-neutral-800 mb-2">
                                {feature.title}
                              </h5>
                              <p className="font-sora text-neutral-600 text-sm">
                                {feature.description}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeSocietyTab === 'benefits' && (
                    <div>
                      <h4 className="font-syne font-bold text-xl text-neutral-800 mb-6">
                        Benefits of Society Management Software
                      </h4>
                      <div className="grid gap-4">
                        {societyManagementData.benefits.map((benefit, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center space-x-4 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100"
                          >
                            <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                              <Check size={16} />
                            </div>
                            <span className="font-sora text-neutral-700 text-sm">{benefit}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : selectedProduct.id === 'accounting-finance' ? (
                <>
                  {/* Accounting & Finance Tabs */}
                  <div className="flex space-x-1 mb-8 bg-neutral-100 p-1 rounded-xl">
                    <button
                      onClick={() => setActiveAccountingTab('services')}
                      className={`flex-1 py-3 px-4 text-sm font-sora font-semibold rounded-lg transition-all duration-300 ${
                        activeAccountingTab === 'services'
                          ? 'bg-white text-green-600 shadow-sm'
                          : 'text-neutral-600 hover:text-neutral-800'
                      }`}
                    >
                      Services
                    </button>
                    <button
                      onClick={() => setActiveAccountingTab('benefits')}
                      className={`flex-1 py-3 px-4 text-sm font-sora font-semibold rounded-lg transition-all duration-300 ${
                        activeAccountingTab === 'benefits'
                          ? 'bg-white text-green-600 shadow-sm'
                          : 'text-neutral-600 hover:text-neutral-800'
                      }`}
                    >
                      Benefits
                    </button>
                  </div>

                  {/* Accounting & Finance Content */}
                  {activeAccountingTab === 'services' && (
                    <div>
                      <h4 className="font-syne font-bold text-xl text-neutral-800 mb-6">
                        Comprehensive Accounting & Finance Services
                      </h4>
                      <div className="space-y-6">
                        {accountingFinanceData.services.map((service, index) => (
                          <motion.div
                            key={service.category}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-neutral-50 rounded-xl p-6"
                          >
                            <h5 className="font-syne font-semibold text-lg text-neutral-800 mb-4 flex items-center">
                              <Calculator className="text-green-600 mr-3" size={20} />
                              {service.category}
                            </h5>
                            <div className="grid md:grid-cols-2 gap-3">
                              {service.items.map((item, itemIndex) => (
                                <div key={itemIndex} className="flex items-center space-x-3">
                                  <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">
                                    {itemIndex + 1}
                                  </div>
                                  <span className="font-sora text-neutral-700 text-sm">{item}</span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeAccountingTab === 'benefits' && (
                    <div>
                      <h4 className="font-syne font-bold text-xl text-neutral-800 mb-6">
                        Outsourced F&A Services Benefits
                      </h4>
                      <div className="grid gap-4">
                        {accountingFinanceData.benefits.map((benefit, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center space-x-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100"
                          >
                            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                              <Check size={16} />
                            </div>
                            <span className="font-sora text-neutral-700 text-sm">{benefit}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : null}
            </div>
          </motion.div>
        </div>
      )}

      {/* Pricing Modal */}
      {showPricingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          >
            <div className="flex justify-between items-center p-6 border-b border-neutral-200">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 bg-gradient-to-r ${
                  showPricingModal === 'student-hub' 
                    ? 'from-orange-500 to-red-500' 
                    : showPricingModal === 'society-management'
                    ? 'from-indigo-500 to-purple-500'
                    : showPricingModal === 'accounting-finance'
                    ? 'from-green-500 to-emerald-500'
                    : 'from-purple-500 to-violet-500'
                } rounded-xl flex items-center justify-center`}>
                  <CreditCard className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-syne font-bold text-2xl text-neutral-800">
                    {getPricingTitle()}
                  </h3>
                  <p className="font-sora text-green-600">{getPricingDescription()}</p>
                </div>
              </div>
              <button
                onClick={closePricingModal}
                className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
              >
                <X size={24} className="text-neutral-600" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {getCurrentPricingPlans().map((plan, index) => (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative p-6 rounded-2xl border-2 ${
                      plan.popular 
                        ? `${
                            showPricingModal === 'student-hub' 
                              ? 'border-orange-500 bg-orange-50' 
                              : showPricingModal === 'society-management'
                              ? 'border-indigo-500 bg-indigo-50'
                              : showPricingModal === 'accounting-finance'
                              ? 'border-green-500 bg-green-50'
                              : 'border-purple-500 bg-purple-50'
                          }` 
                        : 'border-neutral-200 bg-white'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className={`${
                          showPricingModal === 'student-hub' 
                            ? 'bg-orange-500' 
                            : showPricingModal === 'society-management'
                            ? 'bg-indigo-500'
                            : showPricingModal === 'accounting-finance'
                            ? 'bg-green-500'
                            : 'bg-purple-500'
                        } text-white px-3 py-1 rounded-full text-sm font-sora font-semibold`}>
                          Most Popular
                        </span>
                      </div>
                    )}
                    
                    <div className="text-center mb-6">
                      <h4 className="font-syne font-bold text-xl text-neutral-800 mb-2">
                        {plan.name}
                      </h4>
                      <div className="flex items-baseline justify-center mb-2">
                        <span className="font-syne font-bold text-3xl text-neutral-800">
                          {plan.price}
                        </span>
                        <span className="font-sora text-neutral-600 ml-1">/{plan.period}</span>
                      </div>
                      <p className="font-sora text-neutral-600 text-sm">
                        {plan.description}
                      </p>
                    </div>

                    <div className="space-y-3 mb-6">
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <Check size={16} className="text-green-500 flex-shrink-0" />
                          <span className="font-sora text-neutral-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <button className={`w-full py-3 ${
                      showPricingModal === 'student-hub' 
                        ? 'bg-orange-600 hover:bg-orange-700' 
                        : showPricingModal === 'society-management'
                        ? 'bg-indigo-600 hover:bg-indigo-700'
                        : showPricingModal === 'accounting-finance'
                        ? 'bg-green-600 hover:bg-green-700'
                        : 'bg-green-600 hover:bg-green-700'
                    } text-white font-sora font-semibold rounded-lg transition-colors duration-300 text-sm`}>
                      Get Started
                    </button>
                  </motion.div>
                ))}
              </div>

              <div className="text-center">
                <p className="font-sora text-neutral-600 text-sm">
                  All plans include a 14-day free trial. No credit card required.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Products;