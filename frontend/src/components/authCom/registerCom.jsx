import React from "react";
import { Link } from "react-router-dom";

export default function RegisterCom({
  handleSubmit,
  apiError,
  user,
  handleChange,
  error,
  loading,
  handleImageChange,
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 animate-fadeIn">
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8 transition-all duration-500 animate-slideUp"
      >
        {/* Glossy overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

        <div className="relative z-10">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-extrabold text-white drop-shadow-lg">
              Create Account
            </h2>
            <p className="text-purple-200 mt-2 text-sm">
              <hr style={{width: "60%" , marginLeft: "75px"}}></hr>
            </p>
          </div>

          {apiError && (
            <p className="bg-red-500/20 backdrop-blur-sm text-red-200 text-sm p-3 mb-4 border border-red-500/30">
              {apiError}
            </p>
          )}

          {/* Full Name */}
          <div className="mb-5">
            <label className="block text-purple-100 text-sm font-medium mb-2">
              Full Name
            </label>
            <input
              className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.02] transition-all duration-200"
              name="name"
              value={user.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
            {error.name && <p className="text-red-200 text-sm mt-1">{error.name}</p>}
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-purple-100 text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.02] transition-all duration-200"
              name="email"
              value={user.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
            {error.email && <p className="text-red-200 text-sm mt-1">{error.email}</p>}
          </div>

          {/* Password & Confirm Password – side by side */}
          <div className="flex gap-4 mb-5">
            <div className="flex-1">
              <label className="block text-purple-100 text-sm font-medium mb-2">
                Password
              </label>
              <input
                className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.02] transition-all duration-200"
                type="password"
                name="password"
                value={user.password}
                onChange={handleChange}
                placeholder="Enter password"
              />
              {error.password && <p className="text-red-200 text-sm mt-1">{error.password}</p>}
            </div>
            <div className="flex-1">
              <label className="block text-purple-100 text-sm font-medium mb-2">
                Confirm Password
              </label>
              <input
                className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.02] transition-all duration-200"
                type="password"
                name="confirmPassword"
                value={user.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm"
              />
              {error.confirmPassword && <p className="text-red-200 text-sm mt-1">{error.confirmPassword}</p>}
            </div>
          </div>

          {/* Address */}
          <div className="mb-5">
            <label className="block text-purple-100 text-sm font-medium mb-2">
              Address
            </label>
            <input
              className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.02] transition-all duration-200"
              name="address"
              value={user.address}
              onChange={handleChange}
              placeholder="Enter address"
            />
            {error.address && <p className="text-red-200 text-sm mt-1">{error.address}</p>}
          </div>

          {/* Profile Image Upload */}
          <div className="mb-6">
            <label className="block text-purple-100 text-sm font-medium mb-2">
              Profile Image
            </label>
            <input
              className="w-full border border-white/30 bg-white/20 backdrop-blur-sm p-3 text-white file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-purple-500 file:text-white hover:file:bg-purple-600 transition-all"
              type="file"
              onChange={handleImageChange}
            />
            {error.profileImage && <p className="text-red-200 text-sm mt-1">{error.profileImage}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`
              w-full bg-gradient-to-r from-purple-500 to-pink-500
              hover:from-purple-600 hover:to-pink-600
              text-white font-bold py-3
              shadow-lg hover:shadow-purple-500/30
              transition-all duration-300
              ${!loading && "hover:scale-[1.02] active:scale-[0.98]"}
              disabled:opacity-70 disabled:cursor-not-allowed
              flex items-center justify-center gap-2
            `}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Registering...
              </>
            ) : (
              "Register"
            )}
          </button>

          <p className="text-center text-purple-200 text-sm mt-6">
            Already have an account?{" "}
            <Link to="/auth/login" className="text-white font-semibold underline underline-offset-2 hover:text-purple-200 transition-colors">
              Login
            </Link>
          </p>
        </div>
      </form>

      {/* Global animations (copy from your other pages) */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}