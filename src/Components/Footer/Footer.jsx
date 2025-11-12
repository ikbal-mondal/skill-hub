import { Link } from "react-router";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-12 pb-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Section */}
        <div className="md:col-span-1">
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl font-bold text-white"
          >
            <img src="https://i.ibb.co/rK4SR6vN/Skill-Hub-logo.webp" alt="" />
          </Link>
          <p className="mt-4 text-gray-400 text-sm leading-relaxed">
            Skilled Hub is a local skill-sharing community. Learn, teach, and
            grow together through meaningful skill exchange.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                to="/"
                className="hover:text-indigo-400 transition-colors duration-200"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/profile"
                className="hover:text-indigo-400 transition-colors duration-200"
              >
                My Profile
              </Link>
            </li>
            <li>
              <Link
                to="/privacy"
                className="hover:text-indigo-400 transition-colors duration-200"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-indigo-400 transition-colors duration-200"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">
            Contact Info
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-indigo-400" />
              <a
                href="mailto:support@skilledhub.com"
                className="hover:text-indigo-400"
              >
                support@skilledhub.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-indigo-400" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-indigo-400" />
              <span>Kolkata, India</span>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Follow Us</h3>
          <div className="flex gap-4">
            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-gray-800 rounded-full hover:bg-indigo-600 transition-all"
            >
              <Facebook size={18} />
            </a>
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-gray-800 rounded-full hover:bg-indigo-600 transition-all"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-gray-800 rounded-full hover:bg-indigo-600 transition-all"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-gray-800 rounded-full hover:bg-indigo-600 transition-all"
            >
              <Twitter size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-10"></div>

      <div className="max-w-7xl mx-auto px-6 mt-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} Skilled Hub. All rights reserved.</p>
        <p className="mt-2 sm:mt-0">
          Crafted with ❤️ by{" "}
          <span className="text-indigo-400 font-medium">Skilled Hub Team</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
