"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Award,
  Users,
  Leaf,
  Shield,
  Clock,
  Star,
  MapPin,
  Calendar,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AboutPageClient() {
  const stats = [
    { icon: Users, number: "2000+", label: "Happy Customers" },
    { icon: Award, number: "8+", label: "Years Experience" },
    { icon: Star, number: "4.9", label: "Average Rating" },
    { icon: Clock, number: "24h", label: "Same Day Service" },
  ];

  const services = [
    {
      icon: Leaf,
      title: "Eco-Friendly Process",
      description:
        "We use environmentally conscious cleaning methods and biodegradable solvents that are safer for you and the planet.",
    },
    {
      icon: Shield,
      title: "Quality Guarantee",
      description:
        "Every garment is treated with the utmost care. If you're not satisfied, we'll re-clean your items free of charge.",
    },
    {
      icon: Clock,
      title: "Fast Turnaround",
      description:
        "Same-day and next-day service available for most items. We understand your busy schedule and work around it.",
    },
    {
      icon: Star,
      title: "Premium Care",
      description:
        "From delicate fabrics to everyday wear, our experienced team knows how to handle every type of garment.",
    },
  ];

  const achievements = [
    {
      year: "2015",
      title: "ECO DRY CLEANING LTD Founded",
      description:
        "Started our journey with a vision to provide eco-friendly dry cleaning services to London.",
      icon: Calendar,
    },
    {
      year: "2017",
      title: "Expanded Service Area",
      description:
        "Extended our pickup and delivery service to cover Hammersmith, Fulham, and surrounding areas.",
      icon: MapPin,
    },
    {
      year: "2019",
      title: "1000+ Happy Customers",
      description:
        "Reached our first major milestone with over 1000 satisfied customers trusting our services.",
      icon: Users,
    },
    {
      year: "2021",
      title: "Premium Quality Certification",
      description:
        "Received certification for our eco-friendly processes and commitment to sustainable practices.",
      icon: Award,
    },
    {
      year: "2023",
      title: "Technology Upgrade",
      description:
        "Invested in state-of-the-art cleaning equipment to provide even better results for our customers.",
      icon: Star,
    },
  ];

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              About ECO DRY CLEANING LTD
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Established in 2015, we&#39;ve been providing professional
              eco-friendly dry cleaning services to the London community with
              unwavering commitment to quality and sustainability.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-green-500" />
                <span>Established 2015</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-green-500" />
                <span>2000+ Happy Customers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-8 h-8 text-green-500 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                ECO DRY CLEANING LTD was founded in 2015 with a simple but
                powerful mission: to provide professional dry cleaning services
                that are both environmentally conscious and deliver exceptional
                results for our customers.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                What started as a small local business has grown into a trusted
                name in London&#39;s dry cleaning industry. Our commitment to
                eco-friendly practices, combined with our dedication to customer
                satisfaction, has earned us the loyalty of thousands of
                customers across Hammersmith, Fulham, and surrounding areas.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Today, we continue to innovate and improve our services while
                maintaining the same personal touch and attention to detail that
                our customers have come to expect.
              </p>
              <Link href="/contact">
                <button className="btn-primary">Get in Touch</button>
              </Link>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="ECO DRY CLEANING LTD professional dry cleaning equipment"
                width={600}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Why Choose ECO DRY CLEANING LTD?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine traditional craftsmanship with modern, eco-friendly
              techniques to provide you with the best possible service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From our founding to today, here are the key milestones in our
              company&#39;s history.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-green-200"></div>
            <div className="space-y-12">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? "justify-start" : "justify-end"
                  }`}
                >
                  <div
                    className={`w-full md:w-5/12 ${
                      index % 2 === 0 ? "pr-8" : "pl-8"
                    }`}
                  >
                    <div className="bg-white p-6 rounded-2xl shadow-lg">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4">
                          <achievement.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-600">
                            {achievement.year}
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {achievement.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-gray-600">{achievement.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              Experience the ECO DRY CLEANING LTD Difference
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Join thousands of satisfied customers who trust us with their most
              precious garments. Contact us today for a free quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="tel:02087414113">
                <button className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
                  Call 020 8741 4113
                </button>
              </Link>
              <Link href="/contact">
                <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-green-600 transition-colors duration-300">
                  Get Free Quote
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
