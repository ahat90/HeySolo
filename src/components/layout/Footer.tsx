// components/layout/Footer.tsx
"use client";
import { motion } from "framer-motion";
import {
  FiArrowUp,
  FiGithub,
  FiHeart,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    "Web Development",
    "Mobile Apps",
    "E-Commerce",
    "SEO Optimization",
    "UI/UX Design",
    "Consultation",
  ];

  const socialLinks = [
    {
      icon: FiGithub,
      href: "https://github.com/ahat90",
      label: "GitHub",
    },

    {
      icon: FiLinkedin,
      href: "https://www.linkedin.com/in/ahatsham-ansari-285174249/",
      label: "LinkedIn",
    },
    {
      icon: FiMail,
      href: "ahsangive@gmail.com",
      label: "Email",
    },
  ];

  return (
    <footer className="bg-gray-900 text-white relative">
      {/* Back to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-linear-to-r from-blue-600 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
      >
        <FiArrowUp className="text-white text-lg" />
      </motion.button>

      <div className="container mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="text-2xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              HeySolo
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Creating exceptional digital experiences with modern web
              technologies. Let&apos;s build something amazing together.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <FiMail className="mr-3 text-blue-400" />
                <a
                  href="ahsangive@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  ahsangive@gmail.com
                </a>
              </div>
              <div className="flex items-center text-gray-300">
                <FiPhone className="mr-3 text-green-400" />
                <a
                  href="tel:+1234567890"
                  className="hover:text-white transition-colors"
                >
                  9005073511
                </a>
              </div>
              <div className="flex items-center text-gray-300">
                <FiMapPin className="mr-3 text-red-400" />
                <span>Based Worldwide</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-white">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-gray-300 hover:text-white transition-colors cursor-default">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-white">
              Stay Connected
            </h3>

            {/* Newsletter Signup */}
            <div className="mb-6">
              <p className="text-gray-300 mb-4 text-sm">
                Get updates on new projects and web development tips.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                />
                <motion.button
                  className="bg-linear-to-r from-blue-600 to-purple-600 px-4 py-2 rounded-r-lg font-medium text-white hover:shadow-lg transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Join
                </motion.button>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-gray-300 mb-4 text-sm">Follow me on:</p>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition-all group"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={social.label}
                  >
                    <social.icon className="text-xl text-gray-300 group-hover:text-white transition-colors" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          {/* Copyright */}
          <div className="flex items-center text-gray-400 mb-4 md:mb-0">
            <span className="flex items-center">
              © {currentYear} HeySolo. Made with Ahatsham Ansari
              <FiHeart className="mx-2 text-red-500" />
              and lots of coffee
            </span>
          </div>

          {/* Legal Links */}
          <div className="flex space-x-6 text-sm">
            <a
              href="/privacy"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/cookies"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Cookie Policy
            </a>
          </div>
        </motion.div>

        {/* Availability Status */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 text-center"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-900/20 border border-green-800">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            <span className="text-green-400 text-sm font-medium">
              Currently available for new projects
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
