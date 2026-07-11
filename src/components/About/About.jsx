import { FaCheckCircle, FaArrowRight } from "react-icons/fa";
import aboutImg from "../../assets/images/about.png";

function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left Image */}
          <div className="relative">

            <div className="rounded-[40px] overflow-hidden shadow-2xl">

              <img
                src={aboutImg}
                alt="About"
                className="w-full h-[550px] object-cover hover:scale-105 transition-all duration-500"
              />

            </div>

            {/* Experience Card */}

            <div className="absolute -bottom-8 right-8 bg-white rounded-3xl shadow-xl px-8 py-6 hidden lg:block">

              <h2 className="text-4xl font-bold text-purple-600">
                25+
              </h2>

              <p className="text-gray-500 mt-2">
                Years Experience
              </p>

            </div>

          </div>

          {/* Right Content */}

          <div>

            <span className="inline-block bg-purple-100 text-purple-600 px-5 py-2 rounded-full font-semibold">
              About Us
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold mt-6 leading-tight text-gray-900">

              We Care About
              <br />

              Your Healthy Life

            </h2>

            <p className="mt-6 text-gray-600 leading-8 text-lg">

              We connect patients with experienced doctors through a secure,
              fast, and user-friendly healthcare platform. Book appointments,
              consult specialists online, and manage your medical records
              anytime.

            </p>

            <div className="grid sm:grid-cols-2 gap-5 mt-10">

              <div className="flex items-center gap-3">

                <FaCheckCircle className="text-green-500 text-xl" />

                <span className="font-medium">
                  Expert Doctors
                </span>

              </div>

              <div className="flex items-center gap-3">

                <FaCheckCircle className="text-green-500 text-xl" />

                <span className="font-medium">
                  Online Consultation
                </span>

              </div>

              <div className="flex items-center gap-3">

                <FaCheckCircle className="text-green-500 text-xl" />

                <span className="font-medium">
                  24/7 Emergency Support
                </span>

              </div>

              <div className="flex items-center gap-3">

                <FaCheckCircle className="text-green-500 text-xl" />

                <span className="font-medium">
                  Digital Prescriptions
                </span>

              </div>

            </div>

            <button
              className="
              mt-10
              flex
              items-center
              gap-3
              bg-purple-600
              hover:bg-purple-700
              text-white
              px-8
              py-4
              rounded-full
              shadow-xl hover:shadow-2xl
              transition-all
              duration-300
              "
            >
              Learn More
              <FaArrowRight />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;