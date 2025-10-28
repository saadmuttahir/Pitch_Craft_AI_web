import { Link, useNavigate } from 'react-router-dom'
import { auth, createUserWithEmailAndPassword } from "../Config/Firebase"
import logo1 from "../assets/logo1.png"
import { useState } from 'react'
import Swal from "sweetalert2"
function SignUp() {

  const navigate = useNavigate()

  const [formData, setformData] = useState({
    username: "",
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    setformData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }


  const SignUpSubmit = async (e) => {
    e.preventDefault();
    const { username, email, password } = formData
    console.log("username = ", username)
    console.log("email = ", email)
    console.log("password = ", password)

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up 
        const user = userCredential.user;
        setformData({ username: "", email: "", password: "" })
        Swal.fire({
          title: "Signed Up Success!",
          icon: "success",
          draggable: true

        });
        setTimeout(() => {
          navigate("/")

        }, 1500);


        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong!",
        });
        // ..
      });
  }




  return (
    <>



      <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-black backdrop-blur-lg">
        <div className=" mx-auto  ">
          <img
            alt="Your Company"
            src={logo1}
            className="mx-auto h-20 w-70 pt-0"
          />
          <h2 className=" mt-3 text-center text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-tr from-violet-500 to-pink-500">Create your account</h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form onSubmit={SignUpSubmit} action="#" method="POST" className="space-y-6" >
            <div>
              <label htmlFor="username" className="block text-sm/6 font-medium text-gray-100">
                User Name
              </label>
              <div className="mt-2">
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={formData.username}
                  onChange={handleChange}
                  autoComplete="username"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>


            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>


            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm/6 font-medium text-gray-100">
                  Password
                </label>
                <div className="text-sm">
                  <a href="#" className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500 hover:from-indigo-500 hover:to-violet-500 transition-all duration-300">
                    Forgot password?
                  </a>
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="current-password"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-gradient-to-tr from-violet-500 to-pink-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500  hover:from-indigo-700 hover:to-violet-5 transition-all duration-300"
              >
                Sign Up
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            Not a member?{' '}
            <Link
              className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500 hover:from-indigo-500 hover:to-violet-500 transition-all duration-300"
              to={`/login`}>
              Already have an Account go to login
            </Link>
          </p>
        </div>
      </div>
    </>
  )
}

export default SignUp