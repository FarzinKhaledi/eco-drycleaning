"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";
import {
  Star,
  Users,
  Award,
  Clock,
  Sparkles,
  CheckCircle,
  Phone,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Home() {
  const statsRef = useRef(null);
  const aboutRef = useRef(null);
  const testimonialsRef = useRef(null);
  const ctaRef = useRef(null);

  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const isAboutInView = useInView(aboutRef, { once: true, margin: "-100px" });
  const isTestimonialsInView = useInView(testimonialsRef, {
    once: true,
    margin: "-100px",
  });
  const isCtaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Hammersmith",
      rating: 5,
      comment:
        "Excellent service! My wedding dress looks brand new after their cleaning. Very professional and eco-friendly approach.",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    },
    {
      name: "Michael Chen",
      location: "Fulham",
      rating: 5,
      comment:
        "Fast turnaround and great quality. My suits always look perfect. Highly recommend their dry cleaning service.",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    },
    {
      name: "Emma Davis",
      location: "Chiswick",
      rating: 5,
      comment:
        "Very impressed with their eco-friendly approach. The quality is outstanding and the service is always friendly.",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    },
  ];

  const stats = [
    {
      icon: Users,
      number: "1000+",
      label: "Happy Customers",
      color: "text-blue-500",
    },
    {
      icon: Award,
      number: "8+",
      label: "Years Experience",
      color: "text-green-500",
    },
    {
      icon: Star,
      number: "4.9",
      label: "Average Rating",
      color: "text-yellow-500",
    },
    {
      icon: Clock,
      number: "24h",
      label: "Same Day Service",
      color: "text-purple-500",
    },
  ];

  const features = [
    "Eco-friendly cleaning solvents",
    "Professional garment care",
    "Same day service available",
    "Free pickup and delivery",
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

  return (
    <main className="min-h-screen">
      <Header />
      <Hero />

      {/* Enhanced Stats Section */}
      <motion.div
        ref={statsRef}
        className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={isStatsInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Background Decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-br from-green-200/30 to-blue-200/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gradient-to-tl from-purple-200/30 to-pink-200/30 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isStatsInView ? "visible" : "hidden"}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center group"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.05 }}
              >
                <motion.div
                  className={`w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <stat.icon className={`w-10 h-10 ${stat.color}`} />
                </motion.div>
                <motion.div
                  className="text-4xl font-bold text-gray-900 mb-2"
                  initial={{ scale: 0 }}
                  animate={isStatsInView ? { scale: 1 } : { scale: 0 }}
                  transition={{
                    delay: index * 0.1 + 0.5,
                    type: "spring",
                    stiffness: 200,
                  }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <ServicesSection />

      {/* Enhanced About Section */}
      <motion.div
        ref={aboutRef}
        className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={isAboutInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Background Decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-r from-green-200/20 to-blue-200/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-l from-purple-200/20 to-pink-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
            variants={containerVariants}
            initial="hidden"
            animate={isAboutInView ? "visible" : "hidden"}
          >
            <motion.div variants={itemVariants}>
              <motion.div
                initial={{ scale: 0 }}
                animate={isAboutInView ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-full mb-6"
              >
                <Sparkles className="w-5 h-5" />
                <span className="text-sm font-medium">About Our Company</span>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
                About{" "}
                <span className="text-gradient-green bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  ECO DRY CLEANING LTD
                </span>
              </h2>

              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Established in 2015, we&#39;ve been providing professional dry
                cleaning services to the London community with a commitment to
                quality, sustainability, and customer satisfaction.
              </p>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our eco-friendly approach ensures that your garments receive the
                best care while protecting the environment. We use advanced
                cleaning technologies and environmentally conscious methods to
                deliver exceptional results.
              </p>

              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={
                      isAboutInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -20 }
                    }
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/about">
                  <button className="btn-primary text-lg px-8 py-4">
                    <Sparkles className="w-5 h-5 inline mr-2" />
                    Learn More About Us
                  </button>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div className="relative" variants={itemVariants}>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={
                  isAboutInView
                    ? { scale: 1, opacity: 1 }
                    : { scale: 0.8, opacity: 0 }
                }
                transition={{ delay: 0.4, duration: 0.8 }}
                className="relative"
              >
                <Image
                  src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Professional dry cleaning equipment and garments"
                  width={800}
                  height={600}
                  className="rounded-3xl shadow-2xl"
                />

                {/* Floating Award Badge */}
                <motion.div
                  className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
                  initial={{ y: 50, opacity: 0 }}
                  animate={
                    isAboutInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }
                  }
                  transition={{ delay: 0.8, duration: 0.6 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                      <Award className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-lg">
                        8+ Years
                      </div>
                      <div className="text-sm text-gray-600">of Excellence</div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Stats */}
                <motion.div
                  className="absolute -top-6 -right-6 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-2xl shadow-xl p-4"
                  initial={{ y: -50, opacity: 0 }}
                  animate={
                    isAboutInView
                      ? { y: 0, opacity: 1 }
                      : { y: -50, opacity: 0 }
                  }
                  transition={{ delay: 1, duration: 0.6 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                >
                  <div className="text-center">
                    <div className="text-2xl font-bold">1000+</div>
                    <div className="text-sm opacity-90">Happy Customers</div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Enhanced Testimonials Section */}
      <motion.div
        ref={testimonialsRef}
        className="py-24 bg-white relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={isTestimonialsInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Background Decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-green-100/50 to-blue-100/50 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-purple-100/50 to-pink-100/50 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={
              isTestimonialsInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 30 }
            }
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={isTestimonialsInView ? { scale: 1 } : { scale: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-full mb-6"
            >
              <Star className="w-5 h-5 fill-current" />
              <span className="text-sm font-medium">Customer Reviews</span>
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Our{" "}
              <span className="text-gradient-green bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                Customers Say
              </span>
            </h2>

            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Don&#39;t just take our word for it. Here&#39;s what our satisfied
              customers have to say about our services.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={isTestimonialsInView ? "visible" : "hidden"}
          >
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.name}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100"
              >
                <div className="flex items-center mb-6">
                  <motion.div whileHover={{ scale: 1.1 }} className="relative">
                    <Image
                      src={testimonial.avatar}
                      alt={`${testimonial.name} - ${testimonial.location} customer`}
                      width={56}
                      height={56}
                      className="w-14 h-14 rounded-full mr-4 border-4 border-white shadow-lg"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-white" />
                    </div>
                  </motion.div>
                  <div>
                    <div className="font-semibold text-gray-900 text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>

                <p className="text-gray-700 italic leading-relaxed">
                  &quot;{testimonial.comment}&quot;
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Enhanced CTA Section */}
      <motion.div
        ref={ctaRef}
        className="py-24 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={isCtaInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-32 h-32 border-2 border-white rounded-full"></div>
          <div className="absolute top-1/4 right-1/4 w-16 h-16 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 border-2 border-white rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={isCtaInView ? { scale: 1 } : { scale: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6"
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-medium">Ready to Get Started?</span>
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-bold mb-8">
              Ready to Experience{" "}
              <span className="text-yellow-300">Professional</span> Dry
              Cleaning?
            </h2>

            <p className="text-xl mb-12 max-w-4xl mx-auto leading-relaxed opacity-90">
              Book your service today and enjoy premium garment care with our
              eco-friendly cleaning methods. Free pickup and delivery available
              in your area.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={
                isCtaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/contact">
                  <button className="bg-white text-green-600 font-semibold py-4 px-8 rounded-xl hover:bg-gray-100 transition-colors duration-300 shadow-xl hover:shadow-2xl text-lg">
                    <Sparkles className="w-5 h-5 inline mr-2" />
                    Book Now
                  </button>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="tel:02087414113">
                  <button className="border-2 border-white text-white font-semibold py-4 px-8 rounded-xl hover:bg-white hover:text-green-600 transition-colors duration-300 text-lg">
                    <Phone className="w-5 h-5 inline mr-2" />
                    Call 020 8741 4113
                  </button>
                </Link>
              </motion.div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              className="mt-12 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm opacity-80"
              initial={{ opacity: 0 }}
              animate={isCtaInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-yellow-300" />
                <span>Unit 2 Empire Mews, London SW16 2BF</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-yellow-300" />
                <span>Mon-Fri: 8am-7pm | Sat: 10am-6pm</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <Footer />
    </main>
  );
}
