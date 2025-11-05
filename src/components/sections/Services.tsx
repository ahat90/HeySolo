// components/sections/Services.tsx
"use client";
import { motion } from "framer-motion";
import {
  FiCloud,
  FiCode,
  FiDatabase,
  FiShield,
  FiSmartphone,
  FiZap,
} from "react-icons/fi";

const services = [
  {
    icon: FiCode,
    title: "Web Development",
    description:
      "Custom websites built with modern technologies like Next.js, React, and TypeScript.",
    features: ["Responsive Design", "SEO Optimized", "Fast Performance"],
  },
  {
    icon: FiSmartphone,
    title: "Mobile Apps",
    description:
      "Cross-platform mobile applications using React Native and Flutter.",
    features: ["iOS & Android", "Native Performance", "Offline Support"],
  },
  {
    icon: FiDatabase,
    title: "Backend Development",
    description:
      "Robust server-side solutions with Node.js, Python, and cloud databases.",
    features: ["REST APIs", "Database Design", "Authentication"],
  },
  {
    icon: FiCloud,
    title: "Cloud Solutions",
    description:
      "Deployment and management on AWS, Vercel, and other cloud platforms.",
    features: ["CI/CD Pipelines", "Auto Scaling", "Monitoring"],
  },
  {
    icon: FiZap,
    title: "Performance Optimization",
    description:
      "Make your website lightning fast with advanced optimization techniques.",
    features: ["Core Web Vitals", "Lazy Loading", "Caching"],
  },
  {
    icon: FiShield,
    title: "Security",
    description:
      "Implement security best practices to protect your application and users.",
    features: ["SSL Certificates", "Data Encryption", "Security Audits"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My{" "}
            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive web development services to bring your ideas to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="bg-linear-to-br from-white to-blue-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="w-14 h-14 bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <service.icon className="text-2xl text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
