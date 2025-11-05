import React from 'react';
import tusher from '../assets/tusher.jpeg';
import intagram from '../assets/intagram.png';
import linkedin from '../assets/linkedin.png';
import email from '../assets/email.png';

const About = () => {
  return (
    <>  
      <div className='grid grid-cols-1 md:grid-cols-2 py-20'>
          <div className='px-5 sm:px-10 md:px-20 lg:px-32'>
              <h1 className='py-3 font-bold text-5xl'>About Me</h1>
              <p className='py-5 font-semibold'>
                Nisl arcu, scelerisque neque ut. Tincidunt amet, <br/>
                tempor duis tortor neque auctor dis ipsum. Pretium <br/>
                cras amet odio amet eleifend id sed cras sed. Aliquet <br/>
                risus posuere aliquet imperdiet sit.
              </p>
              <div>
                  <button className='w-32 h-10 flex justify-center items-center bg-[#FDC435] rounded-2xl hover:bg-transparent border border-black'>
                    Resume
                  </button>
              </div>
          </div>
          <div className='flex justify-center py-10'>
              <img src={tusher} alt="not found" className='w-60 h-60 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full shadow-2xl' />
          </div>
      </div>
      
      <footer>
          <div className='flex justify-center gap-10 py-5'>
              <img src={intagram} alt="not found" className='w-10 h-10' />
              <img src={linkedin} alt="not found" className='w-10 h-10' />
              <img src={email} alt="not found" className='w-10 h-10' />
          </div>
          <p className='flex justify-center text-sm text-[#828282]' >Madelyn Torff 2021 </p>
      </footer>
    </>
  );
}

export default About;
