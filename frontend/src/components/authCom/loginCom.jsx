import React from "react";
import { Link } from "react-router-dom";

export const LoginCom = ({
  handleSubmit,
  apiError,
  user,
  handleChange,
  error,
  loading,
}) => {
  return (
    <div className="w-full max-w-md animate-slideUp">
      <form
        onSubmit={handleSubmit}
        className="relative bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20 transition-all duration-500"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl pointer-events-none" />

        <div className="relative z-10">
          <h2 className="text-4xl font-extrabold text-center text-white drop-shadow-lg mb-8">
            Login
          </h2>

          <div className="mb-4">
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              placeholder="Email address"
              className="w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.02] transition-all duration-200"
            />
            {error.email && (
              <p className="text-red-200 text-sm mt-1 ml-2 animate-fadeInUp">
                {error.email}
              </p>
            )}
          </div>

          <div className="mb-2">
            <input
              type="password"
              name="password"
              value={user.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.02] transition-all duration-200"
            />
            {error.password && (
              <p className="text-red-200 text-sm mt-1 ml-2 animate-fadeInUp">
                {error.password}
              </p>
            )}
          </div>

          <div className="text-right mb-6">
            <Link
              to="/forget-password"
              className="text-purple-200 hover:text-white text-sm font-medium transition-colors duration-200 underline-offset-2 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`
              w-full bg-gradient-to-r from-purple-500 to-pink-500
              hover:from-purple-600 hover:to-pink-600
              text-white font-bold py-3 rounded-xl
              shadow-lg hover:shadow-purple-500/30
              transition-all duration-300
              ${!loading && "hover:scale-[1.02] active:scale-[0.98]"}
              disabled:opacity-70 disabled:cursor-not-allowed
              flex items-center justify-center gap-2
            `}
          >
            {loading ? (
              <>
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
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>

          {apiError && (
            <p className="text-red-200 bg-red-500/20 backdrop-blur-sm py-2 rounded-lg text-sm text-center mt-4 animate-fadeInUp">
              {apiError}
            </p>
          )}

          <p className="text-center text-purple-200 text-sm mt-6">
            Don't have an account?{" "}
            <Link
              to="/auth/register"
              className="text-white font-semibold underline underline-offset-2 hover:text-purple-200 transition-colors"
            >
              Register
            </Link>
          </p>
        </div>
      </form>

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
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(-8px);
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
        .animate-fadeInUp {
          animation: fadeInUp 0.3s ease-out;
        }

        /* Glass style for SweetAlert2 */
        .swal-glass {
          background: rgba(30, 30, 40, 0.85) !important;
          backdrop-filter: blur(10px) !important;
          border-radius: 1.5rem !important;
          border: 1px solid rgba(255, 255, 255, 0.2) !important;
          box-shadow: 0 25px 40px rgba(0, 0, 0, 0.3) !important;
        }
        .swal-glass .swal2-title,
        .swal-glass .swal2-html-container {
          color: white !important;
        }
        .swal-glass .swal2-confirm {
          background: linear-gradient(135deg, #a855f7, #ec4899) !important;
          border: none !important;
          box-shadow: 0 4px 12px rgba(168, 85, 247, 0.4) !important;
        }
        .swal-glass .swal2-timer-progress-bar {
          background: linear-gradient(90deg, #a855f7, #ec4899) !important;
        }
      `}</style>
    </div>
  );
};