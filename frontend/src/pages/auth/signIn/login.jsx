import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { LoginCom } from "../../../components/authCom/loginCom";
import endPoints from "../../../../api/endpoints";
import { useLoginApi } from "../../../../customHooks/authhooks/auth.login";

export default function Login() {
  const {
    loading,
    postData,
    error: apiError,
    data,
  } = useLoginApi(endPoints.auth.login);

  const [user, setUser] = useState({ email: "", password: "" });
  const [error, setError] = useState({});
  const navigate = useNavigate();
  const alertShown = useRef(false); // Prevent duplicate alerts

  useEffect(() => {
    if (data?.status && !alertShown.current) {
      alertShown.current = true;
      localStorage.setItem("token", data.token);

      Swal.fire({
        title: "Login Successful!",
        text: "Welcome back! Redirecting...",
        icon: "success",
        background: "rgba(0, 0, 0, 0.7)",
        backdrop: true,
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
        allowOutsideClick: false,
        customClass: {
          popup: "swal-glass",
        },
      }).then(() => {
        navigate("/product/list", {
          state: { userId: data.user.id },
        });
      });
    }
  }, [data, navigate]);

  const validate = () => {
    let errors = {};
    if (!user.email.trim()) errors.email = "Email is required";
    if (!user.password.trim()) errors.password = "Password is required";
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
    if (value.trim() === "") {
      setError((prev) => ({ ...prev, [name]: `${name} is required` }));
    } else {
      setError((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setError(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    postData(user);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 animate-fadeIn">
      <LoginCom
        handleSubmit={handleSubmit}
        apiError={apiError}
        user={user}
        handleChange={handleChange}
        error={error}
        loading={loading}
      />
    </div>
  );
}