import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../../../../api/axios";
import Swal from "sweetalert2";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch Single Post
  const fetchPost = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axiosInstance.get(`/api/post/${id}`, {
        headers: { "x-access-token": token },
      });
      if (res.data.status) {
        setPost(res.data.data);
      }
    } catch (error) {
      console.log(error);
      setError(error.response?.data?.message || "Failed to fetch post");
      Swal.fire({
        title: "Error!",
        text: "Unable to load post details",
        icon: "error",
        background: "rgba(30, 30, 40, 0.85)",
        customClass: { popup: "swal-glass" },
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700">
        <div className="w-14 h-14 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 py-10 px-4 animate-fadeIn">
      <div className="relative max-w-3xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8 transition-all duration-500 animate-slideUp">
        {/* Glossy overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

        <div className="relative z-10">
          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-white drop-shadow-lg">
              Post Details
            </h1>
            <p className="text-purple-200 mt-2">View complete post information</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/20 backdrop-blur-sm text-red-200 p-3 mb-5 border border-red-500/30">
              {error}
            </div>
          )}

          {/* Post Data */}
          {post && (
            <>
              {/* Title */}
              <div className="mb-6">
                <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wide">
                  Title
                </h2>
                <p className="text-3xl font-bold text-white mt-2">{post.title}</p>
              </div>

              {/* Subtitle */}
              <div className="mb-6">
                <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wide">
                  Subtitle
                </h2>
                
                <p className="text-lg text-purple-100 mt-2">{post.subtitle}</p>
              </div>
              

              {/* Content */}
              <div className="mb-6">
                <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wide">
                  Content
                </h2>
                <p className="text-gray-200 leading-8 mt-2">{post.content}</p>
              </div>

              {/* Post ID */}
              <div className="mb-8">
                <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wide">
                  Post ID
                </h2>
                <p className="text-purple-200 mt-2 break-all">{post._id}</p>
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => navigate(`/product/update/${post._id}`)}
                  className="
                    flex-1
                    bg-gradient-to-r from-blue-500 to-indigo-500
                    hover:from-blue-600 hover:to-indigo-600
                    text-white py-3
                    font-semibold
                    transition-all duration-300
                    hover:scale-[1.02] active:scale-[0.98]
                  "
                >
                  Edit Post
                </button>
                <button
                  onClick={() => navigate("/product/list")}
                  className="
                    flex-1
                    bg-white/10 backdrop-blur-sm
                    border border-white/30
                    hover:bg-white/20
                    text-white py-3
                    font-semibold
                    transition-all duration-300
                    hover:scale-[1.02] active:scale-[0.98]
                  "
                >
                  Back
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Global animations & Swal glass style */}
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
          border-radius: 1rem !important;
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
        }
      `}</style>
    </div>
  );
};

export default ProductDetails;