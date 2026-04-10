"use client";

import Link from "next/link";
import { Phone, MapPin, Clock, Star, Sparkles, Award } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  // Predefined particle positions to avoid hydration mismatch
  const particlePositions = [
    { left: "10%", top: "20%" },
    { left: "85%", top: "15%" },
    { left: "45%", top: "80%" },
    { left: "75%", top: "60%" },
    { left: "20%", top: "70%" },
    { left: "90%", top: "85%" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  return (
    <div className="relative py-20 min-h-screen  flex items-center justify-center overflow-hidden">
      {/* Enhanced Background with Multiple Layers */}
      <div className="absolute inset-0 z-0">
        {/* Main Background Image */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat hero-bg"></div>

        {/* Animated Gradient Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-green-900/70 via-blue-900/60 to-purple-900/50"
          animate={{
            background: [
              "linear-gradient(135deg, rgba(34, 197, 94, 0.7) 0%, rgba(59, 130, 246, 0.6) 50%, rgba(147, 51, 234, 0.5) 100%)",
              "linear-gradient(135deg, rgba(59, 130, 246, 0.7) 0%, rgba(34, 197, 94, 0.6) 50%, rgba(147, 51, 234, 0.5) 100%)",
              "linear-gradient(135deg, rgba(34, 197, 94, 0.7) 0%, rgba(59, 130, 246, 0.6) 50%, rgba(147, 51, 234, 0.5) 100%)",
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Floating Particles Effect */}
        <div className="absolute inset-0 overflow-hidden">
          {particlePositions.map((position, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              style={{
                left: position.left,
                top: position.top,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <motion.div
        className="relative z-20  max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Trust Badge */}
        <motion.div className="mb-8" variants={itemVariants}>
          <motion.div
            className="inline-flex items-center space-x-2 glass-card rounded-full px-6 py-3 mb-6 hover-glow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Star className="w-5 h-5 text-yellow-400 fill-current animate-pulse-slow" />
            <span className="text-sm font-medium">
              Trusted by 1000+ customers in London
            </span>
            <Sparkles className="w-4 h-4 text-green-400 animate-float" />
          </motion.div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
          variants={itemVariants}
        >
          <span className="block text-white">Professional</span>
          <span className="block text-gradient-green bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Eco-Friendly
          </span>
          <span className="block text-white">Dry Cleaning</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-xl md:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto leading-relaxed"
          variants={itemVariants}
        >
          Experience premium garment care with environmentally conscious
          cleaning methods. Serving Hammersmith, Fulham, and surrounding areas
          since 2015.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          variants={itemVariants}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/contact">
              <button className="btn-primary text-lg px-8 py-4 shadow-2xl hover:shadow-green-500/25">
                <Sparkles className="w-5 h-5 inline mr-2 animate-pulse-slow" />
                Book Your Service
              </button>
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/services">
              <button className="btn-glass text-lg px-8 py-4 border-white/30 hover:bg-white/20">
                View Services
              </button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12"
          variants={itemVariants}
        >
          {[
            {
              icon: Phone,
              title: "Quick Service",
              description: "Same day service available for urgent items",
              color: "text-green-400",
            },
            {
              icon: MapPin,
              title: "Local Pickup",
              description: "Free pickup and delivery in your area",
              color: "text-blue-400",
            },
            {
              icon: Clock,
              title: "Flexible Hours",
              description: "Open 6 days a week for your convenience",
              color: "text-purple-400",
            },
          ].map((feature) => (
            <motion.div
              key={feature.title}
              className="glass-card rounded-2xl p-6 border border-white/20 hover-lift group"
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
              variants={itemVariants}
            >
              <div
                className={`w-12 h-12 ${feature.color} mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="w-full h-full" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">
                {feature.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Info */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm"
          variants={itemVariants}
        >
          <motion.div
            className="flex items-center space-x-2 glass-card rounded-full px-4 py-2"
            whileHover={{ scale: 1.05 }}
          >
            <Phone className="w-4 h-4 text-green-400" />
            <span className="font-medium">020 8741 4113</span>
          </motion.div>

          <motion.div
            className="flex items-center space-x-2 glass-card rounded-full px-4 py-2"
            whileHover={{ scale: 1.05 }}
          >
            <MapPin className="w-4 h-4 text-blue-400" />
            <span className="font-medium">
              Unit 2 Empire Mews, London SW16 2BF
            </span>
          </motion.div>

          <motion.div
            className="flex items-center space-x-2 glass-card rounded-full px-4 py-2"
            whileHover={{ scale: 1.05 }}
          >
            <Clock className="w-4 h-4 text-purple-400" />
            <span className="font-medium">
              Mon-Fri: 8am-7pm | Sat: 10am-6pm
            </span>
          </motion.div>
        </motion.div>

        {/* Award Badge */}
        <motion.div
          className="absolute top-8 right-8 hidden lg:block"
          variants={floatingVariants}
          animate="animate"
        >
          <div className="glass-card rounded-2xl p-4 border border-white/20">
            <div className="flex items-center space-x-3">
              <Award className="w-8 h-8 text-yellow-400" />
              <div className="text-left">
                <div className="font-bold text-white">8+ Years</div>
                <div className="text-sm text-gray-300">of Excellence</div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center backdrop-blur-sm">
          <motion.div
            className="w-1 h-3 bg-white rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
