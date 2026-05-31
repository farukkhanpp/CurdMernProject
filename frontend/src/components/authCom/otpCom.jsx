import React from "react";
import Swal from "sweetalert2";

export const OtpCom = ({
    handleSubmit,
    handleChange,
    apiError,
    data,
    error,
    loading,
}) => {
    return (
        <>
            <div className="w-full max-w-md">
                <form
                    onSubmit={handleSubmit}
                    className="relative bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20 transition-all duration-500 animate-slideUp"
                >
                    {/* Glossy overlay effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl pointer-events-none" />

                    {/* Heading */}
                    <div className="text-center mb-8 relative z-10">
                        <h2 className="text-4xl font-extrabold text-white drop-shadow-lg">
                            Verify OTP
                        </h2>
                        <p className="text-purple-200 mt-2 text-sm font-medium">
                            Enter the 6-digit code sent to your email
                        </p>
                    </div>

                    {/* OTP Inputs */}
                    <div className="flex justify-center gap-3 mb-6 relative z-10">
                        {[...Array(6)].map((_, index) => (
                            <input
                                key={index}
                                type="text"
                                maxLength="1"
                                value={data.otp[index] || ""}
                                onChange={(e) => handleChange(e, index)}
                                className={`
                                    w-14 h-14
                                    text-center text-2xl font-bold
                                    bg-white/20 backdrop-blur-sm
                                    border-2 rounded-xl
                                    outline-none
                                    transition-all duration-200
                                    focus:scale-110 focus:border-purple-300
                                    hover:border-purple-400
                                    text-white placeholder-white/50
                                    shadow-lg
                                    ${error?.otp ? 'border-red-400 animate-shake' : 'border-white/30 focus:ring-2 focus:ring-purple-400'}
                                `}
                            />
                        ))}
                    </div>

                    {/* Error Messages */}
                    {error?.otp && (
                        <div className="animate-fadeInUp text-center mb-3">
                            <p className="text-red-200 bg-red-500/20 backdrop-blur-sm py-2 rounded-lg text-sm">
                                {error.otp}
                            </p>
                        </div>
                    )}
                    {apiError && (
                        <div className="animate-fadeInUp text-center mb-4">
                            <p className="text-red-200 bg-red-500/20 backdrop-blur-sm py-2 rounded-lg text-sm">
                                {apiError}
                            </p>
                        </div>
                    )}

                    {/* Verify Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`
                            w-full relative z-10
                            bg-gradient-to-r from-purple-500 to-pink-500
                            hover:from-purple-600 hover:to-pink-600
                            text-white font-bold py-3 rounded-xl
                            shadow-lg hover:shadow-purple-500/30
                            transition-all duration-300
                            ${!loading && 'hover:scale-[1.02] active:scale-[0.98]'}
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
                                Verifying...
                            </>
                        ) : (
                            "Verify OTP"
                        )}
                    </button>

                    {/* Resend OTP */}
                    <p className="text-center text-purple-200 text-sm mt-6 relative z-10">
                        Didn't receive the code?{" "}
                        <button
                            type="button"
                            onClick={() => {
                                Swal.fire({
                                    title: "Resend Code",
                                    text: "A new OTP has been sent to your email.",
                                    icon: "info",
                                    confirmButtonColor: "#a855f7",
                                    timer: 2000,
                                    showConfirmButton: false,
                                });
                                // Add actual resend API call here
                            }}
                            className="text-white font-semibold underline underline-offset-2 hover:text-purple-200 transition-all duration-200"
                        >
                            Resend OTP
                        </button>
                    </p>
                </form>
            </div>

            {/* Custom Animations */}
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
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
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
                .animate-shake {
                    animation: shake 0.3s ease-in-out;
                }
            `}</style>
        </>
    );
};