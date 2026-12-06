import React from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '../animation'

export default function About() {
  return (
    <section id="about" className="py-12">
      <div className="max-w-4xl mx-auto glass rounded-2xl p-6">

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className="text-2xl font-bold"
        >
          About Me
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className="mt-4 text-gray-700 dark:text-gray-300"
        >
          I am a Computer Science and Engineering graduate with a strong academic foundation (CGPA: 9.09/10) and a genuine passion for software development and problem-solving.

My technical foundation includes Java, C++, Python, Data Structures and Algorithms, Object-Oriented Programming, and Database Management Systems. Through hands-on projects, I have explored backend development, REST APIs, database integration, and AI-powered applications, transforming concepts into practical solutions.

I believe that meaningful growth comes from continuous learning, curiosity, and the willingness to take on challenges. I enjoy exploring new technologies, strengthening my problem-solving abilities, and building solutions that create real value.

I am eager to begin my professional journey as a Software Engineer, contribute to impactful engineering teams, and continuously grow into a developer who builds reliable, scalable, and meaningful technology.
        </motion.p>

      </div>
    </section>
  )
}
