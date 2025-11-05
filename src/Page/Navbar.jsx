import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/image.png'

const Navbar = () => {
  return (
    <>
    <div className=''>
        <div className="flex justify-between py-5 ml-5 sm:ml-10 md:ml-20 lg:ml-30 flex-wrap">
            <h1 className='text-2xl font-bold leading-[180%]'> Tusher</h1>
            <ul className='flex flex-wrap mr-5 sm:mr-10 md:mr-20 lg:mr-30 gap-10 z-10'>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contacts</Link></li>
            </ul>
        </div>
    </div>
    <section>
        <div className='grid grid-cols-2 '>
            <div>
                <p className='text-[#FDC435] ml-5 sm:ml-10 md:ml-20 lg:ml-30 flex-wrap text-2xl font-semibold'>Front-End</p>
                <h1 className='ml-5 py-3 font-bold sm:ml-10 md:ml-20 lg:ml-30 flex-wrap text-5xl'>Hello,  my name <br/>is Md Tusher Biswas</h1>
                <p className='ml-5 sm:ml-10 md:ml-20 lg:ml-30 flex-wrap  py-5 font-semibold'>💻 Frontend Developer | Skilled in HTML, CSS, Tailwind CSS, <br/> JavaScript, React | Focused on Modern Design, Performance & <br/> Accessibility | Ready to Deliver Impactful Web Experiences</p>
                <div className='ml-5 sm:ml-10 md:ml-20 lg:ml-30 flex-wrap  flex gap-5'>
                    <a className='w-30 h-10  text-center flex justify-center bg-[#FDC435] items-center rounded-2xl hover:bg-transparent border border-black' href="#"  > <Link to="/projects">Projects</Link></a>
                    <a className='w-30 h-10 text-center flex justify-center bg-[#FDC435] rounded-2xl items-center hover:bg-transparent border border-black' href="https://www.linkedin.com/in/tusher-biswas-11069b357/" target='blank'>Linkedin</a>
                </div>

            </div>
            <div className="mt-[-40px] sm:mt-[-60px] md:mt-[-90px] ml-5 sm:ml-10 md:ml-20 lg:ml-30">
                <img src={logo} alt="not found" className='w-150'/>
            </div>
        </div>
    </section>
    </>
  )
}

export default Navbar