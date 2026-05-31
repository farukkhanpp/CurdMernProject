import React from "react";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 px-4 animate-fadeIn">
      <div className="relative w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/20 shadow-2xl p-8 transition-all duration-500 animate-floatIn">
        {/* Inner soft glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />

        <div className="relative z-10 text-center">
          {/* Floating error icon */}
          <div className="flex justify-center mb-6 animate-float">
            <div className="w-32 h-32 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-lg">
              <svg
                className="w-16 h-16 text-white/90"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
          </div>

          <h1 className="text-5xl font-black text-white drop-shadow-lg mb-2 tracking-tight">
            401
          </h1>
          <h2 className="text-2xl font-semibold text-white/90 mb-2">Unauthorized Access</h2>
          <p className="text-purple-200 text-lg mb-8">
            Please login first to access this page.
          </p>

          <Link to="/auth/login">
            <button
              className="
                group
                relative
                w-full
                bg-white/10
                backdrop-blur-md
                border
                border-white/30
                hover:border-purple-400/60
                text-white
                font-medium
                py-3
                px-6
                transition-all
                duration-300
                hover:bg-white/20
                hover:scale-[1.02]
                active:scale-[0.98]
                overflow-hidden
              "
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Go to Login
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes floatIn {
          0% {
            opacity: 0;
            transform: scale(0.95) translateY(20px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.7s ease-out;
        }
        .animate-floatIn {
          animation: floatIn 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1);
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default ErrorPage;