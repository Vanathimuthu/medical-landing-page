import {
  FaArrowRight,
  FaPlay,
  FaUserMd,
  FaHeadset,
} from "react-icons/fa";

import heroImg from "../../assets/images/doctor.png";

function Hero() {
  return (
    <section
      id="home"
      className="pt-36 pb-24 bg-gradient-to-br from-white via-purple-50 to-blue-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <div>

            <span className="inline-block bg-purple-100 text-purple-700 px-5 py-2 rounded-full font-medium mb-6">
              Best Medical Services
            </span>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-gray-900">
              We Help You
              <br />
              Live a
              <span className="text-purple-600">
                {" "}Healthy
              </span>
              <br />
              Life.
            </h1>

            <p className="mt-8 text-lg text-gray-600 leading-8 max-w-xl">
              Book appointments with experienced doctors,
              receive online consultations,
              manage prescriptions,
              and access quality healthcare from anywhere.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <button
                className="
                flex
                items-center
                gap-3
                bg-purple-600
                hover:bg-purple-700
                text-white
                px-8
                py-4
                rounded-full
                font-semibold
                transition
                duration-300
                shadow-xl hover:shadow-2xl
                "
              >
                Get Started
                <FaArrowRight />
              </button>

              <button
                className="
                flex
                items-center
                gap-3
                bg-white
                border
                border-gray-200
                hover:border-purple-600
                hover:text-purple-600
                px-8
                py-4
                rounded-full
                shadow-md
                transition
                duration-300
                "
              >
                <FaPlay />
                Watch Video
              </button>

            </div>

          </div>

          {/* Right */}

          {/* Right */}
<div className="relative flex justify-center lg:justify-end">

  {/* Doctor Image */}
  <div className="rounded-[40px] overflow-hidden shadow-2xl bg-white">
    <img
      src={heroImg}
      alt="Doctor"
      className="
        w-full
        max-w-lg
        h-[600px]
        object-cover
        transition
        duration-500
        hover:scale-105
      "
    />
  </div>

  {/* Desktop Floating Stats */}
  <div className="hidden lg:flex absolute -right-10 bottom-10 flex-col gap-4">

    {/* Doctors */}
    <div className="bg-white rounded-3xl shadow-xl px-7 py-5 flex items-center gap-4 w-60">

      <div className="bg-purple-100 p-4 rounded-2xl">
        <FaUserMd className="text-purple-600 text-2xl" />
      </div>

      <div>
        <h3 className="text-3xl font-bold text-gray-900">
          500+
        </h3>

        <p className="text-gray-500">
          Doctors
        </p>
      </div>

    </div>

    {/* Support */}
    <div className="bg-white rounded-3xl shadow-xl px-7 py-5 flex items-center gap-4 w-60">

      <div className="bg-green-100 p-4 rounded-2xl">
        <FaHeadset className="text-green-600 text-2xl" />
      </div>

      <div>
        <h3 className="text-3xl font-bold text-gray-900">
          24/7
        </h3>

        <p className="text-gray-500">
          Support
        </p>
      </div>

    </div>

    {/* Experience */}
    <div className="bg-white rounded-3xl shadow-xl px-7 py-5 flex items-center gap-4 w-60">

      <div className="bg-yellow-100 p-4 rounded-2xl">
        ⭐
      </div>

      <div>
        <h3 className="text-3xl font-bold text-gray-900">
          25+
        </h3>

        <p className="text-gray-500">
          Years Experience
        </p>
      </div>

    </div>

  </div>

  {/* Mobile Stats */}
  <div className="grid grid-cols-3 gap-4 mt-6 lg:hidden w-full">

    <div className="bg-white rounded-2xl shadow-lg py-5 text-center">
      <h3 className="text-xl font-bold text-purple-600">
        500+
      </h3>
      <p className="text-sm text-gray-500">
        Doctors
      </p>
    </div>

    <div className="bg-white rounded-2xl shadow-lg py-5 text-center">
      <h3 className="text-xl font-bold text-green-600">
        24/7
      </h3>
      <p className="text-sm text-gray-500">
        Support
      </p>
    </div>

    <div className="bg-white rounded-2xl shadow-lg py-5 text-center">
      <h3 className="text-xl font-bold text-yellow-600">
        25+
      </h3>
      <p className="text-sm text-gray-500">
        Experience
      </p>
    </div>

  </div>

</div>

        </div>

      </div>
    </section>
  );
}

export default Hero;