import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Shirt,
  Sparkles,
  Scissors,
  Heart,
  Shield,
  Zap,
  CheckCircle,
  Clock,
  Star,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title:
    "Our Services - ECO DRY CLEANING LTD | Professional Dry Cleaning in London",
  description:
    "Comprehensive dry cleaning services including eco-friendly cleaning, alterations, wedding dress care, and more. Serving London with quality garment care.",
  keywords:
    "dry cleaning services, eco-friendly cleaning, alterations, wedding dress cleaning, laundry services, London dry cleaning",
};

export default function ServicesPage() {
  const services = [
    {
      id: "dry-cleaning",
      icon: Shirt,
      title: "Dry Cleaning",
      description:
        "Professional dry cleaning for all types of garments using eco-friendly solvents.",
      longDescription:
        "Our dry cleaning service uses advanced eco-friendly solvents that are gentle on your clothes while effectively removing stains and odors. We handle everything from delicate silks to heavy winter coats with the same level of care and attention.",
      features: [
        "Suit & Jacket Cleaning",
        "Dress Cleaning & Care",
        "Coat & Jacket Treatment",
        "Delicate Fabric Handling",
        "Stain Removal",
        "Odor Elimination",
      ],
      pricing: "From £8.50",
      turnaround: "1-2 days",
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "laundry",
      icon: Sparkles,
      title: "Laundry Services",
      description:
        "Premium washing and pressing services for everyday clothing and linens.",
      longDescription:
        "Our laundry service provides professional washing, drying, and pressing for your everyday garments. We use premium detergents and fabric softeners to ensure your clothes look and feel their best.",
      features: [
        "Shirt Laundering",
        "Bedding & Towels",
        "Pressing & Ironing",
        "Starch Options",
        "Fabric Softening",
        "Color Protection",
      ],
      pricing: "From £3.50",
      turnaround: "Same day",
      image:
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "alterations",
      icon: Scissors,
      title: "Alterations & Repairs",
      description:
        "Expert tailoring and repair services to ensure your clothes fit perfectly.",
      longDescription:
        "Our skilled tailors can make any adjustment to ensure your clothes fit perfectly. From simple hemming to complex alterations, we handle all types of garments with precision and care.",
      features: [
        "Hemming & Tapering",
        "Button Replacement",
        "Zipper Repairs",
        "Size Adjustments",
        "Seam Repairs",
        "Custom Fitting",
      ],
      pricing: "From £12.00",
      turnaround: "2-3 days",
      image:
        "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "wedding-dresses",
      icon: Heart,
      title: "Wedding Dresses",
      description:
        "Specialized care for your most precious garments with gentle cleaning methods.",
      longDescription:
        "Your wedding dress deserves the very best care. Our specialized wedding dress cleaning service uses gentle, eco-friendly methods to restore your dress to its original beauty while preserving delicate fabrics and embellishments.",
      features: [
        "Wedding Dress Cleaning",
        "Preservation Services",
        "Bridal Party Attire",
        "Storage Solutions",
        "Embellishment Care",
        "Fabric Restoration",
      ],
      pricing: "From £85.00",
      turnaround: "5-7 days",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "curtains",
      icon: Shield,
      title: "Curtains & Drapes",
      description:
        "Professional cleaning for home textiles to maintain their beauty and longevity.",
      longDescription:
        "Keep your curtains and drapes looking beautiful with our professional cleaning service. We handle all types of window treatments, from delicate sheers to heavy velvet drapes, ensuring they maintain their color and texture.",
      features: [
        "Curtain Cleaning",
        "Drape Restoration",
        "Lining Repairs",
        "Re-hanging Service",
        "Color Restoration",
        "Fabric Protection",
      ],
      pricing: "From £25.00",
      turnaround: "3-5 days",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "leather",
      icon: Zap,
      title: "Leather & Suede",
      description:
        "Specialized care for leather and suede items to restore their original beauty.",
      longDescription:
        "Leather and suede require special care to maintain their beauty and longevity. Our specialized service uses gentle cleaning methods and protective treatments to restore and preserve your leather and suede items.",
      features: [
        "Leather Jacket Cleaning",
        "Suede Restoration",
        "Color Restoration",
        "Protective Coating",
        "Stain Removal",
        "Conditioning Treatment",
      ],
      pricing: "From £35.00",
      turnaround: "3-4 days",
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
  ];

  const benefits = [
    {
      icon: CheckCircle,
      title: "Eco-Friendly",
      description:
        "Environmentally conscious cleaning methods that protect both your clothes and the planet.",
    },
    {
      icon: Clock,
      title: "Fast Service",
      description:
        "Same day service available for urgent items, with flexible pickup and delivery options.",
    },
    {
      icon: Star,
      title: "Quality Guaranteed",
      description:
        "100% satisfaction guarantee - if you're not happy, we'll make it right.",
    },
    {
      icon: Shield,
      title: "Expert Care",
      description:
        "Trained professionals with years of experience in garment care and restoration.",
    },
  ];

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <div className="pt-32 pb-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Comprehensive dry cleaning and garment care services with
              eco-friendly methods. From everyday laundry to delicate wedding
              dresses, we handle it all with care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact">
                <button className="btn-primary">Book a Service</button>
              </Link>
              <Link href="tel:02087414113">
                <button className="btn-outline">Call 020 8741 4113</button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">
                        {service.title}
                      </h2>
                      <p className="text-lg text-gray-600">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {service.longDescription}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">
                        Starting Price
                      </div>
                      <div className="text-2xl font-bold text-green-600">
                        {service.pricing}
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">
                        Turnaround Time
                      </div>
                      <div className="text-2xl font-bold text-blue-600">
                        {service.turnaround}
                      </div>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      What&#39;s Included:
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {service.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-center space-x-3"
                        >
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link href="/contact">
                    <button className="btn-primary">Book This Service</button>
                  </Link>
                </div>

                <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                  <div className="relative">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={800}
                      height={384}
                      className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Why Choose Our Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine professional expertise with eco-friendly practices to
              deliver exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Experience Professional Care?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Book your service today and enjoy premium garment care with our
              eco-friendly cleaning methods. Free pickup and delivery available
              in your area.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact">
                <button className="bg-white text-green-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-300">
                  Book Now
                </button>
              </Link>
              <Link href="tel:02087414113">
                <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-green-600 transition-colors duration-300">
                  Call 020 8741 4113
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
