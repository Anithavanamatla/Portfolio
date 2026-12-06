
import React from "react";
import { motion } from "framer-motion";
import { CERTIFICATIONS } from "../data/certifications";
import { fadeUp, scaleIn } from "../animation";
import { FiExternalLink, FiAward } from "react-icons/fi";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-20 bg-white dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="flex justify-center items-center gap-3 mb-3">
            <FiAward className="text-indigo-600 text-3xl" />
            <h2 className="text-3xl md:text-4xl font-bold dark:text-white">
              Certifications & Achievements
            </h2>
          </div>

          <p className="text-gray-600 dark:text-gray-400 mt-3 max-w-2xl mx-auto">
            Professional certifications, virtual internships, and
            technical learning achievements that reflect my
            continuous learning journey.
          </p>
        </motion.div>

        {/* Certificate Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={`${cert.title}-${index}`}
              variants={scaleIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="group bg-gray-50 dark:bg-gray-800 rounded-xl
              overflow-hidden shadow-md hover:shadow-xl
              border border-gray-200 dark:border-gray-700
              transition duration-300 hover:-translate-y-1"
            >

              {/* Certificate Image */}
              <a
                href={cert.img}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${cert.title} certificate`}
                className="block bg-white p-3 overflow-hidden"
              >
                <img
                  src={cert.img}
                  alt={cert.title}
                  loading="lazy"
                  className="w-full h-56 object-contain
                  group-hover:scale-[1.03] transition duration-300"
                />
              </a>

              {/* Certificate Details */}
              <div className="p-5">

                <h3 className="text-lg font-bold text-gray-900
                dark:text-white leading-snug mb-2">
                  {cert.title}
                </h3>

                {cert.issuer && (
                  <p className="text-sm text-indigo-600
                  dark:text-indigo-400 font-medium mb-2">
                    {cert.issuer}
                  </p>
                )}

                {cert.detail && (
                  <p className="text-sm text-gray-600
                  dark:text-gray-300 mb-4">
                    {cert.detail}
                  </p>
                )}

                {/* View Certificate */}
                <a
                  href={cert.img}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2
                  text-sm font-semibold text-indigo-600
                  dark:text-indigo-400 hover:text-indigo-800
                  dark:hover:text-indigo-300 transition"
                >
                  View Certificate
                  <FiExternalLink />
                </a>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
