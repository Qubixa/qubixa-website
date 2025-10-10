// import React from 'react';
// import { motion } from 'framer-motion';
// import { 
//   Target, 
//   Eye, 
//   Heart, 
//   Users, 
//   Globe, 
//   Award,
//   Clock,
//   MapPin,
//   ArrowRight,
//   Sparkles,
//   Zap,
//   TrendingUp,
//   Shield,
//   CheckCircle,
//   Rocket,
//   Code,
//   Palette,
//   Brain,
//   TestTube
// } from 'lucide-react';

// const About = () => {
//   const values = [
//     {
//       icon: Target,
//       title: 'Innovation First',
//       description: 'We embrace cutting-edge technologies and innovative approaches to solve complex problems.',
//       color: 'from-blue-500 to-cyan-500',
//     },
//     {
//       icon: Users,
//       title: 'Client-Centric',
//       description: 'Our clients\' success is our success. We build lasting partnerships based on trust and results.',
//       color: 'from-green-500 to-emerald-500',
//     },
//     {
//       icon: Award,
//       title: 'Quality Excellence',
//       description: 'We maintain the highest standards in code quality, design, and project delivery.',
//       color: 'from-purple-500 to-violet-500',
//     },
//     {
//       icon: Globe,
//       title: 'Global Mindset',
//       description: 'Remote-first culture that brings together diverse talents from around the world.',
//       color: 'from-orange-500 to-red-500',
//     },
//   ];

//   const missionVision = [
//     {
//       icon: Rocket,
//       title: 'Our Mission',
//       description: 'To empower businesses worldwide by transforming their challenges into digital opportunities through innovative, scalable, and intelligent software solutions.',
//       features: [
//         'Transform challenges into opportunities',
//         'Innovative software solutions',
//         'Scalable and intelligent systems',
//         'Global business empowerment'
//       ],
//       gradient: 'from-blue-500 to-purple-600'
//     },
//     {
//       icon: Eye,
//       title: 'Our Vision',
//       description: 'To become a globally recognized leader in software innovation, setting new standards for quality, creativity, and client satisfaction.',
//       features: [
//         'Global recognition in software innovation',
//         'Set new quality standards',
//         'Creative excellence',
//         'Unmatched client satisfaction'
//       ],
//       gradient: 'from-green-500 to-teal-600'
//     }
//   ];

//   const journey = [
//     {
//       year: '2025',
//       title: 'Foundation',
//       description: 'Qubixa was founded in Mumbai with a vision to be "The Box of Solutions"',
//       icon: Sparkles,
//       color: 'text-blue-500'
//     },
//     {
//       year: '2025',
//       title: 'Remote First',
//       description: 'Embraced remote-first culture to access global talent pool',
//       icon: Globe,
//       color: 'text-green-500'
//     },
//     {
//       year: 'Present',
//       title: 'Growth',
//       description: 'Expanding team and delivering exceptional solutions worldwide',
//       icon: TrendingUp,
//       color: 'text-purple-500'
//     }
//   ];

//   const team = [
//     {
//       name: 'Tech Leaders',
//       role: 'Engineering Excellence',
//       description: 'Our technical team brings years of experience in full-stack development.',
//       icon: Code,
//       gradient: 'from-blue-500 to-cyan-500',
//       skills: ['React', 'Node.js', 'Python', 'AWS']
//     },
//     {
//       name: 'Design Experts',
//       role: 'User Experience',
//       description: 'Creating intuitive and beautiful interfaces that users love.',
//       icon: Palette,
//       gradient: 'from-purple-500 to-pink-500',
//       skills: ['UI/UX', 'Figma', 'Prototyping', 'Research']
//     },
//     {
//       name: 'Product Strategists',
//       role: 'Business Solutions',
//       description: 'Translating business requirements into scalable technical solutions.',
//       icon: Brain,
//       gradient: 'from-green-500 to-teal-500',
//       skills: ['Strategy', 'Planning', 'Analysis', 'Roadmapping']
//     },
//     {
//       name: 'Quality Assurance',
//       role: 'Testing & Optimization',
//       description: 'Ensuring every product meets our high standards of quality and performance.',
//       icon: TestTube,
//       gradient: 'from-orange-500 to-amber-500',
//       skills: ['Testing', 'Automation', 'Performance', 'Security']
//     },
//   ];

