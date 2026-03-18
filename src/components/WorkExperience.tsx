import Image from "next/image";
import Link from "next/link";
import React from "react";
import ScrollReveal from "./ScrollReveal";

type ExperienceItem = {
  company: string;
  role: string;
  duration: string;
  description: string;
  image: string;
};

const experienceItems: ExperienceItem[] = [
  {
    company: "Unifost Education Private Limited",
    role: "Full Stack Developer",
    duration: "2025 - Present",
    description:
      "Worked on building a full-fledged EdTech platform using React, Next.js, Node.js, and MongoDB. Developed responsive UI, authentication system, and handled backend APIs for lead management.",
    image: "/images/unifost.jpeg",
  },
  {
    company: "Frontend Development",
    role: "React / Next.js Developer",
    duration: "Project Work",
    description:
      "Designed and developed dynamic, responsive UI components using React, Tailwind CSS, and Next.js with focus on performance and SEO optimization.",
    image: "/images/unifost.jpeg",
  },
  {
    company: "Backend Development",
    role: "Node.js / Spring Boot",
    duration: "Project Work",
    description:
      "Built REST APIs, handled authentication using JWT, and managed MongoDB database integration for scalable backend systems.",
    image: "/images/unifost.jpeg",
  },
  {
    company: "Database Management",
    role: "MongoDB / MySQL",
    duration: "Hands-on Experience",
    description:
      "Worked with MongoDB Atlas and MySQL for data storage, schema design, and performance optimization in real-world applications.",
    image: "/images/unifost.jpeg",
  },
];

const WorkExperience = () => {
  return (
    <section id="experience" className="relative py-24">
      {/* Glow Effect */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[90vw] sm:w-[760px] md:w-[1000px] h-[280px] sm:h-[380px] md:h-[520px] opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 0%, rgba(168,85,247,0.6) 0%, rgba(126,34,206,0.0) 70%)",
        }}
      />

      <div>
        <h3 className="text-2xl md:text-3xl font-semibold text-white/90 mb-10 text-center">
          My Work Experience
        </h3>

        <ScrollReveal
          stagger={0.15}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {experienceItems.map((item, index) => (
            <article
              key={index}
              className="group relative overflow-hidden rounded-2xl p-6 bg-[#140a26] border border-[#2f1c55] shadow-[0_10px_40px_rgba(113,39,186,0.25)] transition-all duration-300 hover:-translate-y-2 hover:border-[#7c3aed]/60 hover:shadow-[0_20px_60px_rgba(113,39,186,0.40)]"
            >
              {/* Gradient */}
              <div
                className="absolute inset-0 rounded-2xl opacity-70 group-hover:opacity-90 transition-opacity"
                style={{
                  background:
                    "radial-gradient(120% 80% at 80% 10%, rgba(125,58,242,0.35) 0%, rgba(126,58,242,0.15) 25%), rgba(18, 8, 36, 0) 60%",
                }}
              />

              <div className="relative flex gap-5 items-start">
                {/* Image */}
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0">
                  <Image
                    src={item.image}
                    alt={item.company}
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Content */}
                <div>
                  <h4 className="text-lg font-semibold text-white">
                    {item.role}
                  </h4>

                  <p className="text-sm text-purple-400">
                    {item.company}
                  </p>

                  <p className="text-xs text-white/50 mt-1">
                    {item.duration}
                  </p>

                  <p className="mt-3 text-sm text-white/70">
                    {item.description}
                  </p>

                 
                </div>
              </div>
            </article>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
};

export default WorkExperience;