import Link from 'next/link'
import React from 'react'
import { FaDribbble, FaFacebook, FaGithub, FaGoogle, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import ScrollReveal from './ScrollReveal'

const ContactSection = () => {
  return (
    <section id="contact" className='py-24 relative'>
        <ScrollReveal stagger={0.08}>
            <h3 className='text-2xl md:text-3xl font-semibold text-white/90 mb-7'>Contact</h3>
            <p className='text-sm text-white/60 max-w-xl'>I’m currently looking to join a cross-functional team that values improving people’s lives through accessible design, or have a project in mind? Let’s connect.</p>
            <div className='mt-6 text-white/80'>
                <Link href="mailto:brishbhansinghraja@gmail.com" className='hover:text-[#a855f7]'>brishbhansinghraja@gmail.com</Link>
            </div>

            <div className='mt-6 flex items-center gap-4 text-white/80'>
                <Link href="https://www.instagram.com/boby3543/" target="_blank" rel="noopener noreferrer" className='hover:text-[#a855f7]'>
                <FaInstagram className='size-5'/>
                </Link>
                <Link href="https://www.facebook.com/boby.raja.1042" target="_blank" rel="noopener noreferrer" className='hover:text-[#a855f7]'>
                <FaFacebook className='size-5'/>
                </Link>
               
                <Link href="https://www.linkedin.com/in/brishbhan-singh-bhadoriya-6568aa2b1/" target="_blank" rel="noopener noreferrer" className='hover:text-[#a855f7]'>
                <FaLinkedinIn className='size-5'/>
                </Link>
                 <Link href="https://github.com/BrishbhanSinghBhadoriya" target="_blank" rel="noopener noreferrer" className='hover:text-[#a855f7]'>
                <FaGithub className='size-5'/>
                </Link>
            </div>
        </ScrollReveal>
    </section>
  )
}

export default ContactSection