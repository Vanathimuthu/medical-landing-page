import {
  FaHeartbeat,
  FaBrain,
  FaTooth,
  FaBaby,
  FaUserMd,
  FaAmbulance,
  FaArrowRight,
} from "react-icons/fa";

const services = [
  {
    icon: <FaHeartbeat />,
    title: "Cardiology",
    description:
      "Expert heart care with advanced diagnosis and treatment.",
  },
  {
    icon: <FaBrain />,
    title: "Neurology",
    description:
      "Specialized care for brain and nervous system disorders.",
  },
  {
    icon: <FaTooth />,
    title: "Dental Care",
    description:
      "Complete dental treatments for a healthy and confident smile.",
  },
  {
    icon: <FaBaby />,
    title: "Pediatrics",
    description:
      "Compassionate healthcare services for infants and children.",
  },
  {
    icon: <FaUserMd />,
    title: "General Checkup",
    description:
      "Routine health checkups and consultations with experienced doctors.",
  },
  {
    icon: <FaAmbulance />,
    title: "Emergency Care",
    description:
      "24/7 emergency medical assistance whenever you need it.",
  },
];

function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">

          <span className="bg-purple-100 text-purple-600 px-5 py-2 rounded-full font-semibold">
            Our Services
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-6 text-gray-900">
            Healthcare Services
          </h2>

          <p className="mt-5 text-gray-500 max-w-2xl mx-auto text-lg">
            We provide quality healthcare services with experienced specialists,
            modern technology, and personalized patient care.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (

            <div
              key={index}
              className="
              bg-white
              rounded-3xl
              shadow-xl hover:shadow-2xl
              p-8
              hover:-translate-y-3
              hover:shadow-2xl
              transition-all
              duration-300
              flex
              flex-col
              h-full
              "
            >

              <div
                className="
                w-16
                h-16
                rounded-2xl
                bg-purple-100
                flex
                items-center
                justify-center
                text-purple-600
                text-3xl
                mb-6
                "
              >
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-7 flex-grow">
                {service.description}
              </p>

              <button
                className="
                mt-8
                inline-flex
                items-center
                gap-2
                text-purple-600
                font-semibold
                hover:text-purple-800
                transition
                "
              >
                Learn More
                <FaArrowRight />
              </button>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;