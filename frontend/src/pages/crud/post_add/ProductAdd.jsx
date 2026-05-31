import React from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { ProductValidator } from "../../../validators/postValidator";
import { useForm } from "react-hook-form";
import useAddPost from "../../../../customHooks/crud/useAddPost";
import endPoints from "../../../../api/endpoints";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const ProductAdd = () => {
  const { addPost, loading, error } = useAddPost();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(ProductValidator),
  });
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const res = await addPost(data);
    if (res?.status) {
      await Swal.fire({
        title: "Success!",
        text: "Post Created Successfully",
        icon: "success",
        confirmButtonText: "OK",
        background: "rgba(30, 30, 40, 0.85)",
        customClass: { popup: "swal-glass" },
      });
      navigate("/product/list");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 px-4 py-10 animate-fadeIn">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="relative w-full max-w-2xl bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 transition-all duration-500 animate-slideUp"
      >
        {/* Glossy overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl pointer-events-none" />

        <div className="relative z-10">
          {/* Heading */}
          <div className="text-center mb-8">
            <h2 className="text-4xl font-extrabold text-white drop-shadow-lg">
              Create New Post
            </h2>
            <p className="text-purple-200 mt-2 text-sm">
              Share your thoughts with the community
            </p>
          </div>

          {/* Title */}
          <div className="mb-5">
            <label className="block text-purple-100 text-sm font-medium mb-2">
              Post Title
            </label>
            <input
              {...register("title")}
              type="text"
              placeholder="Enter post title"
              className="w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.02] transition-all duration-200"
            />
            {errors?.title?.message && (
              <span className="text-red-200 text-sm mt-1 block">
                {errors.title.message}
              </span>
            )}
          </div>

          {/* Subtitle */}
          <div className="mb-5">
            <label className="block text-purple-100 text-sm font-medium mb-2">
              Subtitle
            </label>
            <input
              {...register("subtitle")}
              type="text"
              placeholder="Enter subtitle"
              className="w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.02] transition-all duration-200"
            />
            {errors?.subtitle?.message && (
              <span className="text-red-200 text-sm mt-1 block">
                {errors.subtitle.message}
              </span>
            )}
          </div>

          {/* Content */}
          <div className="mb-6">
            <label className="block text-purple-100 text-sm font-medium mb-2">
              Content
            </label>
            <textarea
              {...register("content")}
              rows="6"
              placeholder="Write your content..."
              className="w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.02] transition-all duration-200 resize-none"
            />
            {errors?.content?.message && (
              <span className="text-red-200 text-sm mt-1 block">
                {errors.content.message}
              </span>
            )}
          </div>

          {/* Submit Button */}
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
                Submitting...
              </>
            ) : (
              "Submit Post"
            )}
          </button>

          {/* API Error (if any) */}
          {error && (
            <p className="text-red-200 bg-red-500/20 backdrop-blur-sm py-2 rounded-lg text-sm text-center mt-4 animate-fadeInUp">
              {error}
            </p>
          )}
        </div>
      </form>

      {/* Global animations & glass Swal styles */}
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

export default ProductAdd;