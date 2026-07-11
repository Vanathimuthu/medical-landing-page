import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-8">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">

          {/* Company */}

          <div>

            <h2 className="text-3xl font-bold text-white">
              Avevo Health
            </h2>

            <p className="mt-6 leading-8 text-gray-400">
              Your trusted healthcare platform connecting patients with
              experienced doctors for quality medical care anytime,
              anywhere.
            </p>

            <div className="flex gap-4 mt-8">

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-purple-600 flex items-center justify-center hover:bg-purple-700 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-purple-600 flex items-center justify-center hover:bg-purple-700 transition"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-purple-600 flex items-center justify-center hover:bg-purple-700 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-purple-600 flex items-center justify-center hover:bg-purple-700 transition"
              >
                <FaLinkedinIn />
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">

              <li>
                <a href="#home" className="hover:text-purple-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-purple-400 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#services" className="hover:text-purple-400 transition">
                  Services
                </a>
              </li>

              <li>
                <a href="#doctors" className="hover:text-purple-400 transition">
                  Doctors
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-purple-400 transition">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-6">
              Services
            </h3>

            <ul className="space-y-4">

              <li>Cardiology</li>

              <li>Neurology</li>

              <li>Dental Care</li>

              <li>Emergency Care</li>

              <li>Online Consultation</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-6">
              Contact Info
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-4">

                <FaPhoneAlt className="text-purple-500 mt-1" />

                <span>+91 98765 43210</span>

              </div>

              <div className="flex items-start gap-4">

                <FaEnvelope className="text-purple-500 mt-1" />

                <span>support@avevohealth.com</span>

              </div>

              <div className="flex items-start gap-4">

                <FaMapMarkerAlt className="text-purple-500 mt-1" />

                <span>
                  Chennai,
                  Tamil Nadu,
                  India
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div className="border-t border-gray-700 mt-16 pt-8">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-gray-400 text-center md:text-left">
              © 2026 Avevo Health. All Rights Reserved.
            </p>

            <div className="flex gap-6">

              <a href="#" className="hover:text-purple-400 transition">
                Privacy Policy
              </a>

              <a href="#" className="hover:text-purple-400 transition">
                Terms
              </a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;