//   const cultureFeatures = [
//     {
//       icon: Globe,
//       title: 'Global Talent Pool',
//       description: 'Access to the best minds regardless of location'
//     },
//     {
//       icon: Clock,
//       title: 'Flexible Hours',
//       description: 'Work when you\'re most productive'
//     },
//     {
//       icon: Zap,
//       title: 'Fast-Paced Innovation',
//       description: 'Agile approach to project development'
//     },
//     {
//       icon: Shield,
//       title: 'Secure Collaboration',
//       description: 'Enterprise-grade security for all projects'
//     },
//     {
//       icon: TrendingUp,
//       title: 'Continuous Growth',
//       description: 'Regular training and skill development'
//     },
//     {
//       icon: Heart,
//       title: 'Work-Life Balance',
//       description: 'Respect for personal time and boundaries'
//     },
//   ];

//   return (
//     <div className="min-h-screen">
//       {/* Hero Section */}
//       <section className="relative h-[700px] flex items-center justify-center overflow-hidden">
//         <div 
//           className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
//           style={{
//             backgroundImage: 'url("./about background.jpg")',  
//           }}
//           // https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80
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
//               About Us
//             </h1>
//             <p className="font-sora text-lg text-white/90 max-w-2xl mx-auto">
//               Where innovation meets execution. Transforming complex business challenges 
//               into elegant digital solutions since 2025.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//      {/* Mission & Vision - Unique Layout */}
//       <section className="py-16 sm:py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
//             {/* Left Side - Image */}
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8 }}
//               className="relative order-2 lg:order-1"
//             >
//               <div className="relative overflow-hidden rounded-2xl">
//                 <img 
//                   src="/about.png" 
//                   alt="Technology Transformation" 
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
//               className="order-1 lg:order-2"
//             >
//               <div className="inline-flex items-center gap-2 mb-4">
//                 <span className="w-3 h-3 bg-green-500 rounded-full"></span>
//                 <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
//                   Our Purpose
//                 </p>
//               </div>
              
//               <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-800 mb-4 sm:mb-6">
//                 Driving <span className="text-green-600">Digital Transformation</span>
//               </h2>
              
//               <p className="font-sora text-base sm:text-lg text-neutral-600 mb-6 sm:mb-8 leading-relaxed">
//                 We believe in the power of technology to transform businesses and create lasting impact. 
//                 Our approach combines innovative thinking with practical execution to deliver results 
//                 that matter.
//               </p>

//               {/* Mission & Vision without cards */}
//               <div className="space-y-6 sm:space-y-8">
//                 {missionVision.map((item, index) => (
//                   <motion.div
//                     key={item.title}
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.6, delay: index * 0.2 }}
//                   >
//                     <div className="flex items-center mb-3">
//                       <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r ${item.gradient} rounded-xl flex items-center justify-center mr-3 sm:mr-4`}>
//                         <item.icon className="text-white" size={20} />
//                       </div>
//                       <h3 className="font-syne font-bold text-xl sm:text-2xl text-neutral-800">
//                         {item.title}
//                       </h3>
//                     </div>
                    
