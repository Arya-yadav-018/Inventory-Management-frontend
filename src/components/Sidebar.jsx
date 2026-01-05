import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBox, FaUsers, FaShoppingCart, FaBell, FaHome, FaSignOutAlt, FaStore } from "react-icons/fa";
import logo from "../assets/inven.png"; // 👈 place your logo in src/assets/logo.png

const Sidebar = () => {
  return (
    <motion.div
      initial={{ x: -250 }} // slide in from left
      animate={{ x: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className="h-screen w-64 bg-gradient-to-b from-indigo-900 via-purple-900 to-gray-900 text-white fixed left-0 top-0 flex flex-col shadow-2xl"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 p-5 border-b border-gray-700">
        <img src={logo} alt="logo" className="w-10 h-10 rounded-full" />
        <span className="text-2xl font-bold tracking-wide">InventoryMS</span>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 p-4 space-y-3">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
              isActive ? "bg-indigo-600" : "hover:bg-indigo-800"
            }`
          }
        >
          <FaHome /> Dashboard
        </NavLink>

        <NavLink
          to="/dashboard/vendors"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
              isActive ? "bg-indigo-600" : "hover:bg-indigo-800"
            }`
          }
        >
          <FaStore /> Vendors
        </NavLink>

         
         <NavLink
          to="/dashboard/purchases"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
              isActive ? "bg-indigo-600" : "hover:bg-indigo-800"
            }`
          }
        >
          <FaStore /> Purchase
        </NavLink>


        <NavLink
          to="/dashboard/orders"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
              isActive ? "bg-indigo-600" : "hover:bg-indigo-800"
            }`
          }
        >
          <FaShoppingCart /> Orders
        </NavLink>

        <NavLink
          to="/dashboard/products"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
              isActive ? "bg-indigo-600" : "hover:bg-indigo-800"
            }`
          }
        >
          <FaBox /> Products
        </NavLink>

        <NavLink
          to="/dashboard/stockalert"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
              isActive ? "bg-indigo-600" : "hover:bg-indigo-800"
            }`
          }
        >
          <FaBell /> Stock Alerts
        </NavLink>

        <NavLink
          to="/dashboard/users"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
              isActive ? "bg-indigo-600" : "hover:bg-indigo-800"
            }`
          }
        >
          <FaUsers /> Users
        </NavLink>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-700">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 py-2 rounded-lg transition-all duration-300"
        >
          <FaSignOutAlt /> Logout
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
