import React, { useContext, useEffect, useRef } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { toast } from "react-toastify";
import { useLocation, Link } from "react-router";
import { AuthContext } from "../../Context/AuthContext";

const ForgotPassword = () => {
  const { auth } = useContext(AuthContext);
  const emailRef = useRef();
  const location = useLocation();

  const emailFromLogin = location.state?.email || "";

  useEffect(() => {
    if (emailFromLogin && emailRef.current) {
      emailRef.current.value = emailFromLogin;
    }
  }, [emailFromLogin]);

  const handleForgotPassword = (e) => {
    e.preventDefault();
    const email = emailRef.current?.value;

    if (!email) {
      toast.error("Please enter your email first!");
      return;
    }

    sendPasswordResetEmail(auth, email)
      .then(() => {
        toast.success("✅ Reset link sent! Check your Gmail inbox.");
        setTimeout(() => {
          window.open("https://mail.google.com", "_blank");
        }, 1000);
      })
      .catch((error) => {
        console.error(error.code, error.message);
        toast.error("Error: " + error.message);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-green-600 mb-6">
          Forgot Password
        </h2>
        <p className="text-gray-600 text-center mb-4">
          Enter your email address to reset your password.
        </p>

        <form onSubmit={handleForgotPassword} className="space-y-4">
          <input
            ref={emailRef}
            type="email"
            placeholder="Enter your email..."
            className="w-full px-4 py-3 bg-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-full font-semibold hover:bg-green-700 transition"
          >
            Send Reset Link
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          <Link to="/login" className="text-green-600 hover:underline">
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
