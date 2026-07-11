import {
  FaUserMd,
  FaUsers,
  FaAward,
  FaHeartbeat,
} from "react-icons/fa";

function Stats() {
  const stats = [
    {
      icon: <FaUserMd />,
      number: "120+",
      title: "Expert Doctors",
    },
    {
      icon: <FaUsers />,
      number: "15K+",
      title: "Happy Patients",
    },
    {
      icon: <FaAward />,
      number: "25+",
      title: "Years Experience",
    },
    {
      icon: <FaHeartbeat />,
      number: "99%",
      title: "Success Rate",
    },
  ];

  return (
    <section className="relative -mt-16 z-20 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="
              bg-white
              rounded-3xl
              shadow-xl
              p-8
              text-center
              hover:-translate-y-2
              hover:shadow-2xl
              transition-all
              duration-300
              border
              border-gray-100
              "
            >
              <div
                className="
                w-16
                h-16
                mx-auto
                mb-5
                rounded-2xl
                bg-purple-100
                flex
                items-center
                justify-center
                text-purple-600
                text-3xl
                "
              >
                {item.icon}
              </div>

              <h2 className="text-4xl font-bold text-gray-900">
                {item.number}
              </h2>

              <p className="mt-3 text-gray-500">
                {item.title}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;