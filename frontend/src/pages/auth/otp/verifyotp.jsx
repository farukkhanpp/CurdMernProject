import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { OtpCom } from "../../../components/authCom/otpCom";
import endPoints from "../../../../api/endpoints";
import { useOtpApi } from "../../../../customHooks/authhooks/auth.otp";

export default function VerifyOTP() {
    const navigate = useNavigate();
    const location = useLocation();
    const userId = location.state?.userId;

    const { loading, postData, error: apiError, data: apiData } = useOtpApi(endPoints.auth.verify_otp);

    const [data, setData] = useState({ otp: "" });
    const [error, setError] = useState({});
    const [alertShown, setAlertShown] = useState(false);

    const handleChange = (e, index) => {
        const value = e.target.value;
        if (!/^[0-9]?$/.test(value)) return;

        const otpArray = data.otp.split("");
        otpArray[index] = value;
        const newOtp = otpArray.join("");
        setData(prev => ({ ...prev, otp: newOtp }));

        // Auto focus next
        if (value && e.target.nextSibling) {
            e.target.nextSibling.focus();
        }
    };

    const validate = () => {
        const newError = {};
        if (!data.otp) newError.otp = "OTP is required";
        else if (data.otp.length !== 6) newError.otp = "OTP must be 6 digits";
        setError(newError);
        return Object.keys(newError).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        await postData({ userId, otp: data.otp });
    };

    // Success Alert
    useEffect(() => {
        if (apiData?.status && !alertShown) {
            setAlertShown(true);
            Swal.fire({
                title: "Verified!",
                text: "OTP confirmed successfully. Redirecting to login...",
                icon: "success",
                timer: 2000,
                timerProgressBar: true,
                showConfirmButton: false,
                backdrop: true,
                allowOutsideClick: false,
            }).then(() => navigate("/auth/login"));
        }
    }, [apiData, navigate, alertShown]);

    // Error Alert (API error)
    useEffect(() => {
        if (apiError && !apiData?.status) {
            Swal.fire({
                title: "Verification Failed",
                text: apiError || "Invalid OTP. Please try again.",
                icon: "error",
                confirmButtonColor: "#a855f7",
                confirmButtonText: "Try Again",
            });
        }
    }, [apiError, apiData]);

    useEffect(() => {
        setAlertShown(false);
    }, [userId]);

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 animate-fadeIn">
            <OtpCom
                handleSubmit={handleSubmit}
                handleChange={handleChange}
                data={data}
                apiError={apiError}
                error={error}
                loading={loading}
            />
        </div>
    );
}