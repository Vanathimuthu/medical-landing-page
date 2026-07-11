import {
  FaChartLine,
  FaCalendarCheck,
  FaHeartbeat,
  FaGlobe,
  FaFileMedical,
} from "react-icons/fa";

function Dashboard() {
  const features = [
    {
      icon: <FaCalendarCheck />,
      title: "Book Appointments",
      description:
        "Schedule appointments with expert doctors in just a few clicks.",
    },
    {
      icon: <FaHeartbeat />,
      title: "Online Prescription",
      description:
        "Receive secure digital prescriptions after your consultation.",
    },
    {
      icon: <FaGlobe />,
      title: "Global Healthcare",
      description:
        "Access trusted healthcare services from anywhere in the world.",
    },
    {
      icon: <FaFileMedical />,
      title: "Medical Reports",
      description:
        "View and download your reports securely anytime.",
    },
  ];

  return (
    <section
      id="dashboard"
      className="py-24 bg-gradient-to-br from-purple-50 via-white to-blue-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="bg-purple-100 text-purple-600 px-5 py-2 rounded-full font-semibold">
            Personal Dashboard
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-6 text-gray-900">
            Everything You Need
            <br />
            In One Dashboard
          </h2>

          <p className="mt-5 text-gray-500 max-w-2xl mx-auto text-lg leading-8">
            Manage appointments, prescriptions, health reports and medical
            records from a single secure dashboard.
          </p>

        </div>

        {/* Layout */}

        <div className="grid lg:grid-cols-3 gap-10 items-center">

          {/* Left Dashboard Card */}

          <div
            className="
            lg:col-span-1
            bg-white
            rounded-[35px]
            shadow-xl
            p-8
            border
            border-gray-100
            hover:-translate-y-2
            hover:shadow-2xl
            transition-all
            duration-300
            "
          >

            <div
              className="
              w-20
              h-20
              mx-auto
              rounded-3xl
              bg-purple-100
              flex
              items-center
              justify-center
              text-purple-600
              text-4xl
              mb-8
              "
            >
              <FaChartLine />
            </div>

            <h3 className="text-2xl font-bold text-center">
              Health Dashboard
            </h3>

            <p className="text-gray-600 text-center leading-7 mt-5">
              Monitor your health records, upcoming appointments, medicines,
              prescriptions and reports with one simple dashboard.
            </p>

            <div
              className="
              mt-10
              rounded-3xl
              bg-gradient-to-r
              from-purple-100
              to-blue-100
              h-52
              flex
              items-center
              justify-center
              "
            >

              <FaChartLine
                className="text-purple-600"
                size={80}
              />

            </div>

          </div>

          {/* Right Cards */}

          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">

            {features.map((item, index) => (

              <div
                key={index}
                className="
                bg-white
                rounded-[30px]
                shadow-xl hover:shadow-2xl
                p-8
                border
                border-gray-100
                hover:-translate-y-2
                hover:shadow-2xl
                transition-all
                duration-300
                flex
                flex-col
                justify-between
                min-h-[240px]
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
                  {item.icon}
                </div>

                <h3 className="text-2xl font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="text-gray-600 leading-7 mt-4">
                  {item.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Dashboard;