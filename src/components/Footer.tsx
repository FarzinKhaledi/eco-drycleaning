"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Sparkles,
} from "lucide-react";
import { motion, easeOut } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: "Dry Cleaning", href: "/services#dry-cleaning" },
    { name: "Laundry Services", href: "/services#laundry" },
    { name: "Alterations", href: "/services#alterations" },
    { name: "Wedding Dresses", href: "/services#wedding-dresses" },
    { name: "Curtains & Drapes", href: "/services#curtains" },
    { name: "Leather & Suede", href: "/services#leather" },
  ];

  const areas = [
    { name: "Hammersmith", href: "/areas/hammersmith" },
    { name: "Fulham", href: "/areas/fulham" },
    { name: "Chiswick", href: "/areas/chiswick" },
    { name: "Shepherds Bush", href: "/areas/shepherds-bush" },
    { name: "Acton", href: "/areas/acton" },
    { name: "Ealing", href: "/areas/ealing" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: easeOut,
      },
    },
  };

  return (
    <motion.footer
      className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Company Info */}
          <motion.div className="lg:col-span-1" variants={itemVariants}>
            <motion.div
              className="flex items-center space-x-3 mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-white font-bold text-xl">E</span>
              </motion.div>
              <div>
                <h3 className="text-2xl font-bold text-white">
                  ECO DRY CLEANING
                </h3>
                <p className="text-sm text-gray-400">
                  Professional Care for Your Garments
                </p>
              </div>
            </motion.div>

            <p className="text-gray-300 mb-6 leading-relaxed">
              Professional eco-friendly dry cleaning services in London. Quality
              care for all your garments with environmentally conscious cleaning
              methods.
            </p>

            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Instagram, href: "#", label: "Instagram" },
              ].map((social) => (
                <motion.div
                  key={social.label}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Link
                    href={social.href}
                    className="text-gray-400 hover:text-green-500 transition-colors duration-300 p-2 bg-gray-800 rounded-lg hover:bg-gray-700"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-6 text-green-400 flex items-center">
              <Sparkles className="w-5 h-5 mr-2" />
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={service.name}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <Link
                      href={service.href}
                      className="text-gray-300 hover:text-green-500 transition-colors duration-300 text-sm flex items-center group"
                    >
                      <div className="w-1 h-1 bg-green-500 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></div>
                      {service.name}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Areas We Serve */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-6 text-green-400 flex items-center">
              <MapPin className="w-5 h-5 mr-2" />
              Areas We Serve
            </h4>
            <ul className="space-y-3">
              {areas.map((area, index) => (
                <li key={area.name}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <Link
                      href={area.href}
                      className="text-gray-300 hover:text-green-500 transition-colors duration-300 text-sm flex items-center group"
                    >
                      <div className="w-1 h-1 bg-green-500 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></div>
                      {area.name}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-6 text-green-400 flex items-center">
              <Phone className="w-5 h-5 mr-2" />
              Contact Info
            </h4>
            <address className="space-y-4 not-italic">
              <motion.div
                className="flex items-start space-x-3 group"
                whileHover={{ x: 5 }}
              >
                <MapPin className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Unit 2 Empire Mews
                    <br />
                    London, England
                    <br />
                    SW16 2BF
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center space-x-3 group"
                whileHover={{ x: 5 }}
              >
                <Phone className="w-5 h-5 text-green-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <Link
                  href="tel:02087414113"
                  className="text-gray-300 hover:text-green-500 transition-colors duration-300 text-sm font-medium"
                >
                  020 8741 4113
                </Link>
              </motion.div>

              <motion.div
                className="flex items-center space-x-3 group"
                whileHover={{ x: 5 }}
              >
                <Mail className="w-5 h-5 text-green-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <Link
                  href="mailto:info@ecodrycleaner.uk"
                  className="text-gray-300 hover:text-green-500 transition-colors duration-300 text-sm"
                >
                  info@ecodrycleaner.uk
                </Link>
              </motion.div>

              <motion.div
                className="flex items-center space-x-3 group"
                whileHover={{ x: 5 }}
              >
                <Clock className="w-5 h-5 text-green-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <div className="text-gray-300 text-sm">
                  <p>Mon-Fri: 8am-7pm</p>
                  <p>Sat: 10am-6pm</p>
                  <p>Sun: Closed</p>
                </div>
              </motion.div>
            </address>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="border-t border-gray-800 mt-12 pt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              <p>
                &copy; {currentYear} ECO DRY CLEANING LTD. All rights reserved.
              </p>
              <p className="mt-1">Company Number: 09803665</p>
            </div>
            <div className="flex space-x-6 text-sm">
              {[
                { name: "Privacy Policy", href: "/privacy-policy" },
                { name: "Terms of Service", href: "/terms-of-service" },
                { name: "Sitemap", href: "/sitemap" },
              ].map((link) => (
                <motion.div
                  key={link.name}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-green-500 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
