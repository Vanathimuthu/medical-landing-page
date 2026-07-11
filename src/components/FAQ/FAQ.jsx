import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqData = [
  {
    question: "How do I book an appointment?",
    answer:
      "Select your preferred doctor, choose a convenient time slot, and confirm your appointment in just a few clicks.",
  },
  {
    question: "Can I consult with doctors online?",
    answer:
      "Yes. We provide secure video consultations with experienced doctors from anywhere.",
  },
  {
    question: "Will I receive a digital prescription?",
    answer:
      "Absolutely! After your consultation, your doctor will send a secure digital prescription.",
  },
  {
    question: "Are my medical records secure?",
    answer:
      "Yes. Your health information is protected using industry-standard encryption and security practices.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section
      id="faq"
      className="py-24 bg-white"
    >
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="bg-purple-100 text-purple-600 px-5 py-2 rounded-full font-semibold">
            FAQ
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-6">
            Frequently Asked Questions
          </h2>

          <p className="mt-5 text-gray-500 text-lg">
            Find answers to the most common questions about our healthcare
            services.
          </p>

        </div>

        {/* FAQ */}

        <div className="space-y-6">

          {faqData.map((item, index) => (

            <div
              key={index}
              className="
              bg-gray-50
              rounded-3xl
              shadow-md
              overflow-hidden
              transition-all
              duration-300
              "
            >

              <button
                onClick={() => toggleFAQ(index)}
                className="
                w-full
                flex
                justify-between
                items-center
                p-6
                text-left
                "
              >

                <span className="text-xl font-semibold">
                  {item.question}
                </span>

                {openIndex === index ? (
                  <FaChevronUp className="text-purple-600" />
                ) : (
                  <FaChevronDown className="text-purple-600" />
                )}

              </button>

              {openIndex === index && (

                <div className="px-6 pb-6">

                  <p className="text-gray-600 leading-8">
                    {item.answer}
                  </p>

                </div>

              )}

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default FAQ;