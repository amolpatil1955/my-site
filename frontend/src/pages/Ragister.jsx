import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function Register() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:3000/api/user/register", data, {
        headers: { "Content-Type": "application/json" },
      });

      console.log("✅ Register Success:", res.data);

      toast.success(res.data.message || "Registered Successfully 🎉");
      localStorage.setItem("token", res.data.token);
      navigate("/login");
    } catch (error) {
      console.error("❌ Register Error:", error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-indigo-900 via-black to-gray-900 p-4">
      <div className="w-full max-w-md rounded-3xl bg-white/10 backdrop-blur-lg p-8 shadow-2xl border border-white/20">
        <h2 className="text-center text-3xl font-bold text-white drop-shadow-md">
          Create Account ✨
        </h2>
        <p className="text-center text-gray-300 text-sm mt-2">
          Register to get started with your dashboard
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
          {/* Full Name */}
          <div>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              className="w-full rounded-xl border-none px-4 py-3 bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-indigo-400 outline-none"
              placeholder="Full Name"
              name="name"
            />
            {errors.name && (
              <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              className="w-full rounded-xl border-none px-4 py-3 bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-indigo-400 outline-none"
              placeholder="Email Address"
              name="email"
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              {...register("password", { required: "Password is required" })}
              className="w-full rounded-xl border-none px-4 py-3 bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-indigo-400 outline-none"
              placeholder="Password"
              name="password"
            />
            {errors.password && (
              <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 font-semibold shadow-lg hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        {/* Switch to Login */}
        <p className="mt-6 text-center text-sm text-gray-300">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
