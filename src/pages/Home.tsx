// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   ArrowRight,
//   Code2,
//   Smartphone,
//   Database,
//   Lightbulb,
//   Shield,
//   Users,
//   Zap,
//   Star,
//   Quote,
//   ChevronLeft,
//   ChevronRight,
//   Calendar,
//   Trophy,
//   Heart,
// } from "lucide-react";

// const Home = () => {
//   const [activeTab, setActiveTab] = useState("qubixa-asset");
//   const [carouselIndices, setCarouselIndices] = useState({
//     "qubixa-asset": 0,
//     "qubixa-speech": 0,
//     auditease: 0,
//     "socity-management": 0,
//     "student-hub": 0,
//   });

// const stats = [
//   { label: "Founded In", value: "2025", icon: <Calendar className="w-5 h-5" /> },
//   { label: "Remote Team", value: "100%", icon: <Users className="w-5 h-5" /> },
//   { label: "Projects Completed", value: "5+", icon: <Trophy className="w-5 h-5" /> },
//   { label: "Client Satisfaction", value: "100%", icon: <Heart className="w-5 h-5" /> },
// ];

//   const pillars = [
//     {
//       icon: Lightbulb,
//       title: "Innovation",
//       description:
//         "Cutting-edge solutions using the latest technologies to stay ahead of the curve.",
//     },
//     {
//       icon: Zap,
//       title: "Empowerment",
//       description:
//         "Empowering businesses through digital transformation and scalable solutions.",
//     },
//     {
//       icon: Shield,
//       title: "Trustworthiness",
//       description:
//         "Reliable partnerships built on trust, transparency, and consistent delivery.",
//     },
//     {
//       icon: Users,
//       title: "Versatility",
//       description:
//         "Adaptable solutions tailored to meet diverse business needs and requirements.",
//     },
//   ];

//   const services = [
//     {
//       icon: Code2,
//       title: "Web Applications",
//       subtitle: "Modern & Scalable",
//       description:
//         "Next.js & React applications, Progressive Web Apps, and E-commerce solutions.",
//       technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
//     },
//     {
//       icon: Smartphone,
//       title: "Desktop Applications",
//       subtitle: "Cross-Platform",
//       description:
//         "Electron & Tauri applications with seamless system integration capabilities.",
//       technologies: ["Electron", "Tauri", "Rust", "Node.js"],
//     },
//     {
//       icon: Database,
//       title: "Backend Development",
//       subtitle: "Robust & Secure",
//       description:
//         "Node.js, Python APIs, microservices, and cloud infrastructure solutions.",
//       technologies: ["Node.js", "Python", "PostgreSQL", "AWS"],
//     },
//   ];

//   const products = [
//     {
//       name: "Qubixa Asset Pro",
//       description:
//         "Enterprise asset management solution for optimal resource tracking.",
//       color: "bg-gradient-to-r from-primary-500 to-secondary-500",
//     },
//     // {
//     //   name: "Qubixa Speech Pro",
//     //   description:
//     //     "AI-powered speech recognition and natural language processing.",
//     //   color: "bg-gradient-to-r from-accent-500 to-primary-500",
//     // },
//     {
//       name: "AuditEase",
//       description:
//         "Comprehensive compliance management platform for businesses.",
//       color: "bg-gradient-to-r from-secondary-500 to-accent-500",
//     },
//     {
//       name: "Qubixa Student Hub",
//       description:
//         "Complete Student Information System for educational institutions.",
//       color: "bg-gradient-to-r from-primary-600 to-secondary-600",
//     },
//   ];

//   const developmentProducts = [
//     {
//       id: "qubixa-asset",
//       name: "Qubixa Asset Pro",
//       number: "001",
//       description: "Comprehensive asset management solution for enterprises",
//       fullDescription:
//         "We build robust and scalable asset management software tailored to your specific business needs. Our solution provides real-time tracking and automated maintenance scheduling to optimize your operations.",
//       images: [
//         "https://lh3.googleusercontent.com/aida-public/AB6AXuBjr0ItZ8En9PxQnwdxUdZCXt-4-KPpegxcIQUMYHSPE8jRSrbmvvYQ4fYzfgvCpWKbLRsCcSkNokz0EBMdBnIY3qaZBDg7HgecheKuqpphRBMpx9wSpQo67gzez4Vnkq-B0uURP_IJqoVLkiksH2UKdt4C11VXxbQVHUffkBuh5tjcYnZk3kJW6mI5Ig24HXP7SbM38RfH2nWzkGI_SZCU5EZnY6k0H1BgXIR6kTSDCrrUpuTqZpYoKwxCOPDkk_2EUXRNjtHyxWI",
//         "https://lh3.googleusercontent.com/aida-public/AB6AXuCedtxlTBie_0t84eVV4MNQj_Ke5b84-DCx6jeV9yN2Zk1Np7GDleNG1kNFvTf_DyqXH2hTar1t1l8zQvNEpHIX_FWL-JnQ3u_q-XfAJDpJDCumoLwVM_43G0E77TAUvnd4Pw-v6DmgjD2ooSiPSCCNb4WyZlPSQaQTxII7U9erYnYchsHli0K1DEhEI6akCtzBlZB1a7QxcO5-bb0xfQGGWkR8vSA6DA9tUFrdvThcX8W0xgXeQ6sL8CZZZKuyVx2Mf_5hjjhTXTs",
//       ],
//       techStack: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
//     },
//     // {
//     //   id: "qubixa-speech",
//     //   name: "Qubixa Speech Pro",
//     //   number: "002",
//     //   description: "AI-powered speech recognition and analysis platform",
//     //   fullDescription:
//     //     "From concept to launch, we create intuitive and engaging speech recognition applications. Our AI-powered platform provides real-time transcription and sentiment analysis to help you understand your customers better.",
//     //   images: [
//     //     "https://lh3.googleusercontent.com/aida-public/AB6AXuCDuN-QgIFh_AFsoKgvSDHYg1pZIlXOwjAYaAzVtkORkWeCn2Bua-fNEsmorhvCPOCX7pISnsVPgdt9dbVgDC8DQmhqqPClA6hV-X8fTRocAcsqipM8X_jPmmZMEB1mstrIec2IS6ZTVSqBgu4pk0S-YYVbLqRjaE5XEhSgWvXrmOUov7wV3QrAwL0jlEOu6rr8tPqC0aaZIgO709Sjq1MhikZnA8N0XuorqIYaU7BQ0p-7wPShH5hXTM8cNdPFhhSsiBa6SDM2IRs",
//     //     "https://lh3.googleusercontent.com/aida-public/AB6AXuCifJ08dT6-X1rGhyhG3YBFBYF3J3qZYHRQvssEfrR6sg1r3XF7pkEUm7ActmSQTw3EmxnMsyHeY6Ou_g-Uqx4O1wFazRLlC-Pa6eE7P1hbT5-Z2jtj1oDJVdSNytwdHcOIRYEz94rw-GK-PTm3kgR9ApP41jCbX9lGruQ_t8FOYYqDrupH7_W_jQInrwJv51Ks9nMPk9TJda27N1nH3JlIoFNC9gs26Dpl89BOAO4tZcwMHjz5fihj760HZA8P_X_WRAwSz3Wha_w",
//     //   ],
//     //   techStack: ["Python", "TensorFlow", "FastAPI", "Redis", "Kubernetes"],
//     // },
//     {
//       id: "auditease",
//       name: "AuditEase",
//       tagline: "Effortless Compliance, Powerful Auditing",
//       number: "002",
//       description: "Smart auditing and compliance management platform",
//       fullDescription:
//         "AuditEase is a smart auditing and compliance management platform designed to simplify internal audits, ensure regulatory compliance, and provide real-time insights through automated workflows and centralized documentation.",
//       images: [
//         "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
//         "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
//         "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
//       ],
//       techStack: [
//         "React",
//         "Next.js",
//         "TypeScript",
//         "Node.js",
//         "MongoDB",
//         "AWS",
//         "Docker",
//         "Redis",
//         "GraphQL",
//         "Jest",
//       ],
//     },
//     {
//       id: "socity-management",
//       name: "Socity Management",
//       tagline: "Intelligent Asset Management Solution",
//       number: "003",
//       description: "Comprehensive asset management solution for enterprises",
//       fullDescription:
//         "We build robust and scalable asset management software tailored to your specific business needs. Our solution provides real-time tracking and automated maintenance scheduling to optimize your operations and maximize asset utilization.",
//       images: [
//         "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
//         "https://images.unsplash.com/photo-1565688534245-05d6b5be184a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
//         "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
//       ],
//       techStack: [
//         "React",
//         "Node.js",
//         "PostgreSQL",
//         "AWS",
//         "Docker",
//         "Redis",
//         "GraphQL",
//         "TypeScript",
//       ],
//     },
//     {
//       id: "student-hub",
//       name: "Qubixa Student Hub",
//       tagline: "Next-Gen Student Information System (SIS)",
//       number: "004",
//       description: "Centralized platform for educational institutions",
//       fullDescription:
//         "A centralized platform built to manage student lifecycle data, academic performance, attendance, and communication across educational institutions with ease. Streamline administrative tasks and enhance the learning experience.",
//       images: [
//         "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
//         "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
//         "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
//       ],
//       techStack: [
//         "Angular",
//         "Node.js",
//         "Express.js",
//         "MySQL",
//         "Redis",
//         "Docker",
//         "Firebase",
//         "RabbitMQ",
//         "AWS S3",
//         "GraphQL",
//       ],
//     },
//       {
//   id: "accounting_finance",
//   name: "Qubixa Accounting & Finance",
//   tagline: "Empowering businesses with smart financial solutions",
//   number: "005",
//   description: "Streamlined accounting and financial tools for modern businesses.",
//   fullDescription: "Qubixa Accounting & Finance provides powerful tools designed to help businesses manage their finances with ease. From real-time expense tracking to intelligent financial forecasting, Qubixa brings clarity and control to every aspect of your financial operations. Built for scalability and compliance, our solutions are trusted by startups and enterprises alike.",
//   images: [
//     "https://images.unsplash.com/photo-1605902711622-cfb43c4437d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
//     "https://images.unsplash.com/photo-1618005198919-d3d4b6d0f7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
//     "https://images.unsplash.com/photo-1581091870622-2fbdc3a46c52?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
//   ],
//   techStack: [
//     "QuickBooks API",
//     "Xero API",
//     "Node.js",
//     "React",
//     "MongoDB",
//     "AWS"
//   ]
// }
//   ];



