import {
  FaMobileAlt,
  FaComments,
  FaChartLine,
  FaPills,
} from "react-icons/fa";

function Benefits() {
  const benefits = [
    {
      icon: <FaMobileAlt size={28} className="text-purple-600" />,
      title: "Mobile Health Apps",
      description:
        "Track symptoms, medications, and appointments easily from your phone.",
    },
    {
      icon: <FaComments size={28} className="text-purple-600" />,
      title: "Secure Messaging",
      description:
        "Communicate securely with healthcare professionals anytime.",
    },
    {
      icon: <FaChartLine size={28} className="text-purple-600" />,
      title: "Health Dashboard",
      description:
        "Monitor your health reports and analytics in one place.",
    },
    {
      icon: <FaPills size={28} className="text-purple-600" />,
      title: "Online Prescription",
      description:
        "Receive digital prescriptions without visiting hospitals.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-8 bg-white w-full">

      <div className="w-full px-4 sm:px-6 lg:px-8">

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center">
          Discover Our Benefits
        </h2>

        <p className="text-center text-gray-500 mt-3 sm:mt-4 text-xs sm:text-sm">
          We provide premium digital healthcare services.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-20 sm:gap-8 mt-10 sm:mt-14">

          {benefits.map((item, index) => (

            <div
              key={index}
              className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl hover:shadow-2xl p-6 sm:p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300 flex flex-col items-center text-center border border-gray-100"
            >

              <div className="mb-6 sm:mb-5 flex justify-center">
                {item.icon}
              </div>

              <h3 className="font-bold text-base sm:text-lg lg:text-xl mb-3 sm:mb-4">
                {item.title}
              </h3>

              <p className="text-gray-600 text-xs sm:text-sm leading-5 sm:leading-6">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Benefits;