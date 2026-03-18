import Image from 'next/image'
import React from 'react'
import ScrollReveal from './ScrollReveal'

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: "UNIFOST",
      subtitle: "Featured Project",
      description: "UNIFOST is a comprehensive EdTech platform designed to empower students across India with detailed information about online universities, degree programs, and admission processes. Built using Next.js and React with Tailwind CSS, the platform delivers lightning-fast performance with seamless responsiveness across all devices.",
      link: "https://unifostedu.com",
      image: "/images/unifostedu.com.png",
      features: ["Database of online universities", "Real-time admission tracking", "Program comparisons", "University accreditation verification"],
      reverse: false
    },
    {
      id: 2,
      title: "Degree Admission Online",
      subtitle: "EdTech Platform",
      description: "A specialized platform focused on streamlining the online degree admission process. This platform connects students with reputable online universities, providing comprehensive information about admission requirements, eligibility criteria, application procedures, and program details.",
      link: "https://degree-admission.online",
      image: "/images/degree-admission.online.jpeg",
      features: ["Admission requirements", "Eligibility checker", "University directory", "Application tracking"],
      reverse: true
    },
    {
      id: 3,
      title: "Degree University Online",
      subtitle: "Featured Project",
      description: "Dedicated to bridging students with quality university degree programs available online. This platform aggregates programs from accredited universities, offering detailed course descriptions, faculty information, program outcomes, and student placement statistics.",
      link: "https://degreeuniversity.online",
      image: "/images/degreeuniversity.online.jpeg",
      features: ["Course descriptions", "Faculty information", "Program outcomes", "Placement statistics"],
      reverse: false
    },
    {
      id: 4,
      title: "Online Admission Online",
      subtitle: "Admission Portal",
      description: "A comprehensive admission portal designed for students seeking online education opportunities. The platform features an extensive directory of online degree programs, real-time application status tracking, eligibility checkers, and direct communication channels with university admission offices.",
      link: "https://onlineadmission.online",
      image: "/images/onlineadmission.online.jpeg",
      features: ["Program directory", "Application tracking", "Eligibility assessment", "University communication"],
      reverse: true
    },
    {
      id: 5,
      title: "Online University Admission Online",
      subtitle: "Featured Project",
      description: "Specifically tailored for students interested in pursuing degrees from online universities. This platform provides comprehensive information about top-ranked online universities, admission procedures, scholarship opportunities, career outcomes, and alumni success stories.",
      link: "https://onlineuniversityadmission.online",
      image: "/images/onlineuniversityadmission.online.jpeg",
      features: ["University rankings", "Scholarship info", "Career outcomes", "Alumni testimonials"],
      reverse: false
    },
    {
      id: 6,
      title: "University Degree Admission Online",
      subtitle: "Educational Platform",
      description: "A focused platform connecting students with university degree programs available online. Features include program filtering by specialization, university rankings, tuition fee comparisons, application deadlines, and direct admission counseling services.",
      link: "https://universitydegreeadmission.online",
      image: "/images/universitydegreeadmission.online.jpeg",
      features: ["Program filtering", "Fee comparisons", "Deadline tracking", "Counseling services"],
      reverse: true
    },
    {
      id: 7,
      title: "Admission Online Online",
      subtitle: "Featured Project",
      description: "A user-friendly admission platform providing comprehensive information about online learning opportunities. The platform simplifies the admission journey with step-by-step guidance, FAQ sections, university comparisons, and instant eligibility assessment tools.",
      link: "https://admissiononline.online",
      image: "/images/admissiononline.online.jpeg",
      features: ["Step-by-step guidance", "FAQ sections", "University comparisons", "Eligibility tools"],
      reverse: false
    }
  ]

  return (
    <section id="projects" className='relative py-28 space-y-24'>
        {projects.map((project) => (
          <div key={project.id}>
            <div className='pointer-events-none absolute right-0 left-1/3 top-8 -z-10 h-[420px] opacity-40 blur-3xl'
            style={{
                background: 'radial-gradient(60% 60% at 60% 40%, rgba(125, 58, 242, 0.65) 0%, rgba(18, 8, 36, 0) 70%)',
            }}
            />
            <ScrollReveal stagger={project.reverse ? 0.14 : 0.12} delay={project.reverse ? 0.8 : 0} className={`grid grid-cols-1 md:grid-cols-2 items-center ${project.reverse ? 'md:gap-8' : ''}`}>
                <div className={`relative z-10 ${project.reverse ? 'md:order-2' : ''}`}>
                    {/* heading */}
                    <div className={`mb-12 ${project.reverse ? 'text-right' : ''}`}>
                        <p className='text-xs text-[#a48cc9]'>{project.subtitle}</p>
                        <h3 className='text-2xl md:text-3xl font-semibold text-white/90'>{project.title}</h3>
                    </div>

                    {/* description */}
                    <div className={`relative z-20 max-w-5xl rounded-2xl p-6 bg-white/6 backdrop-blur-sm border border-white/10 shadow-[0_6px_50px_rgba(126,34,206,0.25)] ${project.reverse ? 'md:-ml-24 md:-mt-6' : 'md:-mr-24 md:-mt-6'}`}>
                        <p className='text-sm text-white/75 mb-4'>{project.description}</p>
                        
                        <div className='mb-4'>
                          <p className='text-xs text-[#a48cc9] font-semibold mb-2'>Key Features:</p>
                          <ul className='text-xs text-white/60 space-y-1'>
                            {project.features.map((feature) => (
                              <li key={feature}>✓ {feature}</li>
                            ))}
                          </ul>
                        </div>

                        <a 
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-purple-400 font-semibold hover:text-purple-300 transition-colors text-sm"
                        >
                          Visit Project →
                        </a>
                        
                        <div className="pointer-events-none absolute -inset-px rounded-[14px] opacity-60"
                        style={{
                            background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.35), rgba(168, 85, 247, 0.05))',
                        }}
                        />
                    </div>
                    <div className={`mt-6 ml-2 flex ${project.reverse ? 'justify-end' : 'justify-start'} space-x-3 text-white/60`}>
                        <span>*</span>
                        <span>*</span>
                    </div>
                </div>

                {/* project image */}
                <div className={project.reverse ? 'relative md:order-1' : ''}>
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      <div tabIndex={0} className='group cursor-pointer rounded-2xl overflow-hidden bg-[#0f061c] border border-[#2f1c55] shadow-[0_0_90px_rgba(168, 85, 247, 0.28)] transition-transform duration-300 hover:-translate-y-1 focus:-translate-y-1'>
                          <div className={`overflow-hidden ${project.reverse ? 'md:h-[360px] h-[250px]' : 'h-[360px]'}`}>
                              <Image 
                                src={project.image} 
                                alt={project.title} 
                                width={582} 
                                height={640} 
                                className='w-full h-auto transition-transform duration-3500 ease-linear group-hover:-translate-y-[55%] group-active:-translate-y-[55%] group-focus:-translate-y-[55%]'
                              />
                          </div>
                      </div>
                    </a>
                </div>
            </ScrollReveal>
        </div>
        ))}
    </section>
  )
}

export default ProjectsSection
