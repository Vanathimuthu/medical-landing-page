import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "John Anderson",
    role: "Patient",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Excellent healthcare service. The doctors were professional, friendly, and the booking process was quick and easy.",
  },
  {
    name: "Sophia Williams",
    role: "Patient",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "The online consultation was smooth and convenient. I received my prescription immediately after the appointment.",
  },
  {
    name: "Michael Brown",
    role: "Patient",
    image: "https://randomuser.me/api/portraits/men/56.jpg",
    review:
      "Highly recommended! Great medical support, modern facilities, and excellent patient care.",
  },
];

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-gradient-to-br from-purple-50 via-white to-blue-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="bg-purple-100 text-purple-600 px-5 py-2 rounded-full font-semibold">
            Testimonials
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-6">
            What Our Patients Say
          </h2>

          <p className="mt-5 text-gray-500 max-w-2xl mx-auto text-lg">
            Trusted by thousands of patients for quality healthcare,
            experienced doctors, and compassionate service.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (

            <div
              key={index}
              className="
              bg-white
              rounded-[32px]
              p-8
              shadow-xl hover:shadow-2xl
              border
              border-gray-100
              hover:-translate-y-2
              hover:shadow-2xl
              transition-all
              duration-300
              "
            >

              <div className="flex mb-5 text-yellow-400">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              <p className="text-gray-600 leading-8 mb-8">
                "{item.review}"
              </p>

              <div className="flex items-center gap-4">

                <img
                  src={item.image}
                  alt={item.name}
                  className="
                  w-16
                  h-16
                  rounded-full
                  object-cover
                  border-4
                  border-purple-100
                  "
                />

                <div>

                  <h3 className="text-xl font-bold">
                    {item.name}
                  </h3>

                  <p className="text-purple-600">
                    {item.role}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;