//   const testimonials = [
//     {
//       name: "Rajesh Patel",
//       role: "CEO, TechCorp Solutions",
//       content:
//         "Qubixa transformed our business operations with their innovative asset management solution. The team delivered beyond our expectations.",
//       rating: 5,
//     },
//     {
//       name: "Priya Sharma",
//       role: "Director, EduTech Institute",
//       content:
//         "The Student Hub system revolutionized how we manage our institution. Seamless integration and exceptional support throughout.",
//       rating: 5,
//     },
//     {
//       name: "Amit Kumar",
//       role: "Founder, StartupXYZ",
//       content:
//         "Working with Qubixa was a game-changer. Their web application development expertise helped us scale rapidly and efficiently.",
//       rating: 5,
//     },
//   ];

//   // Auto-scroll effect for product carousels
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCarouselIndices((prev) => {
//         const newIndices = { ...prev };
//         Object.keys(newIndices).forEach((productId) => {
//           const product = developmentProducts.find((p) => p.id === productId);
//           if (product && product.images.length > 1) {
//             newIndices[productId] =
//               (prev[productId] + 1) % product.images.length;
//           }
//         });
//         return newIndices;
//       });
//     }, 4000); // Change image every 4 seconds

//     return () => clearInterval(interval);
//   }, []);

//   const nextImage = (productId: string) => {
//     setCarouselIndices((prev) => {
//       const product = developmentProducts.find((p) => p.id === productId);
//       if (!product) return prev;

//       return {
//         ...prev,
//         [productId]: (prev[productId] + 1) % product.images.length,
//       };
//     });
//   };

//   const prevImage = (productId: string) => {
//     setCarouselIndices((prev) => {
//       const product = developmentProducts.find((p) => p.id === productId);
//       if (!product) return prev;

//       return {
//         ...prev,
//         [productId]:
//           (prev[productId] - 1 + product.images.length) % product.images.length,
//       };
//     });
//   };

//   const activeProduct = developmentProducts.find(
//     (product) => product.id === activeTab
//   );

//   return (
//     <div className="min-h-screen">
//       {/* Hero Section */}
//  <section className="relative min-h-screen bg-white overflow-hidden">
//   {/* Green Grid Pattern Background */}
//   <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.05)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
  
//   {/* Subtle Background Elements */}
//   <div className="absolute inset-0 overflow-hidden">
//     <motion.div
//       animate={{
//         rotate: [0, 360],
//       }}
//       transition={{
//         duration: 20,
//         repeat: Infinity,
//         ease: "linear",
//       }}
//       className="absolute top-1/4 right-1/4 w-64 h-64 bg-green-50 rounded-full"
//     />
//     <motion.div
//       animate={{
//         rotate: [360, 0],
//       }}
//       transition={{
//         duration: 25,
//         repeat: Infinity,
//         ease: "linear",
//       }}
//       className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-green-50 rounded-full"
//     />
//   </div>

//   <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
//     <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-8rem)]">
//       <motion.div
//         initial={{ opacity: 0, x: -50 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.8, delay: 0.2 }}
//         className="text-gray-900"
//       >
//         {/* Status Indicator */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.5, delay: 0.4 }}
//           className="inline-flex items-center gap-3 mb-8 px-4 py-2 bg-green-50 backdrop-blur-sm rounded-full border border-green-200"
//         >
//           <span className="relative flex h-3 w-3">
//             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
//             <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
//           </span>
//           <span className="font-sora font-medium text-sm text-green-700">Currently Accepting New Projects</span>
//         </motion.div>

//         {/* Main Heading */}
//         <motion.h1
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.6 }}
//           className="font-syne font-bold text-5xl lg:text-7xl mb-6 leading-tight"
//         >
//           Digital Solutions{" "}
//           <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-400 block">
//             Reimagined
//           </span>
//         </motion.h1>

//         {/* Tagline */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.8 }}
//           className="mb-8"
//         >
//           <p className="font-syne text-2xl lg:text-3xl mb-2 text-gray-700">
//             Where Innovation Meets Impact
//           </p>
//           <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-400 rounded-full"></div>
//         </motion.div>

//         {/* Description */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 1.0 }}
//           className="space-y-4 mb-10"
//         >
//           <p className="font-sora text-lg text-gray-600 leading-relaxed">
//             At Qubixa, we transform complex challenges into elegant digital solutions 
//             that drive measurable business growth.
//           </p>
//           <p className="font-sora text-lg text-gray-600 leading-relaxed">
//             Our approach combines cutting-edge technology with strategic thinking 
//             to deliver solutions that not only work today but scale for tomorrow.
//           </p>
//         </motion.div>

//         {/* CTA Buttons */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 1.2 }}
//           className="flex flex-col sm:flex-row gap-4"
//         >
//           <Link
//             to="/services"
//             className="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-sora font-semibold rounded-full overflow-hidden hover:shadow-2xl transition-all duration-300"
//           >
//             <span className="relative z-10">Discover Our Work</span>
//             <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//           </Link>
          
//           <Link
//             to="/contact"
//             className="group relative inline-flex items-center justify-center px-8 py-4 border-2 border-green-500 text-green-600 font-sora font-semibold rounded-full hover:bg-green-50 transition-all duration-300"
//           >
//             <span>Start a Project</span>
//             <ArrowRight
//               size={20}
//               className="ml-2 group-hover:translate-x-1 transition-transform"
//             />
//           </Link>
//         </motion.div>

