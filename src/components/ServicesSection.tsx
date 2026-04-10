"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  Sparkles,
  Shirt,
  Scissors,
  Heart,
  Shield,
  Zap,
  WashingMachine,
} from "lucide-react";
import { motion, useInView, easeOut } from "framer-motion";

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Shirt,
      title: "Dry Cleaning",
      description:
        "Professional dry cleaning for all types of garments using eco-friendly solvents.",
      features: [
        "Suit & Jacket Cleaning",
        "Dress Cleaning",
        "Coat & Jacket Care",
        "Delicate Fabric Treatment",
      ],
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-green-500 to-emerald-600",
      iconColor: "text-green-500",
    },
    {
      icon: WashingMachine,
      title: "Laundry & Ironing",
      description:
        "Premium washing and pressing services for everyday clothing and linens.",
      features: [
        "Shirt Laundering",
        "Bedding & Towels",
        "Pressing & Ironing",
        "Starch Options",
      ],
      image:
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-blue-500 to-cyan-600",
      iconColor: "text-blue-500",
    },
    {
      icon: Scissors,
      title: "Alterations & Repairs",
      description:
        "Expert tailoring and repair services to ensure your clothes fit perfectly.",
      features: [
        "Hemming & Tapering",
        "Button Replacement",
        "Zipper Repairs",
        "Size Adjustments",
      ],
      image:
        "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-purple-500 to-violet-600",
      iconColor: "text-purple-500",
    },
    {
      icon: Heart,
      title: "Wedding Dresses",
      description:
        "Specialized care for your most precious garments with gentle cleaning methods.",
      features: [
        "Wedding Dress Cleaning",
        "Preservation Services",
        "Bridal Party Attire",
        "Storage Solutions",
      ],
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-pink-500 to-rose-600",
      iconColor: "text-pink-500",
    },
    {
      icon: Shield,
      title: "Curtains & Drapes",
      description:
        "Professional cleaning for home textiles to maintain their beauty and longevity.",
      features: [
        "Curtain Cleaning",
        "Drape Restoration",
        "Lining Repairs",
        "Re-hanging Service",
      ],
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-amber-500 to-orange-600",
      iconColor: "text-amber-500",
    },
    {
      icon: Zap,
      title: "Leather & Suede",
      description:
        "Specialized care for leather and suede items to restore their original beauty.",
      features: [
        "Leather Jacket Cleaning",
        "Suede Restoration",
        "Color Restoration",
        "Protective Coating",
      ],
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-indigo-500 to-blue-600",
      iconColor: "text-indigo-500",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: easeOut,
      },
    },
  };

  return (
    <div
      ref={ref}
      className="py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-green-200/30 to-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-purple-200/30 to-pink-200/30 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-full mb-6"
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-medium">Professional Services</span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Our{" "}
            <span className="text-gradient-green bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
              Premium Services
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            From everyday laundry to delicate garment care, we provide
            comprehensive cleaning solutions with eco-friendly methods and
            exceptional attention to detail.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
              className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
            >
              {/* Service Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={800}
                  height={320}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                {/* Icon Badge */}
                <motion.div
                  className="absolute top-4 left-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center shadow-lg`}
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                </motion.div>

                {/* Floating Elements */}
                <motion.div
                  className="absolute top-4 right-4"
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                </motion.div>
              </div>

              {/* Service Content */}
              <div className="p-8">
                <motion.h3
                  className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gradient-green transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  {service.title}
                </motion.h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm text-gray-600"
                    >
                      <motion.div
                        className="flex items-center w-full"
                        initial={{ opacity: 0, x: -20 }}
                        animate={
                          isInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -20 }
                        }
                        transition={{ delay: 0.1 * featureIndex }}
                      >
                        <span
                          className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full mr-3 flex-shrink-0`}
                        />
                        <span>{feature}</span>
                      </motion.div>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 px-6 bg-gradient-to-r ${
                    service.color
                  } text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-${
                    service.color.split("-")[1]
                  }-500/25 group-hover:shadow-xl`}
                >
                  <span className="flex items-center justify-center">
                    Learn More
                    <Sparkles className="w-4 h-4 ml-2 group-hover:animate-pulse" />
                  </span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-green-500 via-blue-500 to-purple-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-32 h-32 border-2 border-white rounded-full"></div>
              <div className="absolute bottom-0 right-0 w-24 h-24 border-2 border-white rounded-full"></div>
            </div>

            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-8 text-center">
                Why Choose Our Services?
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    icon: Sparkles,
                    title: "Eco-Friendly",
                    description: "Environmentally conscious cleaning methods",
                  },
                  {
                    icon: Shield,
                    title: "Quality Guaranteed",
                    description: "100% satisfaction or we'll make it right",
                  },
                  {
                    icon: Zap,
                    title: "Fast Service",
                    description: "Same day service available for urgent items",
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    className="text-center group"
                    whileHover={{ y: -5 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                    }
                    transition={{ delay: 0.2 * index }}
                  >
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-colors duration-300">
                      <feature.icon className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-semibold mb-3">
                      {feature.title}
                    </h4>
                    <p className="text-white/90 leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServicesSection;