//                     <p className="font-sora text-neutral-700 mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base">
//                       {item.description}
//                     </p>
                    
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                       {item.features.map((feature, featureIndex) => (
//                         <div key={featureIndex} className="flex items-center space-x-2">
//                           <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 flex-shrink-0" />
//                           <span className="font-sora text-xs sm:text-sm text-neutral-600">{feature}</span>
//                         </div>
//                       ))}
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Our Journey - Timeline Design */}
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
//                 Our Story
//               </p>
//             </div>
//             <h2 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
//               Our <span className="text-green-600">Journey</span>
//             </h2>
//             <p className="font-sora text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto">
//               From humble beginnings to becoming a trusted technology partner
//             </p>
//           </motion.div>

//           <div className="relative">
//             {/* Timeline line - Hidden on mobile, visible on md and up */}
//             <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-green-400 to-cyan-400"></div>
            
//             <div className="space-y-8 sm:space-y-12">
//               {journey.map((step, index) => (
//                 <motion.div
//                   key={step.title}
//                   initial={{ opacity: 0, y: 50 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.6, delay: index * 0.2 }}
//                   className={`relative flex flex-col md:flex-row items-center ${
//                     index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
//                   }`}
//                 >
//                   {/* Content */}
//                   <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'} mb-4 md:mb-0`}>
//                     <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
//                       <div className="flex items-center mb-3">
//                         <step.icon className={`w-5 h-5 sm:w-6 sm:h-6 mr-2 ${step.color}`} />
//                         <span className="font-syne font-bold text-green-600 text-sm sm:text-base">{step.year}</span>
//                       </div>
//                       <h3 className="font-syne font-semibold text-lg sm:text-xl text-neutral-800 mb-2">
//                         {step.title}
//                       </h3>
//                       <p className="font-sora text-neutral-600 text-xs sm:text-sm">
//                         {step.description}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Timeline dot - Hidden on mobile, visible on md and up */}
//                   <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white border-4 border-green-500 rounded-full z-10"></div>

//                   {/* Spacer for the other side */}
//                   <div className="hidden md:block w-1/2"></div>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Core Values - Unique Grid */}
//       <section className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-16"
//           >
//             <div className="inline-flex items-center gap-2 mb-4">
//               <span className="w-3 h-3 bg-green-500 rounded-full"></span>
//               <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
//                 Our Principles
//               </p>
//             </div>
//             <h2 className="font-syne text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
//               Core <span className="text-green-600">Values</span>
//             </h2>
//             <p className="font-sora text-lg text-neutral-600 max-w-3xl mx-auto">
//               The foundation of everything we do
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {values.map((value, index) => (
//               <motion.div
//                 key={value.title}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 className="group"
//               >
//                 <div className="flex items-start space-x-6 p-6 rounded-2xl hover:bg-neutral-50 transition-all duration-300 hover:shadow-lg">
//                   <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg flex-shrink-0`}>
//                     <value.icon className="text-white" size={28} />
//                   </div>
//                   <div>
//                     <h3 className="font-syne font-semibold text-2xl text-neutral-800 mb-3">
//                       {value.title}
//                     </h3>
//                     <p className="font-sora text-neutral-600 leading-relaxed">
//                       {value.description}
//                     </p>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Team Section - Unique Cards */}
//       <section className="py-20 bg-gradient-to-br from-neutral-50 to-green-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-16"
//           >
//             <div className="inline-flex items-center gap-2 mb-4">
//               <span className="w-3 h-3 bg-green-500 rounded-full"></span>
//               <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
//                 Our Experts
//               </p>
//             </div>
//             <h2 className="font-syne text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
//               Meet Our <span className="text-green-600">Team</span>
//             </h2>
//             <p className="font-sora text-lg text-neutral-600 max-w-3xl mx-auto">
//               A diverse group of talented professionals working together to deliver exceptional results
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
//             {team.map((member, index) => (
//               <motion.div
//                 key={member.name}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 className="group"
//               >
//                 <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
//                   <div className="p-8">
//                     <div className="flex items-start justify-between mb-6">
//                       <div className={`w-16 h-16 bg-gradient-to-r ${member.gradient} rounded-2xl flex items-center justify-center text-white`}>
//                         <member.icon size={32} />
//                       </div>
//                       <div className="text-right">
//                         <h3 className="font-syne font-bold text-2xl text-neutral-800">
//                           {member.name}
//                         </h3>
//                         <p className="font-sora text-green-600 font-medium">
//                           {member.role}
//                         </p>
//                       </div>
//                     </div>
                    
//                     <p className="font-sora text-neutral-600 mb-6 leading-relaxed">
//                       {member.description}
//                     </p>
                    
//                     <div className="flex flex-wrap gap-2">
//                       {member.skills.map((skill, skillIndex) => (
//                         <span 
//                           key={skillIndex}
//                           className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs font-sora font-medium"
//                         >
//                           {skill}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
                  
//                   <div className={`bg-gradient-to-r ${member.gradient} h-2 w-0 group-hover:w-full transition-all duration-500`}></div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Culture Section */}
//       <section className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8 }}
//             >
//               <div className="inline-flex items-center gap-2 mb-4">
//                 <span className="w-3 h-3 bg-green-500 rounded-full"></span>
//                 <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
//                   Our Culture
//                 </p>
//               </div>
              
//               <h2 className="font-syne font-bold text-4xl text-neutral-800 mb-6">
//                 Remote-First Excellence
//               </h2>
              
//               <p className="font-sora text-lg text-neutral-700 leading-relaxed mb-8">
//                 At Qubixa, we believe that great work happens when people have the 
//                 flexibility to work from where they're most productive. Our remote-first 
//                 culture isn't just about location independence – it's about creating 
//                 an inclusive environment where everyone can contribute their best work.
//               </p>
              
//               <div className="grid grid-cols-2 gap-4">
//                 {cultureFeatures.slice(0, 4).map((feature, index) => (
//                   <div key={feature.title} className="flex items-center space-x-3 p-3 rounded-lg bg-neutral-50">
//                     <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
//                       <feature.icon className="text-green-600" size={18} />
//                     </div>
//                     <div>
//                       <h4 className="font-syne font-semibold text-neutral-800 text-sm">{feature.title}</h4>
//                       <p className="font-sora text-xs text-neutral-600">{feature.description}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, delay: 0.2 }}
//               className="relative"
//             >
//               <div className="bg-gradient-to-br from-green-500 to-cyan-500 p-8 rounded-2xl text-white shadow-xl">
//                 <div className="flex items-center mb-6">
//                   <MapPin className="mr-3" size={24} />
//                   <h3 className="font-syne font-semibold text-xl">Mumbai Headquarters</h3>
//                 </div>
                
//                 <p className="font-sora text-white/90 leading-relaxed mb-6">
//                   While we operate remotely, our roots are firmly planted in Mumbai, 
//                   India's financial and technological hub. This gives us access to a 
//                   rich ecosystem of innovation and talent.
//                 </p>
                
//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
//                     <div className="font-syne font-semibold text-2xl mb-1">24/7</div>
//                     <div className="font-sora text-sm text-white/80">Support Coverage</div>
//                   </div>
//                   <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
//                     <div className="font-syne font-semibold text-2xl mb-1">5+</div>
//                     <div className="font-sora text-sm text-white/80">Time Zones</div>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default About;



import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  Globe, 
  Award,
  Clock,
  MapPin,
  ArrowRight,
  Sparkles,
  Zap,
  TrendingUp,
  Shield,
  CheckCircle,
  Rocket,
  Code,
  Palette,
  Brain,
  TestTube
} from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Innovation First',
      description: 'We embrace cutting-edge technologies and innovative approaches to solve complex problems.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Our clients\' success is our success. We build lasting partnerships based on trust and results.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Award,
      title: 'Quality Excellence',
      description: 'We maintain the highest standards in code quality, design, and project delivery.',
      color: 'from-purple-500 to-violet-500',
    },
    {
      icon: Globe,
      title: 'Global Mindset',
      description: 'Remote-first culture that brings together diverse talents from around the world.',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const missionVision = [
    {
      icon: Rocket,
      title: 'Our Mission',
      description: 'To empower businesses worldwide by transforming their challenges into digital opportunities through innovative, scalable, and intelligent software solutions.',
      features: [
        'Transform challenges into opportunities',
        'Innovative software solutions',
        'Scalable and intelligent systems',
        'Global business empowerment'
      ],
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To become a globally recognized leader in software innovation, setting new standards for quality, creativity, and client satisfaction.',
      features: [
        'Global recognition in software innovation',
        'Set new quality standards',
        'Creative excellence',
        'Unmatched client satisfaction'
      ],
      gradient: 'from-green-500 to-teal-600'
    }
  ];

  const journey = [
    {
      year: '2025',
      title: 'Foundation',
      description: 'Qubixa was founded in Mumbai with a vision to be "The Box of Solutions"',
      icon: Sparkles,
      color: 'text-blue-500'
    },
    {
      year: '2025',
      title: 'Remote First',
      description: 'Embraced remote-first culture to access global talent pool',
      icon: Globe,
      color: 'text-green-500'
    },
    {
      year: 'Present',
      title: 'Growth',
      description: 'Expanding team and delivering exceptional solutions worldwide',
      icon: TrendingUp,
      color: 'text-purple-500'
    }
  ];

  const team = [
    {
      name: 'Tech Leaders',
      role: 'Engineering Excellence',
      description: 'Our technical team brings years of experience in full-stack development.',
      icon: Code,
      gradient: 'from-blue-500 to-cyan-500',
      skills: ['React', 'Node.js', 'Python', 'AWS']
    },
    {
      name: 'Design Experts',
      role: 'User Experience',
      description: 'Creating intuitive and beautiful interfaces that users love.',
      icon: Palette,
      gradient: 'from-purple-500 to-pink-500',
      skills: ['UI/UX', 'Figma', 'Prototyping', 'Research']
    },
    {
      name: 'Product Strategists',
      role: 'Business Solutions',
      description: 'Translating business requirements into scalable technical solutions.',
      icon: Brain,
      gradient: 'from-green-500 to-teal-500',
      skills: ['Strategy', 'Planning', 'Analysis', 'Roadmapping']
    },
    {
      name: 'Quality Assurance',
      role: 'Testing & Optimization',
      description: 'Ensuring every product meets our high standards of quality and performance.',
      icon: TestTube,
      gradient: 'from-orange-500 to-amber-500',
      skills: ['Testing', 'Automation', 'Performance', 'Security']
    },
  ];

  const cultureFeatures = [
    {
      icon: Globe,
      title: 'Global Talent Pool',
      description: 'Access to the best minds regardless of location'
    },
    {
      icon: Clock,
      title: 'Flexible Hours',
      description: 'Work when you\'re most productive'
    },
    {
      icon: Zap,
      title: 'Fast-Paced Innovation',
      description: 'Agile approach to project development'
    },
    {
      icon: Shield,
      title: 'Secure Collaboration',
      description: 'Enterprise-grade security for all projects'
    },
    {
      icon: TrendingUp,
      title: 'Continuous Growth',
      description: 'Regular training and skill development'
    },
    {
      icon: Heart,
      title: 'Work-Life Balance',
      description: 'Respect for personal time and boundaries'
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] sm:h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{
            backgroundImage: 'url("./about background.jpg")',  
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
            <h1 className="font-syne font-bold text-3xl sm:text-4xl lg:text-5xl mb-4 sm:mb-6">
              About Us
            </h1>
            <p className="font-sora text-sm sm:text-base lg:text-lg text-white/90 max-w-2xl mx-auto px-4">
              Where innovation meets execution. Transforming complex business challenges 
              into elegant digital solutions since 2025.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img 
                  src="/about.png" 
                  alt="Technology Transformation" 
                  className="w-full h-[300px] sm:h-[400px] lg:h-[550px] object-cover"
                />
              </div>
            </motion.div>

            {/* Right Side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
                <span className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"></span>
                <p className="text-xs sm:text-sm font-sora font-semibold tracking-wide text-neutral-600">
                  Our Purpose
                </p>
              </div>
              
              <h2 className="font-syne text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-neutral-800 mb-4 sm:mb-6">
                Driving <span className="text-green-600">Digital Transformation</span>
              </h2>
              
              <p className="font-sora text-sm sm:text-base lg:text-lg text-neutral-600 mb-6 sm:mb-8 leading-relaxed">
                We believe in the power of technology to transform businesses and create lasting impact. 
                Our approach combines innovative thinking with practical execution to deliver results 
                that matter.
              </p>

              {/* Mission & Vision */}
              <div className="space-y-6 sm:space-y-8">
                {missionVision.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                  >
                    <div className="flex items-center mb-3">
                      <div className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-r ${item.gradient} rounded-lg sm:rounded-xl flex items-center justify-center mr-3 sm:mr-4`}>
                        <item.icon className="text-white w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <h3 className="font-syne font-bold text-lg sm:text-xl lg:text-2xl text-neutral-800">
                        {item.title}
                      </h3>
                    </div>
                    
                    <p className="font-sora text-neutral-700 mb-3 sm:mb-4 leading-relaxed text-xs sm:text-sm lg:text-base">
                      {item.description}
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-2">
                      {item.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-1 sm:space-x-2">
                          <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 flex-shrink-0" />
                          <span className="font-sora text-xs sm:text-sm text-neutral-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Journey - Timeline Design */}
      <section className="py-12 sm:py-16 lg:py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-12 lg:mb-16"
          >
            <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
              <span className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"></span>
              <p className="text-xs sm:text-sm font-sora font-semibold tracking-wide text-neutral-600">
                Our Story
              </p>
            </div>
            <h2 className="font-syne text-xl sm:text-2xl lg:text-3xl xl:text-5xl font-bold text-neutral-800 mb-3 sm:mb-4">
              Our <span className="text-green-600">Journey</span>
            </h2>
            <p className="font-sora text-sm sm:text-base lg:text-lg text-neutral-600 max-w-3xl mx-auto px-4">
              From humble beginnings to becoming a trusted technology partner
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-green-400 to-cyan-400"></div>
            
            <div className="space-y-6 sm:space-y-8 lg:space-y-12">
              {journey.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative"
                >
                  {/* Mobile Layout */}
                  <div className="md:hidden bg-white p-4 sm:p-6 rounded-2xl shadow-lg">
                    <div className="flex items-center mb-3">
                      <step.icon className={`w-4 h-4 sm:w-5 sm:h-5 mr-2 ${step.color}`} />
                      <span className="font-syne font-bold text-green-600 text-sm sm:text-base">{step.year}</span>
                    </div>
                    <h3 className="font-syne font-semibold text-base sm:text-lg lg:text-xl text-neutral-800 mb-2">
                      {step.title}
                    </h3>
                    <p className="font-sora text-neutral-600 text-xs sm:text-sm">
                      {step.description}
                    </p>
                  </div>

                  {/* Desktop Layout */}
                  <div className={`hidden md:flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}>
                    {/* Content */}
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                      <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="flex items-center mb-3 justify-start sm:justify-normal">
                          <step.icon className={`w-5 h-5 sm:w-6 sm:h-6 mr-2 ${step.color}`} />
                          <span className="font-syne font-bold text-green-600 text-sm sm:text-base">{step.year}</span>
                        </div>
                        <h3 className="font-syne font-semibold text-lg sm:text-xl text-neutral-800 mb-2">
                          {step.title}
                        </h3>
                        <p className="font-sora text-neutral-600 text-sm">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {/* Timeline dot */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 sm:w-6 sm:h-6 bg-white border-4 border-green-500 rounded-full z-10"></div>

                    {/* Spacer for the other side */}
                    <div className="w-1/2"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-12 lg:mb-16"
          >
            <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
              <span className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"></span>
              <p className="text-xs sm:text-sm font-sora font-semibold tracking-wide text-neutral-600">
                Our Principles
              </p>
            </div>
            <h2 className="font-syne text-xl sm:text-2xl lg:text-3xl xl:text-5xl font-bold text-neutral-800 mb-3 sm:mb-4">
              Core <span className="text-green-600">Values</span>
            </h2>
            <p className="font-sora text-sm sm:text-base lg:text-lg text-neutral-600 max-w-3xl mx-auto px-4">
              The foundation of everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="flex items-start space-x-4 sm:space-x-6 p-4 sm:p-6 rounded-xl sm:rounded-2xl hover:bg-neutral-50 transition-all duration-300 hover:shadow-lg">
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r ${value.color} rounded-xl sm:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg flex-shrink-0`}>
                    <value.icon className="text-white w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-syne font-semibold text-lg sm:text-xl lg:text-2xl text-neutral-800 mb-2 sm:mb-3 line-clamp-2">
                      {value.title}
                    </h3>
                    <p className="font-sora text-neutral-600 leading-relaxed text-xs sm:text-sm lg:text-base">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section - Fixed Responsiveness */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-neutral-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-12 lg:mb-16"
          >
            <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
              <span className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"></span>
              <p className="text-xs sm:text-sm font-sora font-semibold tracking-wide text-neutral-600">
                Our Experts
              </p>
            </div>
            <h2 className="font-syne text-xl sm:text-2xl lg:text-3xl xl:text-5xl font-bold text-neutral-800 mb-3 sm:mb-4">
              Meet Our <span className="text-green-600">Team</span>
            </h2>
            <p className="font-sora text-sm sm:text-base lg:text-lg text-neutral-600 max-w-3xl mx-auto px-4">
              A diverse group of talented professionals working together to deliver exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 overflow-hidden h-full">
                  <div className="p-4 sm:p-6 lg:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 sm:mb-6 space-y-3 sm:space-y-0">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-r ${member.gradient} rounded-xl sm:rounded-2xl flex items-center justify-center text-white flex-shrink-0`}>
                        <member.icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
                      </div>
                      <div className="sm:text-right flex-1 sm:ml-4">
                        <h3 className="font-syne font-bold text-lg sm:text-xl lg:text-2xl text-neutral-800 line-clamp-1">
                          {member.name}
                        </h3>
                        <p className="font-sora text-green-600 font-medium text-sm sm:text-base">
                          {member.role}
                        </p>
                      </div>
                    </div>
                    
                    <p className="font-sora text-neutral-600 mb-4 sm:mb-6 leading-relaxed text-xs sm:text-sm lg:text-base">
                      {member.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {member.skills.map((skill, skillIndex) => (
                        <span 
                          key={skillIndex}
                          className="px-2 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs font-sora font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className={`bg-gradient-to-r ${member.gradient} h-1 sm:h-2 w-0 group-hover:w-full transition-all duration-500`}></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
                <span className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"></span>
                <p className="text-xs sm:text-sm font-sora font-semibold tracking-wide text-neutral-600">
                  Our Culture
                </p>
              </div>
              
              <h2 className="font-syne font-bold text-2xl sm:text-3xl lg:text-4xl text-neutral-800 mb-4 sm:mb-6">
                Remote-First Excellence
              </h2>
              
              <p className="font-sora text-sm sm:text-base lg:text-lg text-neutral-700 leading-relaxed mb-6 sm:mb-8">
                At Qubixa, we believe that great work happens when people have the 
                flexibility to work from where they're most productive. Our remote-first 
                culture isn't just about location independence – it's about creating 
                an inclusive environment where everyone can contribute their best work.
              </p>
              
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
                {cultureFeatures.slice(0, 4).map((feature, index) => (
                  <div key={feature.title} className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 rounded-lg bg-neutral-50">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="text-green-600 w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-syne font-semibold text-neutral-800 text-xs sm:text-sm line-clamp-1">{feature.title}</h4>
                      <p className="font-sora text-neutral-600 text-xs line-clamp-2">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-green-500 to-cyan-500 p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl text-white shadow-xl">
                <div className="flex items-center mb-4 sm:mb-6">
                  <MapPin className="mr-2 sm:mr-3 w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                  <h3 className="font-syne font-semibold text-lg sm:text-xl lg:text-2xl">Mumbai Headquarters</h3>
                </div>
                
                <p className="font-sora text-white/90 leading-relaxed mb-4 sm:mb-6 text-xs sm:text-sm lg:text-base">
                  While we operate remotely, our roots are firmly planted in Mumbai, 
                  India's financial and technological hub. This gives us access to a 
                  rich ecosystem of innovation and talent.
                </p>
                
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-white/10 p-3 sm:p-4 rounded-lg sm:rounded-xl backdrop-blur-sm">
                    <div className="font-syne font-semibold text-xl sm:text-2xl mb-1">24/7</div>
                    <div className="font-sora text-xs sm:text-sm text-white/80">Support Coverage</div>
                  </div>
                  <div className="bg-white/10 p-3 sm:p-4 rounded-lg sm:rounded-xl backdrop-blur-sm">
                    <div className="font-syne font-semibold text-xl sm:text-2xl mb-1">5+</div>
                    <div className="font-sora text-xs sm:text-sm text-white/80">Time Zones</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section> */}

       {/* Culture Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
                  Our Culture
                </p>
              </div>
              
              <h2 className="font-syne font-bold text-4xl text-neutral-800 mb-6">
                Remote-First Excellence
              </h2>
              
              <p className="font-sora text-lg text-neutral-700 leading-relaxed mb-8">
                At Qubixa, we believe that great work happens when people have the 
                flexibility to work from where they're most productive. Our remote-first 
                culture isn't just about location independence – it's about creating 
                an inclusive environment where everyone can contribute their best work.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {cultureFeatures.slice(0, 4).map((feature, index) => (
                  <div key={feature.title} className="flex items-center space-x-3 p-3 rounded-lg bg-neutral-50">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <feature.icon className="text-green-600" size={18} />
                    </div>
                    <div>
                      <h4 className="font-syne font-semibold text-neutral-800 text-sm">{feature.title}</h4>
                      <p className="font-sora text-xs text-neutral-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-green-500 to-cyan-500 p-8 rounded-2xl text-white shadow-xl">
                <div className="flex items-center mb-6">
                  <MapPin className="mr-3" size={24} />
                  <h3 className="font-syne font-semibold text-xl">Mumbai Headquarters</h3>
                </div>
                
                <p className="font-sora text-white/90 leading-relaxed mb-6">
                  While we operate remotely, our roots are firmly planted in Mumbai, 
                  India's financial and technological hub. This gives us access to a 
                  rich ecosystem of innovation and talent.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                    <div className="font-syne font-semibold text-2xl mb-1">24/7</div>
                    <div className="font-sora text-sm text-white/80">Support Coverage</div>
                  </div>
                  <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                    <div className="font-syne font-semibold text-2xl mb-1">5+</div>
                    <div className="font-sora text-sm text-white/80">Time Zones</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;