//         {/* Stats */}
//         {/* <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 1.4 }}
//           className="flex gap-8 mt-12 pt-8 border-t border-green-100"
//         >
//           <div className="text-center">
//             <div className="font-syne font-bold text-3xl text-gray-900">50+</div>
//             <div className="font-sora text-sm text-gray-600">Projects Delivered</div>
//           </div>
//           <div className="text-center">
//             <div className="font-syne font-bold text-3xl text-gray-900">98%</div>
//             <div className="font-sora text-sm text-gray-600">Client Satisfaction</div>
//           </div>
//           <div className="text-center">
//             <div className="font-syne font-bold text-3xl text-gray-900">5★</div>
//             <div className="font-sora text-sm text-gray-600">Average Rating</div>
//           </div>
//         </motion.div> */}
//       </motion.div>

//       {/* Image Section */}
//       <motion.div
//         initial={{ opacity: 0, x: 50, scale: 0.9 }}
//         animate={{ opacity: 1, x: 0, scale: 1 }}
//         transition={{ duration: 0.8, delay: 0.6 }}
//         className="relative"
//       >
//         {/* Image Container */}
//         <div className="relative z-10 bg-white rounded-2xl p-4 border border-green-100 shadow-2xl">
//           <img
//             src="./heroimage.png"
//             alt="Digital Solutions"
//             className="w-full h-auto rounded-xl shadow-lg"
//           />
//         </div>
        
//         {/* Background Glow */}
//         <div className="absolute -inset-4 bg-green-100 rounded-3xl blur-xl"></div>
        
//         {/* Floating Elements Around Image */}
//         <motion.div
//           animate={{
//             y: [0, -10, 0],
//           }}
//           transition={{
//             duration: 6,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute -top-4 -right-4 w-8 h-8 bg-green-200 rounded-full border border-green-300"
//         />
//         <motion.div
//           animate={{
//             y: [0, 10, 0],
//           }}
//           transition={{
//             duration: 5,
//             repeat: Infinity,
//             ease: "easeInOut",
//             delay: 1,
//           }}
//           className="absolute -bottom-4 -left-4 w-6 h-6 bg-green-300 rounded-full"
//         />
//       </motion.div>
//     </div>
//   </div>
// </section>

//       {/* About Section */}
//       <section className="py-24 bg-white relative overflow-hidden">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             {/* Left Column - Visual Content */}
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8 }}
//               className="relative"
//             >
//               {/* Main Image Container */}
//               <div className="relative rounded-3xl overflow-hidden shadow-2xl">
//                 <img
//                   src="./logoshowing.png"
//                   alt="Qubixa Team Collaboration"
//                   className="w-full h-[500px] object-cover transform hover:scale-105 transition-transform duration-700"
//                 />
//                 {/* Overlay Gradient */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
//               </div>

//               {/* Secondary Image */}
//               <motion.div
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: 0.4 }}
//                 className="absolute -bottom-6 -right-6 w-64 h-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
//               >
//                 <img
//                   src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
//                   alt="Qubixa Innovation"
//                   className="w-full h-full object-cover"
//                 />
//               </motion.div>
//             </motion.div>

//             {/* Right Column - Content */}
//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, delay: 0.2 }}
//               className="relative"
//             >
//               {/* Section Header */}
//               <div className="mb-8">
//                 <div className="inline-flex items-center gap-3 mb-4">
//                   <span className="w-3 h-3 bg-gradient-to-r from-green-500 to-primary-500 rounded-full animate-pulse"></span>
//                   <p className="text-sm font-syne font-semibold tracking-wider text-primary-600 uppercase">
//                     About Qubixa
//                   </p>
//                 </div>
//                 <h2 className="font-syne text-4xl md:text-5xl font-bold text-neutral-800 mb-4 leading-tight">
//                   Redefining Digital
//                   <br />
//                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
//                     Excellence
//                   </span>
//                 </h2>
//                 <div className="w-20 h-1 bg-gradient-to-r from-green-500 to-primary-500 rounded-full mb-6"></div>
//               </div>

//               {/* Description */}
//               <div className="space-y-6 mb-8">
//                 <p className="font-sora text-lg text-neutral-700 leading-relaxed">
//                   Qubixa stands at the intersection of innovation and execution.
//                   As a premier Mumbai-based software development agency, we
//                   transform complex business challenges into elegant digital
//                   solutions that drive growth and create value.
//                 </p>

//                 <p className="font-sora text-lg text-neutral-700 leading-relaxed">
//                   Our "Box of Solution" philosophy represents our commitment to
//                   thinking beyond conventional boundaries, delivering tailored
//                   strategies that propel businesses into the future.
//                 </p>
//               </div>

//               {/* Enhanced Stats Grid */}
//               <div className="grid grid-cols-2 gap-6 mb-8">
//                 {stats.map((stat, index) => (
//                   <motion.div
//                     key={stat.label}
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.5, delay: index * 0.1 }}
//                     className="flex items-center gap-4 p-4 rounded-2xl hover:bg-neutral-50 transition-all duration-300"
//                   >
//                     <div className="w-12 h-12 bg-gradient-to-br  flex items-center justify-center">
//                       <span className="text-primary-600 text-xl">{stat.icon}</span>
//                     </div>
//                     <div>
//                       <div className="font-syne font-bold text-2xl text-neutral-800">
//                         {stat.value}
//                       </div>
//                       <div className="font-sora text-sm text-neutral-600">
//                         {stat.label}
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Why Choose Qubixa Section - Fixed Design */}
//       <section className="pb-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-left mb-16">
//             <div className="inline-flex items-center gap-2 mb-4">
//               <span className="w-3 h-3 bg-green-500 rounded-full"></span>
//               <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
//                 Discover Our Company
//               </p>
//             </div>
//             <h2 className="font-syne text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
//               Why Choose <span className="text-green-600">Qubixa</span>
//             </h2>
//             {/* <div className="w-24 h-1 bg-green-500"></div> */}
//             <p className="font-sora text-lg text-neutral-600 mt-4 max-w-3xl">
//               The box of solution that transforms your business challenges into
//               digital success stories
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {pillars.map((pillar, index) => (
//               <motion.div
//                 key={pillar.title}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 className="text-left group"
//               >
//                 <div className="flex items-center mb-4">
//                   <div className="">
//                     <pillar.icon className="text-green-600 " size={24} />
//                   </div>
//                   <h3 className="ml-4 font-syne text-xl font-bold text-neutral-800">
//                     {pillar.title}
//                   </h3>
//                 </div>
//                 <p className="font-sora text-neutral-600 leading-relaxed">
//                   {pillar.description}
//                 </p>
//               </motion.div>
//             ))}
//           </div>

//           <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-6">
//             <Link
//               to="/about"
//               className="inline-flex items-center font-syne font-semibold text-neutral-800 hover:text-green-600 transition-colors duration-300 group"
//             >
//               Learn More
//               <span className="ml-3 w-8 h-8 flex items-center justify-center bg-green-500 text-white rounded-full group-hover:bg-green-600 transition-colors duration-300">
//                 <ArrowRight size={16} />
//               </span>
//             </Link>
//             <Link
//               to="/contact"
//               className="px-8 py-3 border-2 border-green-500 rounded-full font-syne font-semibold text-green-500 hover:bg-green-500 hover:text-white transition-all duration-300"
//             >
//               How We Work
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Our Expertise Section - Exact same design as HTML template */}
//       {/* Our Expertise Section - Exact same design as HTML template with animations */}
//       <section className="py-20 bg-white dark:bg-gray-900">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-50px" }}
//             transition={{ duration: 0.8 }}
//             className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16"
//           >
//             <div>
//               <motion.div
//                 initial={{ opacity: 0, x: -20 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: 0.2 }}
//                 className="flex items-center space-x-2 mb-6"
//               >
//                 <span className="w-2 h-2 rounded-full bg-green-600"></span>
//                 <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-syne">
//                   Our Expertise
//                 </p>
//               </motion.div>
//               <motion.h1
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.8, delay: 0.3 }}
//                 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white leading-tight font-syne mb-6"
//               >
//                 Next-Generation{" "}
//                 <span className="text-green-600">Software Services</span>
//               </motion.h1>
//             </div>
//             <motion.div
//               initial={{ opacity: 0, x: 20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, delay: 0.4 }}
//             >
//               <p className="text-base text-gray-600 dark:text-gray-400 font-sora leading-relaxed">
//                 Empowering your digital presence through modern, scalable, and
//                 intelligent software services that not only solve today's
//                 challenges but also prepare your business for tomorrow's
//                 opportunities.
//               </p>
//             </motion.div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8, delay: 0.5 }}
//             className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
//           >
//             {[
//               { title: "Web Applications", percentage: "90%", width: "90%" },
//               {
//                 title: "Desktop Applications",
//                 percentage: "85%",
//                 width: "85%",
//               },
//               { title: "Backend Development", percentage: "80%", width: "80%" },
//               { title: "AI Integration", percentage: "80%", width: "80%" },
//               {
//                 title: "Mobile App Development",
//                 percentage: "80%",
//                 width: "80%",
//               },
//               { title: "Website Development", percentage: "80%", width: "80%" },
//               {
//                 title: "Social Media Handling",
//                 percentage: "95%",
//                 width: "95%",
//               },
//             ].map((skill, index) => (
//               <motion.div
//                 key={skill.title}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
//                 className="space-y-4"
//               >
//                 <div className="flex justify-between items-center">
//                   <h3 className="font-semibold text-gray-900 dark:text-white font-sora text-sm sm:text-base">
//                     {skill.title}
//                   </h3>
//                   <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
//                     {skill.percentage}
//                   </span>
//                 </div>
//                 <div className="progress-bar-container rounded-full overflow-hidden">
//                   <motion.div
//                     initial={{ width: 0 }}
//                     whileInView={{ width: skill.width }}
//                     viewport={{ once: true }}
//                     transition={{
//                       duration: 1.2,
//                       delay: 0.8 + index * 0.1,
//                       ease: "easeOut",
//                     }}
//                     className="progress-bar"
//                   ></motion.div>
//                 </div>
//               </motion.div>
//             ))}

