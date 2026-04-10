import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  MapPin,
  Clock,
  Star,
  CheckCircle,
  Truck,
  Shield,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title:
    "Dry Cleaning in Shepherds Bush - ECO DRY CLEANING LTD | Professional Service",
  description:
    "Professional dry cleaning services in Shepherds Bush, London. Eco-friendly cleaning, same-day service, free pickup & delivery. Call 020 8741 4113 for Shepherds Bush dry cleaning.",
  keywords:
    "dry cleaning Shepherds Bush, dry cleaner Shepherds Bush, laundry service Shepherds Bush, eco-friendly cleaning Shepherds Bush, London dry cleaning",
};

export default function ShepherdsBushPage() {
  const services = [
    {
      title: "Dry Cleaning",
      description:
        "Professional dry cleaning for suits, dresses, and delicate garments",
      price: "From £8.50",
    },
    {
      title: "Laundry Services",
      description: "Premium washing and pressing for everyday clothing",
      price: "From £3.50",
    },
    {
      title: "Alterations",
      description: "Expert tailoring and repair services",
      price: "From £12.00",
    },
    {
      title: "Wedding Dresses",
      description: "Specialized care for your most precious garments",
      price: "From £85.00",
    },
  ];

  const benefits = [
    "Free pickup and delivery in Shepherds Bush",
    "Same day service available",
    "Eco-friendly cleaning methods",
    "100% satisfaction guarantee",
    "Professional garment care",
    "Competitive pricing",
  ];

  const localAreas = [
    "Shepherds Bush Green",
    "White City",
    "Hammersmith",
    "Acton",
    "Notting Hill",
    "Kensington",
    "Ealing",
  ];

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Dry Cleaning in{" "}
              <span className="text-green-600">Shepherds Bush</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Professional eco-friendly dry cleaning services in Shepherds Bush,
              London. Same-day service, free pickup & delivery, and exceptional
              care for all your garments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Link href="tel:02087414113">
                <button className="btn-primary">Call 020 8741 4113</button>
              </Link>
              <Link href="/contact">
                <button className="btn-outline">Book Service</button>
              </Link>
            </div>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-green-500" />
                <span>Serving Shepherds Bush & Surrounding Areas</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-green-500" />
                <span>Same Day Service Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Professional Dry Cleaning Services in Shepherds Bush
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From everyday laundry to delicate garment care, we provide
              comprehensive cleaning solutions with eco-friendly methods and
              exceptional attention to detail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="text-2xl font-bold text-green-600 mb-4">
                  {service.price}
                </div>
                <Link href="/contact">
                  <button className="w-full btn-primary">Book Now</button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Choose Our Shepherds Bush Dry Cleaning Service?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We&#39;re your trusted local dry cleaner in Shepherds Bush,
                providing professional, eco-friendly garment care with
                convenient pickup and delivery services.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Professional dry cleaning in Shepherds Bush"
                width={800}
                height={600}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">4.9/5 Rating</div>
                    <div className="text-sm text-gray-600">
                      in Shepherds Bush
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              We Serve Shepherds Bush & Surrounding Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our convenient location and pickup service allows us to serve
              customers throughout West London with professional dry cleaning
              services.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {localAreas.map((area) => (
              <div
                key={area}
                className="bg-gray-50 rounded-lg p-4 text-center hover:bg-green-50 transition-colors duration-200"
              >
                <div className="text-sm font-medium text-gray-900">{area}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Free Pickup & Delivery
              </h3>
              <p className="text-gray-600">
                We offer free pickup and delivery service throughout Shepherds
                Bush and surrounding areas for your convenience.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Same Day Service
              </h3>
              <p className="text-gray-600">
                Need your clothes cleaned urgently? We offer same-day service
                for most items to meet your busy schedule.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Quality Guaranteed
              </h3>
              <p className="text-gray-600">
                Every garment receives our highest level of care with a 100%
                satisfaction guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="text-center text-white">
            <h2 className="text-4xl font-bold mb-6">
              Ready for Professional Dry Cleaning in Shepherds Bush?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Book your service today and enjoy premium garment care with our
              eco-friendly cleaning methods. Free pickup and delivery available
              throughout Shepherds Bush.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="tel:02087414113">
                <button className="bg-white text-green-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-300">
                  Call 020 8741 4113
                </button>
              </Link>
              <Link href="/contact">
                <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-green-600 transition-colors duration-300">
                  Book Online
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
