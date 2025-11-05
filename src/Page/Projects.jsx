import React, { useRef } from 'react'
import emailjs from "emailjs-com"
import Projectss from "../assets/project.png"
import Project1 from "../assets/Project1.png"
import Project2 from "../assets/Project2.png"
import intaram from "../assets/intagram.png"
import email from "../assets/email.png"
import linkeden from "../assets/linkedin.png"
import footer from "../assets/footer.png"

const Projects = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "YOUR_SERVICE_ID",     // EmailJS থেকে কপি করবে
      "YOUR_TEMPLATE_ID",    // EmailJS থেকে কপি করবে
      form.current,
      "YOUR_PUBLIC_KEY"      // EmailJS থেকে কপি করবে
    ).then(
      (result) => {
        console.log(result.text);
        alert("✅ Message sent successfully!");
      },
      (error) => {
        console.log(error.text);
        alert("❌ Failed to send message.");
      }
    );
  };

  return (
    <>
    {/* Projects Section */}
    <section>
      <h1 className="flex justify-center font-bold text-3xl sm:text-4xl md:text-5xl py-10 sm:py-16 md:py-20">
        Projects
      </h1>

      {/* Project 1 */}
      <div className="bg-[#ffff] flex justify-center shadow-2xl gap-10 flex-wrap">
        <div>
          <h1 className="flex text-4xl font-bold text-center items-center mt-30">Project Name</h1>
          <p className="text-sm py-5 text-[#828282]">
            I created this personal project in order to show <br /> how to create an interface in Figma using a <br /> portfolio as an example.
          </p>
          <button className="border border-black w-30 h-10 rounded-3xl">View Project</button>
        </div>
        <div className="flex-wrap">
          <img src={Projectss} alt="not found" className="w-100 h-100 rounded-[50px]" />
        </div>
      </div>

      {/* Project 2 */}
      <div className="bg-[#ffff] flex justify-center shadow-2xl gap-10 flex-wrap py-10">
        <div>
          <img src={Project1} alt="not found" className="w-100 h-100 rounded-[50px]" />
        </div>
        <div>
          <h1 className="flex text-4xl font-bold text-center items-center mt-30">Project Name</h1>
          <p className="text-sm py-5 text-[#828282]">
            I created this personal project in order to show <br /> how to create an interface in Figma using a <br /> portfolio as an example.
          </p>
          <button className="border border-black w-30 h-10 rounded-3xl">View Project</button>
        </div>
      </div>

      {/* Project 3 */}
      <div className="bg-[#ffff] flex justify-center shadow-2xl gap-10 flex-wrap py-5">
        <div>
          <h1 className="flex text-4xl font-bold text-center items-center mt-30">Project Name</h1>
          <p className="text-sm py-5 text-[#828282]">
            I created this personal project in order to show <br /> how to create an interface in Figma using a <br /> portfolio as an example.
          </p>
          <button className="border border-black w-30 h-10 rounded-3xl">View Project</button>
        </div>
        <div className="flex-wrap">
          <img src={Project2} alt="not found" className="w-100 h-100 rounded-[50px]" />
        </div>
      </div>
    </section>

    {/* Contact Section */}
    <section className="px-4 sm:px-6 md:px-10">
      <h1 className="flex justify-center font-bold text-3xl sm:text-4xl md:text-5xl py-10 sm:py-16 md:py-20">
        Send Me Your Project
      </h1>

      <div className="w-full flex justify-center items-center">
        <form
          ref={form}
          onSubmit={sendEmail}
          className="shadow-2xl py-10 px-6 w-full max-w-md bg-white rounded-2xl"
        >
          <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
            <label className="text-xl sm:text-2xl font-semibold">Name</label>
            <input
              type="text"
              name="name"
              className="border border-black w-full sm:w-1/2 p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 items-center py-5">
            <label className="text-xl sm:text-2xl font-semibold">Email</label>
            <input
              type="email"
              name="email"
              className="border border-black w-full sm:w-1/2 p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your Email"
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
            <label className="text-xl sm:text-2xl font-semibold">Message</label>
            <textarea
              name="message"
              className="border border-black w-full sm:w-1/2 p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Write your message..."
              required
            ></textarea>
          </div>

          <div className="flex flex-wrap justify-center py-10">
            <button
              type="submit"
              className="border border-black w-30 h-10 rounded-3xl bg-red-500 text-white hover:bg-transparent hover:text-black"
            >
              Send Me
            </button>
          </div>
        </form>
      </div>
    </section>
    <footer>
      <div className='flex gap-5 justify-center mt-30'>
        <img src={intaram} alt="not found " className='w-10 h-10' />
        <img src={email} alt="not found" className='w-10 h-10'/>
        <img src={linkeden} alt="not found" className='w-10 h-10'/>
      </div>
        <div className='flex justify-center'>
         <p className='text-sm py-10'>Madelyn Torff 2021 </p>
       </div>
      <img src={footer} alt="not found" />
    </footer>
    </>
  )
}

export default Projects
