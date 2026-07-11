import { motion } from "framer-motion";
import { FaGooglePlay, FaApple } from "react-icons/fa";
import appImage from "../../assets/images/app.png";

function AppPreview() {
  return (
    <section className="py-8 bg-violet-50 w-full">
      <div className="w-full px-6">

        <div className="grid lg:grid-cols-2 gap-10 items-center min-h-[85vh]">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
          >

            {/* <div className="w-80 h-[600px] bg-white rounded-[40px] shadow-2xl flex items-center justify-center mx-auto">
  <span className="text-7xl">📱</span>
</div> */}
         <img
  src={appImage}
  alt="Mobile App"
  className="w-full max-w-sm mx-auto"
/>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
          >

            <p className="text-violet-600 font-semibold uppercase text-xs tracking-wider">
              Mobile App
            </p>

            <h2 className="text-4xl font-bold mt-3 leading-tight">
              Healthcare
              <br />
              Anytime,
              <br />
              Anywhere
            </h2>

            <p className="text-gray-500 mt-5 leading-7 text-sm">
              Download our healthcare application
              and book appointments, chat with doctors,
              receive prescriptions, and manage your
              health records from your phone.
            </p>

            <ul className="mt-8 space-y-4">

              <li>✅ Book Appointments</li>

              <li>✅ Video Consultation</li>

              <li>✅ Digital Prescription</li>

              <li>✅ Medical Reports</li>

            </ul>

            <div className="flex gap-5 mt-10 flex-wrap justify-start">

              <button className="bg-black text-white px-6 py-4 rounded-3xl flex items-center gap-3 hover:scale-105 transition">

                <FaApple size={25} />

                App Store

              </button>

              <button className="bg-green-600 text-white px-6 py-4 rounded-3xl flex items-center gap-3 hover:scale-105 transition">

                <FaGooglePlay size={22} />

                Google Play

              </button>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default AppPreview;