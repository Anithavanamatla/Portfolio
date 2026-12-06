
import React from "react";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight, fadeUp } from "../animation";

import interImage from "../assets/education/inter-986.jpg";
import schoolAward from "../assets/education/school-award.jpg";

export default function Education() {
  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-4 dark:text-white"
        >
          Education
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-gray-600 dark:text-gray-400 text-center mb-12"
        >
          My academic journey and achievements
        </motion.p>

        <div className="space-y-8">

          {/* B.Tech */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700 rounded-xl p-6 md:p-8 hover:shadow-lg transition"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-indigo-600">
                  B.Tech - Computer Science and Engineering
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mt-2">
                  Prasad V. Potluri Siddhartha Institute of Technology (PVPSIT)
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  2022 - 2026
                </p>
              </div>

              <div className="bg-indigo-50 dark:bg-indigo-900/40 rounded-lg px-5 py-3 text-center">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  CGPA
                </p>
                <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-300">
                  9.09 / 10
                </p>
              </div>
            </div>
          </motion.div>

          {/* Intermediate */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700 rounded-xl p-6 md:p-8 hover:shadow-lg transition"
          >
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-indigo-600">
                  Intermediate - MPC
                </h3>

                <p className="text-gray-700 dark:text-gray-300 mt-2">
                  Sri Padmavathi Mahila Kalasala, Eluru
                </p>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  Score: <b>986 / 1000 (98.6%)</b>
                </p>

                <div className="mt-5">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Academic Achievement
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    Secured <b>College Topper</b> position for academic excellence.
                  </p>
                </div>
              </div>

              <div className="md:w-64">
                <img
                  src={interImage}
                  alt="Intermediate academic achievement"
                  className="w-full h-48 object-cover rounded-lg border border-gray-200 dark:border-gray-600"
                />
              </div>
            </div>
          </motion.div>

          {/* SSC */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700 rounded-xl p-6 md:p-8 hover:shadow-lg transition"
          >
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-indigo-600">
                  SSC - Secondary School Certificate
                </h3>

                <p className="text-gray-700 dark:text-gray-300 mt-2">
                  S.V.P.M Kairali EM School, Eluru
                </p>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  Score: <b>99%</b>
                </p>

                <div className="mt-5">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Academic Achievement
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    Awarded <b>Best Performer of the School</b>.
                  </p>
                </div>
              </div>

              <div className="md:w-64">
                <img
                  src={schoolAward}
                  alt="School Best Performer Award"
                  className="w-full h-48 object-cover rounded-lg border border-gray-200 dark:border-gray-600"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
