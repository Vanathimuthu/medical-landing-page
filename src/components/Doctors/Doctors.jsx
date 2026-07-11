import {
  FaStar,
  FaCalendarAlt,
} from "react-icons/fa";

import doctor1 from "../../assets/images/doctor1.png";
import doctor2 from "../../assets/images/doctor2.png";
import doctor3 from "../../assets/images/doctor3.png";
import doctor4 from "../../assets/images/doctor4.png";

const doctors = [
  {
    image: doctor1,
    name: "Dr. Sarah Johnson",
    speciality: "Cardiologist",
    experience: "12 Years",
  },
  {
    image: doctor2,
    name: "Dr. Michael Smith",
    speciality: "Neurologist",
    experience: "10 Years",
  },
  {
    image: doctor3,
    name: "Dr. Emma Wilson",
    speciality: "Dentist",
    experience: "8 Years",
  },
  {
    image: doctor4,
    name: "Dr. David Brown",
    speciality: "Pediatrician",
    experience: "15 Years",
  },
];

function Doctors() {
  return (
    <section
      id="doctors"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="bg-purple-100 text-purple-600 px-5 py-2 rounded-full font-semibold">
            Our Doctors
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-6 text-gray-900">
            Meet Our Specialists
          </h2>

          <p className="mt-5 text-gray-500 max-w-2xl mx-auto text-lg">
            Experienced doctors committed to providing
            personalized healthcare with compassion and expertise.
          </p>

        </div>

        {/* Doctors Grid */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {doctors.map((doctor, index) => (

            <div
              key={index}
              className="
              bg-white
              rounded-[32px]
              shadow-xl hover:shadow-2xl
              overflow-hidden
              border
              border-gray-100
              hover:-translate-y-2
              hover:shadow-2xl
              transition-all
              duration-300
              "
            >

              {/* Image */}

              <div className="relative">

                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="
                  w-full
                  h-80
                  object-cover
                  "
                />

                <div
                  className="
                  absolute
                  top-5
                  right-5
                  bg-white
                  rounded-full
                  px-4
                  py-2
                  shadow-xl hover:shadow-2xl
                  flex
                  items-center
                  gap-2
                  "
                >
                  <FaStar className="text-yellow-400" />

                  <span className="font-semibold">
                    4.9
                  </span>

                </div>

              </div>

              {/* Content */}

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  {doctor.name}
                </h3>

                <p className="text-purple-600 mt-2 font-medium">
                  {doctor.speciality}
                </p>

                <div className="mt-5 flex justify-between text-gray-500">

                  <span>
                    Experience
                  </span>

                  <span className="font-semibold">
                    {doctor.experience}
                  </span>

                </div>

                <button
                  className="
                  w-full
                  mt-8
                  bg-purple-600
                  hover:bg-purple-700
                  text-white
                  py-4
                  rounded-full
                  font-semibold
                  flex
                  items-center
                  justify-center
                  gap-3
                  transition-all
                  duration-300
                  "
                >
                  <FaCalendarAlt />

                  Book Appointment

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Doctors;