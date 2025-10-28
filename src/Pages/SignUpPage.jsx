import React from 'react'
import SignUp from '../Components/SignUp'
// import logo1 from "../assets/logo1.png"

function SignUpPage() {
  return (
    <>
      <div className='flex w-full h-screen bg-black justify-center items-center'>
        <div className='w-h  items-center justify-center lg:w-1/2'><SignUp /></div>
        <div className='  hidden relative lg:flex h-full w-1/2 items-center justify-center bg-black'>
         <div className="w-60 h-60 bg-gradient-to-tr from-violet-500 to-pink-500 rounded-full animate-bounce flex
  flex-col items-center justify-center text-center text-white font-semibold p-4 shadow-lg hover:scale-105
  transition-transform duration-300 font-poppins">
    {/* <img src={logo1} alt="not found" className='w-30 mb-4 rounded-full h-6  p-0 text-center flex justify-center rounded/100 bg-pink' /> */}
  
  <p className="text-lg leading-snug text-black ">
    Oh look... 😏<br />another brave soul ready to sign up! ✨
  </p>


          </div>
          <div className='w-full h-1/2 absolute bottom-0 bg-black/0 backdrop-blur-lg' />
        </div>


      </div>
    </>
  )
}

export default SignUpPage