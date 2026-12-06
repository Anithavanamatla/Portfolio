
import React from "react";
import { motion } from "framer-motion";
import {
  fadeLeft,
  fadeRight,
  fadeUp,
} from "../animation";
import {
  GraduationCap,
  Award,
  School,
  CalendarDays,
  Trophy,
} from "lucide-react";

const education = [
  {
    level: "Bachelor's Degree",
    title: "B.Tech - Computer Science and Engineering",
    institution:
      "Prasad V. Potluri Siddhartha Institute of Technology (PVPSIT)",
    period: "2022 – 2026",
    score: "9.09",
    scoreLabel: "CGPA / 10",
    description:
      "Completed undergraduate studies in Computer Science and Engineering, building a strong foundation in programming, software development, and computer science fundamentals.",
    icon: GraduationCap,
    accent: "indigo",
    achievement: null,
  },
  {
    level: "Higher Secondary Education",
    title: "Intermediate - MPC",
    institution: "Sri Padmavathi Mahila Kalasala, Eluru",
    period: "Intermediate",
    score: "98.6%",
    scoreLabel: "986 / 1000 Marks",
    description:
      "Demonstrated excellent academic performance and secured the College Topper position.",
    icon: Award,
    accent: "purple",
    achievement: "College Topper",
  },
  {
    level: "Secondary Education",
    title: "SSC - Secondary School Certificate",
    institution: "S.V.P.M Kairali EM School, Eluru",
    period: "SSC",
    score: "99%",
    scoreLabel: "597 / 600 Marks",
    description:
      "Achieved outstanding academic results and received recognition as the Best Performer of the School.",
    icon: School,
    accent: "emerald",
    achievement: "Best Performer of the School",
  },
];

const animations = [fadeLeft, fadeRight, fadeLeft];

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 md:py-24 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-indigo-600 dark:text-indigo-400 font-semibold text-sm tracking-widest uppercase mb-3">
            Academic Background
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Education
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            My academic journey, achievements, and commitment to continuous learning.
          </p>
        </motion.div>

        <div className="relative space-y-7">
          {education.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                variants={animations[index]}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="flex flex-col md:flex-row">

                  <div className="flex-1 p-6 md:p-8">
                    <div className="flex items-start gap-4">

                      <div className="shrink-0 w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                      </div>

                      <div className="flex-1">
                        <span className="text-xs font-bold tracking-wider uppercase text-indigo-600 dark:text-indigo-400">
                          {item.level}
                        </span>

                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mt-2">
                          {item.title}
                        </h3>

                        <p className="text-gray-700 dark:text-gray-300 mt-2 font-medium">
                          {item.institution}
                        </p>

                        <div className="flex items-center gap-2 mt-3 text-sm text-gray-500 dark:text-gray-400">
                          <CalendarDays className="w-4 h-4" />
                          {item.period}
                        </div>

                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-7 mt-5">
                          {item.description}
                        </p>

                        {item.achievement && (
                          <div className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                            <Trophy className="w-4 h-4" />
                            <span className="text-sm font-semibold">
                              {item.achievement}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="md:w-48 flex md:flex-col items-center justify-center gap-2 p-6 md:p-8 bg-indigo-50/70 dark:bg-gray-700/40 border-t md:border-t-0 md:border-l border-gray-100 dark:border-gray-700">
                    <span className="text-3xl md:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
                      {item.score}
                    </span>

                    <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                      {item.scoreLabel}
                    </span>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