//             <motion.div
//               initial={{ opacity: 0, scale: 0.8 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6, delay: 1.2 }}
//               className="flex items-center space-x-2 group mt-8"
//             >
//               <Link
//                 to="/services"
//                 className="flex items-center space-x-2 group"
//               >
//                 <span className="font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors font-sora">
//                   Learn More
//                 </span>
//                 <div className="bg-green-600 text-white rounded-full p-2 group-hover:scale-110 transition-transform duration-300">
//                   <ArrowRight size={20} />
//                 </div>
//               </Link>
//             </motion.div>
//           </motion.div>
//         </div>

//         <style jsx>{`
//           .progress-bar-container {
//             position: relative;
//             width: 100%;
//             height: 4px;
//             background-color: #e5e7eb;
//           }
//           .dark .progress-bar-container {
//             background-color: #374151;
//           }
//           .progress-bar {
//             position: absolute;
//             height: 100%;
//             background-color: #16a34a;
//             width: 0%; /* Start from 0 for animation */
//           }
//         `}</style>
//       </section>
//       {/* Products in Development Section */}
//       <section className="py-20 bg-neutral-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-16"
//           >
//             <h2 className="font-syne font-bold text-4xl lg:text-5xl text-neutral-800 mb-4">
//              Solutions That Empower
//             </h2>
//             <p className="font-sora text-lg text-neutral-600 max-w-2xl mx-auto">
//               Innovative solutions currently being crafted to revolutionize how
//               businesses operate.
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
//             {/* Left Column - Product List */}
//             <div className="flex flex-col">
//               <div className="mb-12">
//                 <h2 className="font-syne text-3xl font-bold text-neutral-800 mb-4">
//                   Our Products:
//                 </h2>
//                 <p className="font-sora text-neutral-600">
//                   Cutting-edge solutions designed to transform your business
//                   operations and drive innovation.
//                 </p>
//               </div>

//               <div className="space-y-8">
//                 {developmentProducts.map((product) => (
//                   <motion.div
//                     key={product.id}
//                     whileHover={{ scale: 1.02 }}
//                     className={`flex items-start space-x-4 cursor-pointer transition-all duration-300 p-4 rounded-xl ${
//                       activeTab === product.id
//                         ? "bg-white shadow-lg"
//                         : "hover:bg-white/50"
//                     }`}
//                     onClick={() => setActiveTab(product.id)}
//                   >
//                     <span
//                       className={`font-sora text-sm font-semibold transform -rotate-90 mt-4 transition-colors duration-300 ${
//                         activeTab === product.id
//                           ? "text-green-600"
//                           : "text-neutral-400"
//                       }`}
//                     >
//                       {product.number}
//                     </span>
//                     <div>
//                       <h3
//                         className={`font-syne text-2xl font-semibold transition-colors duration-300 ${
//                           activeTab === product.id
//                             ? "text-neutral-800"
//                             : "text-neutral-400"
//                         }`}
//                       >
//                         {product.name}
//                       </h3>
//                       <p className="font-sora text-neutral-500">
//                         {product.description}
//                       </p>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>

//             {/* Right Column - Product Details */}
//             <div className="relative">
//               {developmentProducts.map((product) => (
//                 <motion.div
//                   key={product.id}
//                   initial={{ opacity: 0, x: 20 }}
//                   animate={{
//                     opacity: activeTab === product.id ? 1 : 0,
//                     x: activeTab === product.id ? 0 : 20,
//                   }}
//                   transition={{ duration: 0.3 }}
//                   className={`absolute inset-0 ${
//                     activeTab === product.id ? "block" : "hidden"
//                   }`}
//                 >
//                   <div className="bg-white p-8 rounded-2xl shadow-lg relative border border-neutral-100">
//                     {/* Image Carousel */}
//                     <div className="relative rounded-2xl overflow-hidden">
//                       <div className="relative h-64">
//                         {product.images.map((image, index) => (
//                           <motion.img
//                             key={index}
//                             initial={{ opacity: 0 }}
//                             animate={{
//                               opacity:
//                                 carouselIndices[product.id] === index ? 1 : 0,
//                             }}
//                             transition={{ duration: 0.5 }}
//                             alt={product.name}
//                             className="absolute inset-0 w-full h-full object-cover rounded-2xl"
//                             src={image}
//                           />
//                         ))}
//                       </div>

//                       {/* Carousel Controls */}
//                       <button
//                         onClick={() => prevImage(product.id)}
//                         className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/50 backdrop-blur-sm p-2 rounded-full text-neutral-800 hover:bg-white transition"
//                       >
//                         <ChevronLeft className="w-5 h-5" />
//                       </button>
//                       <button
//                         onClick={() => nextImage(product.id)}
//                         className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/50 backdrop-blur-sm p-2 rounded-full text-neutral-800 hover:bg-white transition"
//                       >
//                         <ChevronRight className="w-5 h-5" />
//                       </button>
//                     </div>

//                     {/* Product Description */}
//                     <div className="mt-8">
//                       <p className="font-sora text-neutral-600 mb-6 leading-relaxed">
//                         {product.fullDescription}
//                       </p>

//                       {/* Tech Stack */}
//                       <div className="mb-6">
//                         <h4 className="font-syne text-lg font-semibold text-neutral-900 mb-3">
//                           Technology Stack
//                         </h4>
//                         <div className="flex flex-wrap gap-2">
//                           {product.techStack.map((tech, index) => (
//                             <span
//                               key={index}
//                               className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full font-sora"
//                             >
//                               {tech}
//                             </span>
//                           ))}
//                         </div>
//                       </div>

