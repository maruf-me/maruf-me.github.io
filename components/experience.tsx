// "use client";
// import { experiences } from "@/data";
// import React from "react";
// import { motion } from "framer-motion";

// const Experience = () => {
//   return (
//     <section id="experience" className="py-20 bg-muted/20">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-3xl sm:text-4xl font-bold mb-4">
//             Featured Projects
//           </h2>
//           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//             Here are some of my recent projects that showcase my skills and
//             experience
//           </p>
//         </motion.div>

//         <div className="w-full py-6">
//           {experiences.map((experience, index) => (
//             <motion.div
//               key={experience.id}
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: index * 0.2 }}
//               viewport={{ once: true }}
//               whileHover={{ y: -10 }}
//               className="h-full group"
//             >
//               <div key={experience.id} className="mb-space8">
//                 <article className="flex justify-between gap-space16">
//                   <h3 className="text-md sm:text-xl font-semibold text-gray-300 leading-10">
//                     {experience.company}
//                   </h3>

//                   <p className="text-xs sm:text-sm text-gray-300 italic leading-10">
//                     {experience.duration}
//                   </p>
//                 </article>

//                 <div className="flex flex-wrap gap-space8 my-space12">
//                   {experience.technologies.map((technologies, index) => (
//                     <p
//                       key={index}
//                       className="text-sky-600 font-semibold px-space6 flex gap-space8 leading-6 text-xs sm:text-sm"
//                     >
//                       <span>{technologies}</span>
//                       <span>
//                         {experience.technologies.length !== index + 1 && "|"}
//                       </span>
//                     </p>
//                   ))}
//                 </div>

//                 <article className="flex flex-col gap-space4 sm:gap-space8 pl-space12 sm:pl-space24">
//                   {experience.responsibilities.map((responsibility, index) => (
//                     <li
//                       key={index}
//                       className="list-disc list-inside text-gray-400 text-xs sm:text-sm "
//                     >
//                       {responsibility}
//                     </li>
//                   ))}
//                 </article>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Experience;
"use client";
import { experiences } from "@/data";
import React from "react";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A detailed look at the companies I've worked with, the technologies
            I've mastered, and the impactful solutions I've delivered as a
            frontend developer.
          </p>
        </motion.div>

        <div className="w-full py-6 space-y-10">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="h-full group"
            >
              <div className="mb-2">
                <article className="flex justify-between gap-4">
                  <h3 className="text-md sm:text-xl font-semibold text-gray-300 leading-10">
                    {experience.company}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 italic leading-10">
                    {experience.duration}
                  </p>
                </article>

                <div className="flex flex-wrap gap-2 my-3">
                  {experience.technologies.map((tech, techIndex) => (
                    <p
                      key={techIndex}
                      className="text-sky-600 font-semibold px-space6 flex gap-2 leading-6 text-xs sm:text-sm"
                    >
                      <span>{tech}</span>
                      <span>
                        {experience.technologies.length !== techIndex + 1 &&
                          "|"}
                      </span>
                    </p>
                  ))}
                </div>

                <ul className="flex flex-col gap-1 sm:gap-2 pl-3 sm:pl-6">
                  {experience.responsibilities.map(
                    (responsibility, resIndex) => (
                      <li
                        key={resIndex}
                        className="list-disc list-inside text-gray-400 text-xs sm:text-sm"
                      >
                        {responsibility}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
