import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../../../../api/axios";
import usePostList from "../../../../customHooks/crud/usePostList";
import PostCard from "../../../components/crudCom/PostList";
import Swal from "sweetalert2";

const PostList = () => {
  const navigate = useNavigate();
  const { products, loading, error, fetchProducts } = usePostList();
  const [showDropdown, setShowDropdown] = useState(false);

  const loggedInUserId = localStorage.getItem("userId");
  const userName = localStorage.getItem("name");
  const userImage =
    localStorage.getItem("image") ||
    "https://i.pravatar.cc/150?img=12";

  // Logout with glass Swal
  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "No",
      background: "rgba(30, 30, 40, 0.85)",
      backdrop: true,
      customClass: { popup: "swal-glass" },
    });

    if (result.isConfirmed) {
      localStorage.removeItem("token");
      localStorage.removeItem("userId");
      localStorage.removeItem("name");
      localStorage.removeItem("image");

      await Swal.fire({
        title: "Logged Out",
        text: "You have been logged out successfully",
        icon: "success",
        background: "rgba(30, 30, 40, 0.85)",
        customClass: { popup: "swal-glass" },
        timer: 1500,
        showConfirmButton: false,
      });
      navigate("/auth/login");
    }
  };

  // Delete Post
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this post?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No",
      background: "rgba(30, 30, 40, 0.85)",
      customClass: { popup: "swal-glass" },
    });

    if (result.isConfirmed) {
      try {
        const token = localStorage.getItem("token");
        const res = await axiosInstance.delete(`/api/delete/${id}`, {
          headers: { "x-access-token": token },
        });

        if (res.data.status) {
          Swal.fire({
            title: "Deleted!",
            text: "Post Deleted Successfully",
            icon: "success",
            background: "rgba(30, 30, 40, 0.85)",
            customClass: { popup: "swal-glass" },
            timer: 1500,
            showConfirmButton: false,
          });
          fetchProducts();
        }
      } catch (error) {
        Swal.fire({
          title: "Error!",
          text: "Delete Failed",
          icon: "error",
          background: "rgba(30, 30, 40, 0.85)",
          customClass: { popup: "swal-glass" },
        });
      }
    } else {
      Swal.fire({
        title: "Cancelled",
        text: "Your post is safe 🙂",
        icon: "info",
        background: "rgba(30, 30, 40, 0.85)",
        customClass: { popup: "swal-glass" },
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 animate-fadeIn">
      {/* Navbar - Glass effect */}
      <div className="sticky top-0 z-50 bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Left */}
          <div>
            <h1 className="text-3xl font-bold text-white drop-shadow-lg">
              Post Dashboard
            </h1>
            <p className="text-sm text-purple-200">Manage and create your posts</p>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <Link
              to="/product/create"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg hover:shadow-purple-500/30 transition-all duration-300 hover:scale-105"
            >
              + Add Post
            </Link>

            {/* Profile Dropdown */}
            <div className="relative">
              <div
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-3 bg-white/20 backdrop-blur-sm px-3 py-2 rounded-xl shadow-sm cursor-pointer hover:bg-white/30 transition-all duration-300"
              >
                <img
                  src={userImage}
                  alt="profile"
                  className="w-11 h-11 rounded-full border-2 border-purple-300 object-cover"
                />
                <div>
                  <h3 className="font-semibold text-white">{userName || "User"}</h3>
                  <p className="text-xs text-purple-200">View Options</p>
                </div>
              </div>

              {showDropdown && (
                <div className="absolute right-0 mt-3 w-44 bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-hidden z-50 animate-fadeInUp">
                  <button
                    onClick={() => navigate("/profile")}
                    className="w-full text-left px-5 py-3 hover:bg-white/20 transition-all duration-200 text-white font-medium"
                  >
                    👤 Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-5 py-3 hover:bg-red-500/30 transition-all duration-200 text-red-200 font-medium"
                  >
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-5 py-10">
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="w-14 h-14 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-500/20 backdrop-blur-sm text-red-200 p-4 rounded-xl text-center mb-6 border border-red-500/30">
            {error}
          </div>
        )}

        {!loading && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((item) => (
              <PostCard
                key={item._id}
                item={item}
                loggedInUserId={loggedInUserId}
                handleDelete={handleDelete}
                navigate={navigate}
              />
            ))}
          </div>
        ) : (
          !loading && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/7486/7486740.png"
                alt="empty"
                className="w-40 mb-5 opacity-80"
              />
              <h2 className="text-2xl font-bold text-white">No Posts Found</h2>
              <p className="text-purple-200 mt-2">Start by creating your first post</p>
              <Link
                to="/product/create"
                className="mt-6 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105"
              >
                Create Post
              </Link>
            </div>
          )
        )}
      </div>

      {/* Global animations & Swal glass style */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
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
        .swal-glass .swal2-confirm,
        .swal-glass .swal2-cancel {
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

export default PostList;