//                       {/* Action Buttons */}
//                       <div className="flex justify-center items-center space-x-4">
//                         <Link
//                           to="/products"
//                           className="inline-flex items-center px-6 py-3 border border-neutral-400 text-neutral-700 rounded-full hover:bg-neutral-200 transition font-sora"
//                         >
//                           Learn more →
//                         </Link>
//                         <Link
//                           to="/contact"
//                           className="inline-flex items-center px-6 py-3 bg-green-500 text-white rounded-full hover:bg-green-600 transition font-sora"
//                         >
//                           Contact Us
//                         </Link>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-16"
//           >
//             <h2 className="font-syne font-bold text-4xl lg:text-5xl text-neutral-800 mb-6">
//               What Our Clients Say
//             </h2>
//             <p className="font-sora text-lg text-neutral-600 max-w-3xl mx-auto">
//               Don't just take our word for it. Here's what our satisfied clients
//               have to say about working with Qubixa.
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//             {testimonials.map((testimonial, index) => (
//               <motion.div
//                 key={testimonial.name}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-100"
//               >
//                 <div className="flex items-center mb-6">
//                   <Quote className="text-green-400" size={24} />
//                   <div className="flex items-center ml-auto">
//                     {[...Array(testimonial.rating)].map((_, i) => (
//                       <Star
//                         key={i}
//                         className="text-green-400 fill-current"
//                         size={16}
//                       />
//                     ))}
//                   </div>
//                 </div>
//                 <p className="font-sora text-neutral-700 leading-relaxed mb-6">
//                   {testimonial.content}
//                 </p>
//                 <div className="border-t pt-6">
//                   <h4 className="font-syne font-semibold text-neutral-800">
//                     {testimonial.name}
//                   </h4>
//                   <p className="font-sora text-sm text-neutral-600">
//                     {testimonial.role}
//                   </p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       {/* CTA Section - Updated Design */}
//       <section className="relative bg-tech">
//         <div className="absolute inset-0 bg-overlay"></div>
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
//           <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-white">
//             <div className="md:w-3/5 text-center md:text-left">
//               <h1 className="font-syne text-4xl md:text-5xl font-bold leading-tight">
//                 Ready to Transform{" "}
//                 <span className="text-primary-600">Your Business?</span>
//               </h1>
//               <p className="font-sora mt-4 text-lg text-gray-300">
//                 Let's discuss how Qubixa can help you achieve your digital
//                 transformation goals with our innovative solutions.
//               </p>
//             </div>
//             <div className="md:w-2/5 flex justify-center md:justify-end mt-8 md:mt-0">
//               <Link
//                 to="/contact"
//                 className="inline-block px-8 py-4 border-2 border-primary-600 text-primary font-syne font-semibold rounded-full hover:bg-primary hover:text-white transition-colors duration-300"
//               >
//                 Start Your Project
//               </Link>
//             </div>
//           </div>
//           <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20">
//             <svg
//               fill="none"
//               height="200"
//               viewBox="0 0 200 200"
//               width="200"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <g>
//                 <circle
//                   cx="100"
//                   cy="40"
//                   r="10"
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                 ></circle>
//                 <circle
//                   cx="150"
//                   cy="70"
//                   r="10"
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                 ></circle>
//                 <circle
//                   cx="150"
//                   cy="130"
//                   r="10"
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                 ></circle>
//                 <circle
//                   cx="100"
//                   cy="160"
//                   r="10"
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                 ></circle>
//                 <circle
//                   cx="50"
//                   cy="130"
//                   r="10"
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                 ></circle>
//                 <circle
//                   cx="50"
//                   cy="70"
//                   r="10"
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                 ></circle>
//                 <circle
//                   cx="100"
//                   cy="100"
//                   r="10"
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                 ></circle>
//                 <line
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                   x1="100"
//                   x2="100"
//                   y1="50"
//                   y2="90"
//                 ></line>
//                 <line
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                   x1="140.71"
//                   x2="109.29"
//                   y1="75.71"
//                   y2="94.29"
//                 ></line>
//                 <line
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                   x1="140.71"
//                   x2="109.29"
//                   y1="124.29"
//                   y2="105.71"
//                 ></line>
//                 <line
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                   x1="100"
//                   x2="100"
//                   y1="150"
//                   y2="110"
//                 ></line>
//                 <line
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                   x1="59.29"
//                   x2="90.71"
//                   y1="124.29"
//                   y2="105.71"
//                 ></line>
//                 <line
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                   x1="59.29"
//                   x2="90.71"
//                   y1="75.71"
//                   y2="94.29"
//                 ></line>
//                 <line
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                   x1="100"
//                   x2="143.3"
//                   y1="40"
//                   y2="65"
//                 ></line>
//                 <line
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                   x1="150"
//                   x2="150"
//                   y1="80"
//                   y2="120"
//                 ></line>
//                 <line
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                   x1="143.3"
//                   x2="100"
//                   y1="135"
//                   y2="160"
//                 ></line>
//                 <line
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                   x1="56.7"
//                   x2="100"
//                   y1="135"
//                   y2="160"
//                 ></line>
//                 <line
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                   x1="50"
//                   x2="50"
//                   y1="120"
//                   y2="80"
//                 ></line>
//                 <line
//                   stroke="#16a34a"
//                   strokeWidth="2"
//                   x1="56.7"
//                   x2="100"
//                   y1="65"
//                   y2="40"
//                 ></line>
//               </g>
//             </svg>
//           </div>
//         </div>

//         <style jsx>{`
//           .bg-tech {
//             background-image: url("https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
//             background-size: cover;
//             background-position: center;
//           }
//           .bg-overlay {
//             background-color: rgba(0, 0, 0, 0.7);
//           }
//         `}</style>
//       </section>
//     </div>
//   );
// };

// export default Home;


import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Code2,
  Smartphone,
  Database,
  Lightbulb,
  Shield,
  Users,
  Zap,
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Trophy,
  Heart,
} from "lucide-react";

