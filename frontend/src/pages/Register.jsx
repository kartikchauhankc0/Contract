import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "User",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRegister = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/auth/signup",
        form
      );

      toast.success("Account created 🎉");

      setTimeout(() => {
        window.location.href = "/";
      }, 1000);

    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed ❌");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      
      <div className="bg-white/90 backdrop-blur-lg p-8 rounded-3xl shadow-2xl w-80">

        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Create Account 🚀
        </h2>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
        />

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
        />

        <select
          name="role"
          onChange={handleChange}
          className="w-full p-3 mb-6 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
        >
          <option value="User">User</option>
          <option value="Admin">Admin</option>
        </select>

        <button
          onClick={handleRegister}
          className="w-full bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition"
        >
          Register
        </button>

        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?
        </p>

        <button
          onClick={() => (window.location.href = "/")}
          className="w-full mt-2 border border-indigo-600 text-indigo-600 p-2 rounded-xl hover:bg-indigo-50 transition"
        >
          Login
        </button>

      </div>
    </div>
  );
}

export default Register;