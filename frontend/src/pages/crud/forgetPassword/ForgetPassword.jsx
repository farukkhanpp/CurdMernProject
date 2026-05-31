import React, { useState } from "react";
import axiosInstance from "../../../../api/axios";
import endPoints from "../../../../api/endpoints";
import Swal from "sweetalert2";
import "./ForgotPassword.css";   // 3D animated styles

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  // Basic email validation
  const isEmailValid = (email) => {
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailTouched(true);

    if (!email.trim()) {
      Swal.fire({
        title: "Missing Email",
        text: "Please enter your email address.",
        icon: "warning",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    if (!isEmailValid(email)) {
      Swal.fire({
        title: "Invalid Email",
        text: "Please enter a valid email address (e.g., name@example.com).",
        icon: "warning",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    try {
      setLoading(true);

      const res = await axiosInstance.post(endPoints.auth.forgetPassword, {
        email: email.trim().toLowerCase(),
      });

      console.log("Full response:", res);

      if (res.data?.status === true || res.data?.success === true) {
        Swal.fire({
          title: "Reset Link Sent",
          text: res.data?.message || "Check your email for the password reset link.",
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        setEmail("");
        setEmailTouched(false);
      } else {
        throw new Error(res.data?.message || "Request failed. Please try again.");
      }
    } catch (error) {
      console.error("Forgot password error:", error);

      let errorMessage = "Something went wrong. Please try again later.";

      if (error.response) {
        console.error("Error response data:", error.response.data);
        console.error("Error status:", error.response.status);

        const serverMessage = error.response.data?.message;
        const status = error.response.status;

        if (status === 404) {
          errorMessage = "Password reset endpoint not found. Please contact support.";
        } else if (status === 422 || status === 400) {
          errorMessage = serverMessage || "Invalid email address or request format.";
        } else if (status === 429) {
          errorMessage = "Too many requests. Please wait a few minutes before trying again.";
        } else if (status >= 500) {
          errorMessage = "Server error. Please try again later.";
        } else if (serverMessage) {
          errorMessage = serverMessage;
        }
      } else if (error.request) {
        errorMessage = "Unable to connect to server. Please check your internet connection.";
      } else if (error.message) {
        errorMessage = error.message;
      }

      Swal.fire({
        title: "Error",
        text: errorMessage,
        icon: "error",
        confirmButtonColor: "#d33",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-container">
      <form onSubmit={handleSubmit} className="forgot-card">
        <h1>Forgot Password</h1>
        <p className="forgot-subtitle">
          Enter your email and we'll send you a reset link
        </p>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setEmailTouched(true)}
            disabled={loading}
            required
          />
          {emailTouched && !isEmailValid(email) && email !== "" && (
            <p className="error-text">Please enter a valid email.</p>
          )}
        </div>

        <button type="submit" disabled={loading} className="btn-3d">
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Sending...
            </span>
          ) : (
            "Send Reset Link"
          )}
        </button>

        <div className="back-link">
          <a href="/auth/login">← Back to Login</a>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;