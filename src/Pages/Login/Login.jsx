import React, { useContext, useRef, useState } from "react";
import { FaUserCheck } from "react-icons/fa";
import { Eye, EyeOff, LogInIcon } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../../Context/AuthContext";

const Login = () => {
  const { signInUser, signInWithGoogle } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";
  const emailRef = useRef();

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

  const handleLogInUser = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;

    const validationError = validatePassword(password);
    if (validationError) {
      setPasswordError(validationError);
      toast.error(validationError);
      return;
    }
    setPasswordError("");
    signInUser(email, password)
      .then(() => {
        toast.success("Log In Success ✅");
        navigate(from, { replace: true });
      })
      .catch((error) => {
        toast.error("Login Error: " + error.message);
      });
  };

  const handleGoogleSignInUser = () => {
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
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        {/* Left Section */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-green-500 to-green-700 text-white flex flex-col items-center justify-center p-10">
          <div className="bg-white/20 p-4 rounded-full mb-6">
            <FaUserCheck className="text-5xl" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Welcome Back!</h2>
          <p className="text-center text-sm max-w-xs mb-6">
            To stay connected with us, please log in with your personal info.
          </p>

          <button
            onClick={handleGoogleSignInUser}
            className="btn bg-white text-black border-[#e5e5e5] flex items-center gap-2 px-4 py-2 rounded-full"
          >
            <svg
              aria-label="Google logo"
              width="16"
              height="16"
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
            Login with Google
          </button>
        </div>

        <form
          onSubmit={handleLogInUser}
          className="w-full md:w-1/2 p-10 flex flex-col justify-center"
        >
          <h2 className="text-3xl font-bold text-center text-green-600 mb-4">
            Welcome
          </h2>
          <p className="text-gray-500 text-center mb-6">
            Login into your account to continue
          </p>

          <div className="space-y-4">
            <input
              ref={emailRef}
              name="email"
              type="email"
              placeholder=" Enter Email..."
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

          <div className="text-right mt-2">
            <div className="text-right mt-2">
              <button
                type="button"
                onClick={() => {
                  const emailValue = emailRef.current?.value || "";
                  navigate("/forgot-password", {
                    state: { email: emailValue },
                  });
                }}
                className="text-green-600 text-sm hover:underline"
              >
                Forgot your password?
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-full mt-6 font-semibold flex justify-center items-center gap-2 hover:bg-green-700 transition"
          >
            <LogInIcon></LogInIcon> LOG IN
          </button>

          <p className="text-center mt-4 text-sm">
            Don't have an account?{" "}
            <Link
              className="text-green-600 font-medium hover:underline"
              to="/signup"
            >
              Signup
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
