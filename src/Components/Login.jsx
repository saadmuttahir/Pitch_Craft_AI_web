import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo1 from "../assets/logo1.png";
import Swal from "sweetalert2"
import { auth, signInWithEmailAndPassword } from "../Config/Firebase"; // ✅ check your Firebase path

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const SubmitLogin = (e) => {
    e.preventDefault();

    const { email, password } = formData;

    // ✅ Variable method instead of try-catch
    const loginPromise = signInWithEmailAndPassword(auth, email, password);

    loginPromise
      .then((userCredential) => {
        const user = userCredential.user;

        Swal.fire({
          title: "Login  Success!",
          icon: "success",
          draggable: true
        });
        setFormData({ email: "", password: "" }); // Clear form
        setTimeout(() => {
          navigate("/")

        }, 1500);

        
      })
      .catch((err) => {
        console.error("Error:", err.message);
        setError("Invalid email or password");
         Swal.fire({
          title: "Login  failed!",
          icon: "error",
          draggable: true
        });
      });
  };

  return (
    <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-black">
      <div className="mx-auto">
        <img alt="Your Company" src={logo1} className="mx-auto h-35 w-70" />
        <h2 className="mt-3 text-center text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-tr from-violet-500 to-pink-500">
          Login your account
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form onSubmit={SubmitLogin} className="space-y-6">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-100"
            >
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
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-none placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-100"
              >
                Password
              </label>
              <div className="text-sm">
                <a
                  href="#"
                  className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500"
                >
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
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-none placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500"
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-center text-sm">{error}</p>
          )}

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-gradient-to-tr from-violet-500 to-pink-500 px-3 py-1.5 text-sm font-semibold text-white hover:opacity-90 transition-all duration-300"
            >
              Login
            </button>
          </div>
        </form>

        {/* Redirect to Signup */}
        <p className="mt-10 text-center text-sm text-gray-400">
          Not a member?{" "}
          <Link
            className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500"
            to="/signup"
          >
            Create new Account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;