const Home = () => {
  const [activeTab, setActiveTab] = useState("qubixa-asset");
  const [carouselIndices, setCarouselIndices] = useState({
    "qubixa-asset": 0,
    "qubixa-speech": 0,
    auditease: 0,
    "society-management": 0,
    "student-hub": 0,
    "accounting_finance": 0,
  });

  const stats = [
    { label: "Founded In", value: "2025", icon: <Calendar className="w-5 h-5" /> },
    { label: "Remote Team", value: "100%", icon: <Users className="w-5 h-5" /> },
    { label: "Projects Completed", value: "5+", icon: <Trophy className="w-5 h-5" /> },
    { label: "Client Satisfaction", value: "100%", icon: <Heart className="w-5 h-5" /> },
  ];

  const pillars = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "Cutting-edge solutions using the latest technologies to stay ahead of the curve.",
    },
    {
      icon: Zap,
      title: "Empowerment",
      description:
        "Empowering businesses through digital transformation and scalable solutions.",
    },
    {
      icon: Shield,
      title: "Trustworthiness",
      description:
        "Reliable partnerships built on trust, transparency, and consistent delivery.",
    },
    {
      icon: Users,
      title: "Versatility",
      description:
        "Adaptable solutions tailored to meet diverse business needs and requirements.",
    },
  ];

  const services = [
    {
      icon: Code2,
      title: "Web Applications",
      subtitle: "Modern & Scalable",
      description:
        "Next.js & React applications, Progressive Web Apps, and E-commerce solutions.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    {
      icon: Smartphone,
      title: "Desktop Applications",
      subtitle: "Cross-Platform",
      description:
        "Electron & Tauri applications with seamless system integration capabilities.",
      technologies: ["Electron", "Tauri", "Rust", "Node.js"],
    },
    {
      icon: Database,
      title: "Backend Development",
      subtitle: "Robust & Secure",
      description:
        "Node.js, Python APIs, microservices, and cloud infrastructure solutions.",
      technologies: ["Node.js", "Python", "PostgreSQL", "AWS"],
    },
  ];

  const products = [
    {
      name: "Qubixa Asset Pro",
      description:
        "Enterprise asset management solution for optimal resource tracking.",
      color: "bg-gradient-to-r from-primary-500 to-secondary-500",
    },
    {
      name: "AuditEase",
      description:
        "Comprehensive compliance management platform for businesses.",
      color: "bg-gradient-to-r from-secondary-500 to-accent-500",
    },
    {
      name: "Qubixa Student Hub",
      description:
        "Complete Student Information System for educational institutions.",
      color: "bg-gradient-to-r from-primary-600 to-secondary-600",
    },
  ];

  const developmentProducts = [
    {
      id: "qubixa-asset",
      name: "Qubixa Asset Pro",
      number: "001",
      description: "Comprehensive asset management solution for enterprises",
      fullDescription:
        "We build robust and scalable asset management software tailored to your specific business needs. Our solution provides real-time tracking and automated maintenance scheduling to optimize your operations.",
      images: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBjr0ItZ8En9PxQnwdxUdZCXt-4-KPpegxcIQUMYHSPE8jRSrbmvvYQ4fYzfgvCpWKbLRsCcSkNokz0EBMdBnIY3qaZBDg7HgecheKuqpphRBMpx9wSpQo67gzez4Vnkq-B0uURP_IJqoVLkiksH2UKdt4C11VXxbQVHUffkBuh5tjcYnZk3kJW6mI5Ig24HXP7SbM38RfH2nWzkGI_SZCU5EZnY6k0H1BgXIR6kTSDCrrUpuTqZpYoKwxCOPDkk_2EUXRNjtHyxWI",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCedtxlTBie_0t84eVV4MNQj_Ke5b84-DCx6jeV9yN2Zk1Np7GDleNG1kNFvTf_DyqXH2hTar1t1l8zQvNEpHIX_FWL-JnQ3u_q-XfAJDpJDCumoLwVM_43G0E77TAUvnd4Pw-v6DmgjD2ooSiPSCCNb4WyZlPSQaQTxII7U9erYnYchsHli0K1DEhEI6akCtzBlZB1a7QxcO5-bb0xfQGGWkR8vSA6DA9tUFrdvThcX8W0xgXeQ6sL8CZZZKuyVx2Mf_5hjjhTXTs",
      ],
      techStack: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
    },
    {
      id: "auditease",
      name: "AuditEase",
      tagline: "Effortless Compliance, Powerful Auditing",
      number: "002",
      description: "Smart auditing and compliance management platform",
      fullDescription:
        "AuditEase is a smart auditing and compliance management platform designed to simplify internal audits, ensure regulatory compliance, and provide real-time insights through automated workflows and centralized documentation.",
      images: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      ],
      techStack: [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "MongoDB",
        "AWS",
        "Docker",
        "Redis",
        "GraphQL",
        "Jest",
      ],
    },
    {
  id: "society-management",
  name: "Society Management",
  tagline: "Intelligent Asset & Community Management Solution",
  number: "003",
  description: "A comprehensive solution to manage society operations efficiently.",
  fullDescription: "Society Management software provides real-time tracking, automated maintenance scheduling, member management, and community engagement features to optimize daily operations and enhance resident satisfaction.",
  images: [
    "./soc2.png",
    "./soc3.png",
    "./soc4.png"
    
  ],
  techStack: [
    "React",
    "Node.js",
    "PostgreSQL",
    "AWS",
    "Docker",
    "Redis",
    "GraphQL",
    "TypeScript"
  ]
}
,
    {
      id: "student-hub",
      name: "Qubixa Student Hub",
      tagline: "Next-Gen Student Information System (SIS)",
      number: "004",
      description: "Centralized platform for educational institutions",
      fullDescription:
        "A centralized platform built to manage student lifecycle data, academic performance, attendance, and communication across educational institutions with ease. Streamline administrative tasks and enhance the learning experience.",
      images: [
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      ],
      techStack: [
        "Angular",
        "Node.js",
        "Express.js",
        "MySQL",
        "Redis",
        "Docker",
        "Firebase",
        "RabbitMQ",
        "AWS S3",
        "GraphQL",
      ],
    },
    {
      id: "accounting_finance",
      name: "Qubixa Accounting & Finance",
      tagline: "Empowering businesses with smart financial solutions",
      number: "005",
      description: "Streamlined accounting and financial tools for modern businesses.",
      fullDescription: "Qubixa Accounting & Finance provides powerful tools designed to help businesses manage their finances with ease. From real-time expense tracking to intelligent financial forecasting, Qubixa brings clarity and control to every aspect of your financial operations. Built for scalability and compliance, our solutions are trusted by startups and enterprises alike.",
      images: [
        "./Finace image.jpg",
        "./finace2.jpg",
        "./finance3.jpg",
      ],
      techStack: [
        "QuickBooks API",
        "Xero API",
        "Node.js",
        "React",
        "MongoDB",
        "AWS"
      ]
    }
  ];

  const testimonials = [
    {
      name: "Ashwini Soni (Founder)",
      role: "Relive Dance & Fitness, Mumbai",
      content:
        "Thank you for all your efforts and understanding. It’s a pleasure working with you all. Highly appreciated and surely recommended.",
      rating: 5,
    },
    {
      name: "Sanket Chavan (Co-Founder)",
      role: "SMD Yoga, Hong Kong",
      content:
        "Grateful for the support and dedication. Wonderful experience working with your team. Truly reliable and highly recommended.",
      rating: 5,
    },
    {
      name: "Pradnya Mhatre (Founder)",
      role: "Aamhi cyclepremi foundation, Thane",
      content:
        "Very professional and efficient team. Delivered quality work on time. A pleasure to work with and highly recommended.",
      rating: 5,
    },
  ];

  // Auto-scroll effect for product carousels
  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndices((prev) => {
        const newIndices = { ...prev };
        Object.keys(newIndices).forEach((productId) => {
          const product = developmentProducts.find((p) => p.id === productId);
          if (product && product.images.length > 1) {
            newIndices[productId] =
              (prev[productId] + 1) % product.images.length;
          }
        });
        return newIndices;
      });
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const nextImage = (productId: string) => {
    setCarouselIndices((prev) => {
      const product = developmentProducts.find((p) => p.id === productId);
      if (!product) return prev;

      return {
        ...prev,
        [productId]: (prev[productId] + 1) % product.images.length,
      };
    });
  };

  const prevImage = (productId: string) => {
    setCarouselIndices((prev) => {
      const product = developmentProducts.find((p) => p.id === productId);
      if (!product) return prev;

      return {
        ...prev,
        [productId]:
          (prev[productId] - 1 + product.images.length) % product.images.length,
      };
    });
  };

  const activeProduct = developmentProducts.find(
    (product) => product.id === activeTab
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-white overflow-hidden">
        {/* Green Grid Pattern Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.05)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
        
        {/* Subtle Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-1/4 right-1/4 w-64 h-64 bg-green-50 rounded-full"
          />
          <motion.div
            animate={{
              rotate: [360, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-green-50 rounded-full"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-8rem)]">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-900"
            >
              {/* Status Indicator */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="inline-flex items-center gap-3 mb-8 px-4 py-2 bg-green-50 backdrop-blur-sm rounded-full border border-green-200"
              >
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="font-sora font-medium text-sm text-green-700">Currently Accepting New Projects</span>
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="font-syne font-bold text-5xl lg:text-7xl mb-6 leading-tight"
              >
                Digital Solutions{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-400 block">
                  Reimagined
                </span>
              </motion.h1>

              {/* Tagline */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mb-8"
              >
                <p className="font-syne text-2xl lg:text-3xl mb-2 text-gray-700">
                  Where Innovation Meets Impact
                </p>
                <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-400 rounded-full"></div>
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.0 }}
                className="space-y-4 mb-10"
              >
                <p className="font-sora text-lg text-gray-600 leading-relaxed">
                  At Qubixa, we transform complex challenges into elegant digital solutions 
                  that drive measurable business growth.
                </p>
                <p className="font-sora text-lg text-gray-600 leading-relaxed">
                  Our approach combines cutting-edge technology with strategic thinking 
                  to deliver solutions that not only work today but scale for tomorrow.
                </p>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to="/services"
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-sora font-semibold rounded-full overflow-hidden hover:shadow-2xl transition-all duration-300"
                >
                  <span className="relative z-10">Discover Our Work</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
                
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center justify-center px-8 py-4 border-2 border-green-500 text-green-600 font-sora font-semibold rounded-full hover:bg-green-50 transition-all duration-300"
                >
                  <span>Start a Project</span>
                  <ArrowRight
                    size={20}
                    className="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </motion.div>
            </motion.div>

            {/* Image Section */}
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="relative"
            >
              {/* Image Container */}
              <div className="relative z-10 bg-white rounded-2xl p-4 border border-green-100 shadow-2xl">
                <img
                  src="./heroimage.png"
                  alt="Digital Solutions"
                  className="w-full h-auto rounded-xl shadow-lg"
                />
              </div>
              
              {/* Background Glow */}
              <div className="absolute -inset-4 bg-green-100 rounded-3xl blur-xl"></div>
              
              {/* Floating Elements Around Image */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-4 w-8 h-8 bg-green-200 rounded-full border border-green-300"
              />
              <motion.div
                animate={{
                  y: [0, 10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -bottom-4 -left-4 w-6 h-6 bg-green-300 rounded-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Visual Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="./logoshowing.png"
                  alt="Qubixa Team Collaboration"
                  className="w-full h-[500px] object-cover transform hover:scale-105 transition-transform duration-700"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>

              {/* Secondary Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-6 -right-6 w-64 h-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
              >
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Qubixa Innovation"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>

            {/* Right Column - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Section Header */}
              <div className="mb-8">
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="w-3 h-3 bg-gradient-to-r from-green-500 to-primary-500 rounded-full animate-pulse"></span>
                  <p className="text-sm font-syne font-semibold tracking-wider text-primary-600 uppercase">
                    About Qubixa
                  </p>
                </div>
                <h2 className="font-syne text-4xl md:text-5xl font-bold text-neutral-800 mb-4 leading-tight">
                  Redefining Digital
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                    Excellence
                  </span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-green-500 to-primary-500 rounded-full mb-6"></div>
              </div>

              {/* Description */}
              <div className="space-y-6 mb-8">
                <p className="font-sora text-lg text-neutral-700 leading-relaxed">
                  Qubixa stands at the intersection of innovation and execution.
                  As a premier Mumbai-based software development agency, we
                  transform complex business challenges into elegant digital
                  solutions that drive growth and create value.
                </p>

                <p className="font-sora text-lg text-neutral-700 leading-relaxed">
                  Our "Box of Solution" philosophy represents our commitment to
                  thinking beyond conventional boundaries, delivering tailored
                  strategies that propel businesses into the future.
                </p>
              </div>

              {/* Enhanced Stats Grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-neutral-50 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br  flex items-center justify-center">
                      <span className="text-primary-600 text-xl">{stat.icon}</span>
                    </div>
                    <div>
                      <div className="font-syne font-bold text-2xl text-neutral-800">
                        {stat.value}
                      </div>
                      <div className="font-sora text-sm text-neutral-600">
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Qubixa Section */}
      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <p className="text-sm font-sora font-semibold tracking-wide text-neutral-600">
                Discover Our Company
              </p>
            </div>
            <h2 className="font-syne text-3xl md:text-5xl font-bold text-neutral-800 mb-4">
              Why Choose <span className="text-green-600">Qubixa</span>
            </h2>
            <p className="font-sora text-lg text-neutral-600 mt-4 max-w-3xl">
              The box of solution that transforms your business challenges into
              digital success stories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-left group"
              >
                <div className="flex items-center mb-4">
                  <div className="">
                    <pillar.icon className="text-green-600 " size={24} />
                  </div>
                  <h3 className="ml-4 font-syne text-xl font-bold text-neutral-800">
                    {pillar.title}
                  </h3>
                </div>
                <p className="font-sora text-neutral-600 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-6">
            <Link
              to="/about"
              className="inline-flex items-center font-syne font-semibold text-neutral-800 hover:text-green-600 transition-colors duration-300 group"
            >
              Learn More
              <span className="ml-3 w-8 h-8 flex items-center justify-center bg-green-500 text-white rounded-full group-hover:bg-green-600 transition-colors duration-300">
                <ArrowRight size={16} />
              </span>
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 border-2 border-green-500 rounded-full font-syne font-semibold text-green-500 hover:bg-green-500 hover:text-white transition-all duration-300"
            >
              How We Work
            </Link>
          </div>
        </div>
      </section>

      {/* Our Expertise Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center space-x-2 mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-green-600"></span>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-syne">
                  Our Expertise
                </p>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white leading-tight font-syne mb-6"
              >
                Next-Generation{" "}
                <span className="text-green-600">Software Services</span>
              </motion.h1>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="text-base text-gray-600 dark:text-gray-400 font-sora leading-relaxed">
                Empowering your digital presence through modern, scalable, and
                intelligent software services that not only solve today's
                challenges but also prepare your business for tomorrow's
                opportunities.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
          >
            {[
              { title: "Web Applications", percentage: "90%", width: "90%" },
              {
                title: "Desktop Applications",
                percentage: "85%",
                width: "85%",
              },
              { title: "Backend Development", percentage: "80%", width: "80%" },
              { title: "AI Integration", percentage: "80%", width: "80%" },
              {
                title: "Mobile App Development",
                percentage: "80%",
                width: "80%",
              },
              { title: "Website Development", percentage: "80%", width: "80%" },
              {
                title: "Social Media Handling",
                percentage: "95%",
                width: "95%",
              },
            ].map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="space-y-4"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-gray-900 dark:text-white font-sora text-sm sm:text-base">
                    {skill.title}
                  </h3>
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {skill.percentage}
                  </span>
                </div>
                <div className="progress-bar-container rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: skill.width }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.2,
                      delay: 0.8 + index * 0.1,
                      ease: "easeOut",
                    }}
                    className="progress-bar"
                  ></motion.div>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="flex items-center space-x-2 group mt-8"
            >
              <Link
                to="/services"
                className="flex items-center space-x-2 group"
              >
                <span className="font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors font-sora">
                  Learn More
                </span>
                <div className="bg-green-600 text-white rounded-full p-2 group-hover:scale-110 transition-transform duration-300">
                  <ArrowRight size={20} />
                </div>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <style jsx>{`
          .progress-bar-container {
            position: relative;
            width: 100%;
            height: 4px;
            background-color: #e5e7eb;
          }
          .dark .progress-bar-container {
            background-color: #374151;
          }
          .progress-bar {
            position: absolute;
            height: 100%;
            background-color: #16a34a;
            width: 0%;
          }
        `}</style>
      </section>

      {/* Products in Development Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-syne font-bold text-4xl lg:text-5xl text-neutral-800 mb-4">
              Solutions That Empower
            </h2>
            <p className="font-sora text-lg text-neutral-600 max-w-2xl mx-auto">
              Innovative solutions currently being crafted to revolutionize how
              businesses operate.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            {/* Left Column - Product List */}
            <div className="flex flex-col">
              <div className="mb-8 lg:mb-12">
                <h2 className="font-syne text-3xl font-bold text-neutral-800 mb-4">
                  Our Products:
                </h2>
                <p className="font-sora text-neutral-600">
                  Cutting-edge solutions designed to transform your business
                  operations and drive innovation.
                </p>
              </div>

              <div className="space-y-6">
                {developmentProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    whileHover={{ scale: 1.02 }}
                    className={`flex items-start space-x-4 cursor-pointer transition-all duration-300 p-4 rounded-xl ${
                      activeTab === product.id
                        ? "bg-white shadow-lg"
                        : "hover:bg-white/50"
                    }`}
                    onClick={() => setActiveTab(product.id)}
                  >
                    <span
                      className={`font-sora text-sm font-semibold transform -rotate-90 mt-4 transition-colors duration-300 ${
                        activeTab === product.id
                          ? "text-green-600"
                          : "text-neutral-400"
                      }`}
                    >
                      {product.number}
                    </span>
                    <div className="flex-1">
                      <h3
                        className={`font-syne text-xl lg:text-2xl font-semibold transition-colors duration-300 ${
                          activeTab === product.id
                            ? "text-neutral-800"
                            : "text-neutral-400"
                        }`}
                      >
                        {product.name}
                      </h3>
                      <p className="font-sora text-neutral-500 text-sm lg:text-base">
                        {product.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Column - Product Details */}
            <div className="relative min-h-[600px] lg:min-h-[700px]">
              {developmentProducts.map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{
                    opacity: activeTab === product.id ? 1 : 0,
                    x: activeTab === product.id ? 0 : 20,
                  }}
                  transition={{ duration: 0.3 }}
                  className={`absolute inset-0 ${
                    activeTab === product.id ? "block" : "hidden"
                  }`}
                >
                  <div className="bg-white p-6 lg:p-8 rounded-2xl shadow-lg relative border border-neutral-100 h-full">
                    {/* Image Carousel */}
                    <div className="relative rounded-2xl overflow-hidden">
                      <div className="relative h-48 lg:h-64">
                        {product.images.map((image, index) => (
                          <motion.img
                            key={index}
                            initial={{ opacity: 0 }}
                            animate={{
                              opacity:
                                carouselIndices[product.id] === index ? 1 : 0,
                            }}
                            transition={{ duration: 0.5 }}
                            alt={product.name}
                            className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                            src={image}
                          />
                        ))}
                      </div>

                      {/* Carousel Controls */}
                      {product.images.length > 1 && (
                        <>
                          <button
                            onClick={() => prevImage(product.id)}
                            className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/50 backdrop-blur-sm p-2 rounded-full text-neutral-800 hover:bg-white transition"
                          >
                            <ChevronLeft className="w-4 h-4 lg:w-5 lg:h-5" />
                          </button>
                          <button
                            onClick={() => nextImage(product.id)}
                            className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/50 backdrop-blur-sm p-2 rounded-full text-neutral-800 hover:bg-white transition"
                          >
                            <ChevronRight className="w-4 h-4 lg:w-5 lg:h-5" />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Product Description */}
                    <div className="mt-6 lg:mt-8">
                      <p className="font-sora text-neutral-600 mb-4 lg:mb-6 leading-relaxed text-sm lg:text-base">
                        {product.fullDescription}
                      </p>

                      {/* Tech Stack */}
                      <div className="mb-6">
                        <h4 className="font-syne text-lg font-semibold text-neutral-900 mb-3">
                          Technology Stack
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {product.techStack.map((tech, index) => (
                            <span
                              key={index}
                              className="bg-green-100 text-green-800 text-xs lg:text-sm px-2 lg:px-3 py-1 rounded-full font-sora"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <Link
                          to="/products"
                          className="inline-flex items-center px-4 lg:px-6 py-2 lg:py-3 border border-neutral-400 text-neutral-700 rounded-full hover:bg-neutral-200 transition font-sora text-sm lg:text-base"
                        >
                          Learn more →
                        </Link>
                        <Link
                          to="/contact"
                          className="inline-flex items-center px-4 lg:px-6 py-2 lg:py-3 bg-green-500 text-white rounded-full hover:bg-green-600 transition font-sora text-sm lg:text-base"
                        >
                          Contact Us
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-syne font-bold text-4xl lg:text-5xl text-neutral-800 mb-6">
              What Our Clients Say
            </h2>
            <p className="font-sora text-lg text-neutral-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients
              have to say about working with Qubixa.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-100"
              >
                <div className="flex items-center mb-4 lg:mb-6">
                  <Quote className="text-green-400" size={20} />
                  <div className="flex items-center ml-auto">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="text-green-400 fill-current"
                        size={14}
                      />
                    ))}
                  </div>
                </div>
                <p className="font-sora text-neutral-700 leading-relaxed mb-4 lg:mb-6 text-sm lg:text-base">
                  {testimonial.content}
                </p>
                <div className="border-t pt-4 lg:pt-6">
                  <h4 className="font-syne font-semibold text-neutral-800 text-base lg:text-lg">
                    {testimonial.name}
                  </h4>
                  <p className="font-sora text-xs lg:text-sm text-neutral-600">
                    {testimonial.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

 {/* Client Logos Section */}
<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-center mb-16"
    >
      <h3 className="font-syne font-bold text-3xl lg:text-4xl text-neutral-800 mb-4">
        Trusted by Industry Leaders
      </h3>
      <p className="font-sora text-lg text-neutral-600 max-w-2xl mx-auto">
        We're proud to partner with forward-thinking companies across various industries
      </p>
    </motion.div>

    {/* Logo Marquee Container */}
    <div className="relative overflow-hidden py-12">
      {/* Gradient Overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
      
      {/* Marquee Content - Single continuous set */}
      <div className="flex animate-marquee-continuous whitespace-nowrap">
        {/* Multiple duplicated sets for seamless continuous scroll */}
        {[...Array(4)].map((_, setIndex) => (
          <div key={setIndex} className="flex items-center space-x-24 flex-shrink-0 px-12">
            <div className="flex items-center justify-center h-32 transition-all duration-300 opacity-90 hover:opacity-100 hover:scale-110">
              <img src="./ssy logo-03.png" alt="Sattva Samadhi Yoga" className="h-28 object-contain" />
            </div>
            <div className="flex items-center justify-center h-32 transition-all duration-300 opacity-90 hover:opacity-100 hover:scale-110">
              <img src="./aamhicycle premi logo.png" alt="Aamhicycle Premi" className="h-28 object-contain" />
            </div>
            <div className="flex items-center justify-center h-32 transition-all duration-300 opacity-90 hover:opacity-100 hover:scale-110">
              <img src="./Relive Logo.png" alt="Relive" className="h-24 object-contain" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>

  <style jsx>{`
    @keyframes marquee-continuous {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-50%);
      }
    }
    .animate-marquee-continuous {
      animation: marquee-continuous 20s linear infinite;
    }
    .animate-marquee-continuous:hover {
      animation-play-state: paused;
    }
  `}</style>
</section>

      {/* CTA Section */}
      <section className="relative bg-tech">
        <div className="absolute inset-0 bg-overlay"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-white">
            <div className="md:w-3/5 text-center md:text-left">
              <h1 className="font-syne text-3xl md:text-5xl font-bold leading-tight">
                Ready to Transform{" "}
                <span className="text-primary-600">Your Business?</span>
              </h1>
              <p className="font-sora mt-4 text-base md:text-lg text-gray-300">
                Let's discuss how Qubixa can help you achieve your digital
                transformation goals with our innovative solutions.
              </p>
            </div>
            <div className="md:w-2/5 flex justify-center md:justify-end">
              <Link
                to="/contact"
                className="inline-block px-6 md:px-8 py-3 md:py-4 border-2 border-primary-600 text-primary font-syne font-semibold rounded-full hover:bg-primary hover:text-white transition-colors duration-300 text-sm md:text-base"
              >
                Start Your Project
              </Link>
            </div>
          </div>
          {/* <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20">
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
          </div> */}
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

export default Home;
