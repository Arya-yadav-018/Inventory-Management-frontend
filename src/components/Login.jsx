import React, { useState } from 'react'
import { motion } from "framer-motion";
import { FaEnvelope, FaLock , FaUserTag} from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from "react-hot-toast";
import axios from "axios";
import { login } from "../redux/userSlice";


const Login = () => {
    
  const[user , setUser] = useState({
       email : "",
       role : "",
       password : "",
  });
   
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmitHandler = async (e) =>{
     
    e.preventDefault();
    
    try{

    const API = import.meta.env.VITE_BACKEND_URL;
      console.log("API base:", API);
      const res = await axios.post(`${API}/api/v1/user/login`, user, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      console.log("Response:", res);

     if(res?.data?.success){
       navigate("/dashboard")
       dispatch(login(res.data.user));
       toast.success(res.data.message || 'Login successfull');
       navigate("/dashboard");
     }else{
       toast.error(res?.data?.message || 'Login failed')
     }
    

    }catch(error){
     console.error("Error:", error);
      toast.error(error.response?.data?.message || "Server error, try again later.");
    }
      setUser({
        email: "",
        role : "",
        password: "",
      })
    }

  

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 font-poppins">
      <motion.form onSubmit={onSubmitHandler} action=""
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 space-y-5"
      >
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-semibold text-center text-gray-800"
        >
          Login
        </motion.h2>

        {/* Email */}
       <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">
    Email
  </label>
  <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
    <FaEnvelope className="text-gray-500 mr-2" />
    <input
      type="email"
      name="email"
      placeholder="Email"
      value={user.email}
      onChange={(e) => setUser({ ...user, email: e.target.value })}
      className="w-full focus:outline-none"
      required
    />
  </div>
</div>

     
      <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">
    role
  </label>
  <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
    <FaUserTag className="text-gray-500 mr-2" />
    <input
      type="text"
      name="role"
      placeholder="Role"
      value={user.role}
      onChange={(e) => setUser({ ...user, role: e.target.value })}
      className="w-full focus:outline-none"
      required
    />
  </div>
</div>


        {/* Password */}
       <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">
    Password
  </label>
  <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
    <FaLock className="text-gray-500 mr-2" />
    <input
      type="password"
      name="password"
      placeholder="Password"
      value={user.password}
      onChange={(e) => setUser({ ...user, password: e.target.value })}
      className="w-full focus:outline-none"
      required
    />
  </div>
  <div className="text-right mt-1">
    <a
      href="/forgot-password"
      className="text-sm text-blue-600 hover:underline"
    >
      Forgot Password?
    </a>
  </div>
</div>
        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full py-2 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          Login
        </motion.button>

        {/* Footer */}
        <p className="text-sm text-center text-gray-600 mt-4">
          Don’t have an account?{" "}
          <a href="/signup" className="text-blue-600 font-medium hover:underline">
            Sign Up
          </a>
        </p>
      </motion.form>
    </div>
  )
};
   

export default Login