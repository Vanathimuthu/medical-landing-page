import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-br from-purple-50 via-white to-blue-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="bg-purple-100 text-purple-600 px-5 py-2 rounded-full font-semibold">
            Contact Us
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-6">
            Get In Touch
          </h2>

          <p className="mt-5 text-gray-500 text-lg max-w-2xl mx-auto">
            Have questions or need assistance? Our healthcare team is ready to
            help you.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Left */}

          <div className="space-y-6">

            <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl p-6 flex gap-5 hover:shadow-2xl transition">

              <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center">

                <FaPhoneAlt className="text-purple-600 text-2xl" />

              </div>

              <div>

                <h3 className="font-bold text-xl">
                  Phone
                </h3>

                <p className="text-gray-500 mt-2">
                  +91 98765 43210
                </p>

              </div>

            </div>

            <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl p-6 flex gap-5 hover:shadow-2xl transition">

              <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center">

                <FaEnvelope className="text-purple-600 text-2xl" />

              </div>

              <div>

                <h3 className="font-bold text-xl">
                  Email
                </h3>

                <p className="text-gray-500 mt-2">
                  support@healthcare.com
                </p>

              </div>

            </div>

            <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl p-6 flex gap-5 hover:shadow-2xl transition">

              <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center">

                <FaMapMarkerAlt className="text-purple-600 text-2xl" />

              </div>

              <div>

                <h3 className="font-bold text-xl">
                  Address
                </h3>

                <p className="text-gray-500 mt-2">
                  123 Medical Street,
                  Chennai,
                  Tamil Nadu,
                  India
                </p>

              </div>

            </div>

          </div>

          {/* Right */}

          <div className="bg-white rounded-[35px] shadow-xl p-8">

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

              <textarea
                rows="6"
                placeholder="Write your message..."
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
              ></textarea>

              <button
                className="
                w-full
                bg-purple-600
                hover:bg-purple-700
                text-white
                py-4
                rounded-full
                flex
                items-center
                justify-center
                gap-3
                font-semibold
                transition
                "
              >

                <FaPaperPlane />

                Send Message

              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;