import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import { toast } from "react-toastify";
import { Eye, EyeOff, LogInIcon } from "lucide-react";
import { updateProfile } from "firebase/auth";

const Signup = () => {
  const { createUser, signInWithGoogle } = useContext(AuthContext);
  const navigate = useNavigate();
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const from = location.state?.from?.pathname || "/";
  const validatePassword = (password) => {
    if (password.length < 6) {
      return "Password must be at least 6 characters long.";
    }
    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter.";
    }
    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one lowercase letter.";
    }
    return "";
  };

  const handleCreateUser = (event) => {
    event.preventDefault();

    const displayName = event.target.name.value;
    const photoURL = event.target.photo.value;
    console.log(displayName, photoURL);

    const email = event.target.email.value;
    const password = event.target.password.value;

    const validationError = validatePassword(password);
    if (validationError) {
      setPasswordError(validationError);
      toast.error(validationError);
      return;
    }
    setPasswordError("");

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateProfile(user, { displayName, photoURL })
          .then(() => {
            toast.success("Account created successfully!");
            navigate("/");
          })
          .catch((error) => {
            console.error("Profile update error:", error);
            toast.error("Failed to update profile");
          });
      })
      .catch((error) => {
        console.error("Error creating user:", error);
        toast.error(error.message || "Failed to create account");
      });
  };

  const handleGoogleSignInUser = (event) => {
    event.preventDefault();
    signInWithGoogle()
      .then(() => {
        toast.success("Google Log In Success ✅");
        navigate(from, { replace: true });
      })
      .catch((error) => {
        toast.error("Google Login Error");
        console.log(error);
      });
  };

  return (
    <div className="min-h-screen py-12 flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row-reverse">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-green-500 to-green-700 text-white flex flex-col items-center justify-center p-10">
          <div className="bg-white/20 p-4 rounded-full mb-6">
            <span className="text-4xl">🌿</span>
          </div>
          <h2 className="text-3xl font-bold mb-4">Join Us Today!</h2>
          <p className="text-center text-sm max-w-xs mb-6">
            Create an account and start your journey with us today.
          </p>

          <div className="flex space-x-4 mt-6 text-white text-sm">
            <span>ALREADY USER?</span>
            <Link className="underline text-blue-800" to="/login">
              LOGIN HERE
            </Link>
          </div>
        </div>

        <form
          onSubmit={handleCreateUser}
          className="w-full md:w-1/2 p-10 flex flex-col justify-center"
        >
          <h2 className="text-3xl font-bold text-center text-green-600 mb-4">
            Create Account
          </h2>
          <button
            onClick={handleGoogleSignInUser}
            className="btn bg-base-200 text-black border-[#29fa75] flex items-center gap-2 px-4 py-2 my-4 rounded-full hover:bg-green-400"
          >
            <svg
              aria-label="Google logo"
              width="26"
              height="26"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <g>
                <path d="m0 0H512V512H0" fill="#fff"></path>
                <path
                  fill="#34a853"
                  d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                ></path>
                <path
                  fill="#4285f4"
                  d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                ></path>
                <path
                  fill="#fbbc02"
                  d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                ></path>
                <path
                  fill="#ea4335"
                  d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                ></path>
              </g>
            </svg>
            SignUp with Google
          </button>
          <span className="font-bold text-center text-xl border-b-2 border-b-gray-300 mb-2">
            Or
          </span>
          <p className="text-gray-500 text-center mb-6">
            Fill in your details to get started
          </p>

          <div className="space-y-4">
            <input
              name="name"
              type="text"
              placeholder="Full Name..."
              className="w-full px-4 py-3 bg-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
            <input
              name="photo"
              type="text"
              placeholder="Enter Your Photo URL"
              className="w-full px-4 py-3 bg-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Email..."
              className="w-full px-4 py-3 bg-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <div className="relative">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password..."
                className={`w-full px-4 py-3 bg-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-400 ${
                  passwordError ? "border border-red-500" : ""
                }`}
                required
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3 text-gray-500 cursor-pointer"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </span>
            </div>

            {passwordError && (
              <p className="text-red-500 text-sm ml-2">{passwordError}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full flex justify-center items-center gap-2 bg-green-600 text-white py-3 rounded-full mt-6 font-semibold hover:bg-green-700 transition"
          >
            <LogInIcon></LogInIcon> SignUp
          </button>

          <p className="text-center mt-4 text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-green-600 font-medium hover:underline"
            >
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
