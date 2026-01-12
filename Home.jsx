import React from 'react'
import Navbar from './component/Navbar'
import Footer from './component/Footer'

function Home() {
  return (
    <div>
        <Navbar/>

        <div className="bg-[#11071f] w-100% h-screen lg:flex p-10 justify-center items-center ">
            <div className=" text-[12px]  ">
                <img className='lg:h-70 h-45  hover:shadow-2xl hover:shadow-white transition-shadow duration-300' src="mm.webp" alt="" />
                <img className='lg:h-30  h-15  absolute bottom-90 right-45 lg:bottom-80 lg:right-180 ' src="Arrow.png" alt="" />
                <h1 className='lg:text-2xl  text-white absolute bottom-98 right-15 lg:bottom-97 lg:right-120'>Hello! I Am <span className='text-[#7127BA]'>Vedant Patel</span></h1>
            </div>


            <div className="text-cyan-100 flex flex-col justify-center">
                <h1>A Frontend Devloper </h1>
                <h1 className='text-5xl'>I flex with <br /> <span className='text-[#7127BA]'>Flexbox...</span></h1>
                <h1>I make things look good until someone finds a bug</h1>
            </div>

          

        </div>

        <div className="bg-[#11071f] h-100% w-100% flex flex-col items-center gap-8 text-center ">
          <div className="">
            <h1 className='text-white text-3xl lg:text-4xl'>I'm a Frontend Devloper.</h1>
            <p className='text-white'>I Completed My 3 Month Internship at <span className='text-[#7127BA]'>MSP IT CONCEPT, </span></p>
          </div>
          <div className="flex justify-center">
            <p className='text-white text-center text-[15px]  lg:text-[18px] '>Enthusiastic and detail-oriented FrontEnd Devloper Developer with hands-on experience gained during a 3-month internship at MSP IT Concept. <br /> i Have Good knowldege of HTML,CSS,JAVASCRIPT,TAILWIND,REACT,WORDPRESS.... </p>
          </div>
        </div>

        
        <div className="bg-[#11071f] h-100% w-100%">
           <div className="flex flex-col items-center p-20">
            <h1 className='text-3xl text-white'>I'm currently looking to join a <span className='text-2xl text-[#7127BA]' >Web Devlopment </span>team...</h1>
            <p className='text-white'>Designing the web so everyone can use it...</p>
           </div>

           <div className=" grid grid-cols-7 ml-5 gap-2 justify-center items-center ">
             <img className='lg:h-15 lg:w-25  h-10' src="im6.png" alt="" />
            <img className='lg:h-15 h-10 w-7 lg:w-12'  src="im2-removebg-preview.png" alt="" />
            <img className='lg:h-15 lg:w-15 h-10 w-12'  src="im3.webp" alt="" />
            <img className='lg:h-15  w-18'  src="im5-removebg-preview.png" alt="" />
            <img className='lg:h-12 w-12'  src="im8.png" alt="" />
            <img className='lg:h-12 h-9 lg:w-10 w-8'  src="C_Logo.png" alt="" />
            <img className='lg:h-15 w-15'  src="im7.png" alt="" />


           </div>


           <div className="">
            <div className="flex flex-col items-center justify-center gap-3 mt-10">
                <h1 className='text-3xl text-white'>Work Experience</h1>
                <p className='bg-amber-50 h-1 w-40' ></p>
            </div>
               

           <div className="grid lg:grid-cols-2 gap-7 p-12  ">

            <div className=" p-5 border-t-5 border-[#9524FD] hover:shadow-xl  hover:shadow-white transition-shadow duration-500  rounded-2xl  bg-[linear-gradient(90deg,#130428_7%,#251043_34%,#38126D_57%,#261045_85%,#190634_100%)]">
                <div className="">
                <div className="">
                    <img className='h-15' src="MSP-Logo.svg" alt="" />
                </div>
                <div className="text-white ">
                    <h1>MERN Stack Developer Intern</h1>
                    <p>MSP IT Concept — (3-Month Internship)</p>
                    <p>Date:September 2025 – December 2025</p>
                </div>
                </div>

               
            </div>

              <div className=" p-5 border-t-5 border-[#9524FD] rounded-2xl hover:shadow-xl  hover:shadow-white transition-shadow duration-500   bg-[linear-gradient(90deg,#130428_7%,#251043_34%,#38126D_57%,#261045_85%,#190634_100%)]">
                <div className="flex flex-col justify-center gap-3 mt-5 ">
                <div className="">
                    <img className='h-7' src="Digitalzoop-Logo.svg" alt="" />
                </div>
                <div className="text-white ">
                    <h1>WordPress Developer Intern</h1>
                    <p>Digital Zoop — (3-Month Internship)</p>
                    <p>Date:August 2024 – October 2024</p>
                </div>
                </div>

               
            </div>
            </div>

           <div className="  lg:flex  justify-center p-20 gap-4 ">

            <div className=" flex-col gap-2">
              <h1 className=' text-[18px] text-[#9857D3]'>Featured  Project</h1>
              <h1 className='text-white text-4xl'>Project:1</h1>
              <div className="bg-[#4a3668] rounded-2xl p-2">
              <p className='text-white'>I created a responsive travel website using HTML, CSS, and JavaScript. <br /> The website is designed to showcase travel destinations and provide users with an engaging and user-friendly experience.</p>
              </div>
            </div>

            <div className="">
                <img className='lg:h-70 lg:w-200 h-50 rounded-2xl mt-2' src="ss.png" alt="" />
            </div>
           </div>

           
           <div className="  lg:flex  justify-center p-20 gap-4 ">

            <div className="">
                <img className='lg:h-70 lg:w-200 h-60 w-100 rounded-2xl mt-2' src="ss2.png" alt="" />
            </div>

            <div className=" flex-col gap-2">
              <h1 className=' text-[18px] text-[#9857D3]'>Featured  Project</h1>
              <h1 className='text-white text-4xl'>Project:2</h1>
              <div className="bg-[#4a3668] rounded-2xl p-2">
              <p className='text-white'>I created a responsive travel website using HTML, CSS, and JavaScript. <br /> The website is designed to showcase travel destinations and provide users with an engaging and user-friendly experience.</p>
              </div>
            </div>

            
           </div>


           </div>



        </div>
 
      
      <Footer/>
    </div>
  )
}

export default Home