import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../../../../api/axios";
import Swal from "sweetalert2";

const ProductUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState({
    title: "",
    subtitle: "",
    content: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // FETCH SINGLE POST DETAILS
  const fetchPostDetails = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axiosInstance.get(`/api/post/${id}`, {
        headers: { "x-access-token": token },
      });
      if (res.data.status) {
        setData({
          title: res.data.data.title || "",
          subtitle: res.data.data.subtitle || "",
          content: res.data.data.content || "",
        });
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "Error",
        text: error.response?.data?.message || "Unable to fetch details",
        icon: "error",
        background: "rgba(30, 30, 40, 0.85)",
        customClass: { popup: "swal-glass" },
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPostDetails();
  }, [id]);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axiosInstance.put(`/api/post/update/${id}`, data, {
        headers: { "x-access-token": token },
      });
      if (res.data.status) {
        await Swal.fire({
          title: "Updated!",
          text: "Post Updated Successfully",
          icon: "success",
          background: "rgba(30, 30, 40, 0.85)",
          customClass: { popup: "swal-glass" },
          timer: 1500,
          showConfirmButton: false,
        });
        navigate("/product/list");
      }
    } catch (error) {
      console.log(error);
      setError(error.response?.data?.message || "Update Failed");
      Swal.fire({
        title: "Oops",
        text: "Something went wrong",
        icon: "error",
        background: "rgba(30, 30, 40, 0.85)",
        customClass: { popup: "swal-glass" },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 px-4 py-10 animate-fadeIn">
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8 transition-all duration-500 animate-slideUp"
      >
        {/* Glossy overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

        <div className="relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-white drop-shadow-lg">
              Update Post
            </h1>
            <p className="text-purple-200 mt-2">Edit your post information</p>
          </div>

          {error && (
            <div className="bg-red-500/20 backdrop-blur-sm text-red-200 p-3 mb-5 border border-red-500/30">
              {error}
            </div>
          )}

          {/* Title */}
          <div className="mb-5">
            <label className="block text-purple-100 text-sm font-medium mb-2">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={data.title}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.02] transition-all duration-200"
            />
          </div>

          {/* Subtitle */}
          <div className="mb-5">
            <label className="block text-purple-100 text-sm font-medium mb-2">
              Subtitle
            </label>
            <input
              type="text"
              name="subtitle"
              value={data.subtitle}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.02] transition-all duration-200"
            />
          </div>

          {/* Content */}
          <div className="mb-6">
            <label className="block text-purple-100 text-sm font-medium mb-2">
              Content
            </label>
            <textarea
              name="content"
              rows="6"
              value={data.content}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.02] transition-all duration-200 resize-none"
            />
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
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Updating...
              </>
            ) : (
              "Update Post"
            )}
          </button>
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
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.5s ease-out;
        }
        .swal-glass {
          background: rgba(30, 30, 40, 0.85) !important;
          backdrop-filter: blur(10px) !important;
          border: 1px solid rgba(255, 255, 255, 0.2) !important;
          border-radius: 1rem !important;
          box-shadow: 0 25px 40px rgba(0, 0, 0, 0.3) !important;
        }
        .swal-glass .swal2-title,
        .swal-glass .swal2-html-container {
          color: white !important;
        }
        .swal-glass .swal2-confirm {
          background: linear-gradient(135deg, #a855f7, #ec4899) !important;
          border: none !important;
        }
        .swal-glass .swal2-timer-progress-bar {
          background: linear-gradient(90deg, #a855f7, #ec4899) !important;
        }
      `}</style>
    </div>
  );
};

export default ProductUpdate;