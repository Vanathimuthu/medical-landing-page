import {
  FaGoogle,
  FaMicrosoft,
  FaAmazon,
  FaApple,
} from "react-icons/fa";

import { SiNetflix, SiSpotify } from "react-icons/si";

function Companies() {

  const companies = [
    { icon: <FaGoogle />, name: "Google" },
    { icon: <FaMicrosoft />, name: "Microsoft" },
    { icon: <FaAmazon />, name: "Amazon" },
    { icon: <SiSpotify />, name: "Spotify" },
    { icon: <SiNetflix />, name: "Netflix" },
    { icon: <FaApple />, name: "Apple" },
  ];

  return (
    <section className="py-8 bg-white w-full">

      <div className="w-full px-6">

        <h2 className="text-4xl font-bold text-center">
          Trusted by Healthcare Partners
        </h2>

        <p className="text-center text-gray-500 mt-4">
          Trusted by hospitals, clinics, and healthcare providers worldwide.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mt-16">

          {companies.map((company, index) => (

            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 flex flex-col items-center justify-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >

              <div className="text-5xl text-purple-600">
                {company.icon}
              </div>

              <p className="mt-4 font-semibold">
                {company.name}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Companies;