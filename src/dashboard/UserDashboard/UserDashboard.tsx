import { Outlet } from "react-router";
import Navbar from "../../components/nav/Navbar";
import Footer from "../../components/footer/Footer";
import { FaBars } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import UserDrawer from "./aside/UserDrawer";
import { motion } from "framer-motion";

const UserDashboard = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const name = useSelector((state: RootState) => state.user.user?.firstName || "User");

  useEffect(() => {
    const handleResize = () => setIsLargeScreen(window.innerWidth >= 1024);
    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleDrawerToggle = () => setDrawerOpen(prev => !prev);
  const shouldShowSidebar = drawerOpen || isLargeScreen;

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Top Navbar */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }}
        className="backdrop-blur-md bg-gray-800/60 shadow-md z-50"
      >
        <Navbar />
      </motion.div>

      {/* Welcome + Toggle */}
      <motion.div
        initial={{ opacity: 0, y: -10 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.2 }}
        className="flex px-6 py-4 items-center justify-between bg-gray-900/60 backdrop-blur-md shadow z-40"
      >
        <button
          className="mr-4 text-white text-2xl lg:hidden"
          onClick={handleDrawerToggle}
        >
          {drawerOpen ? <IoCloseSharp /> : <FaBars />}
        </button>
        <h1 className="text-xl font-light tracking-wide">
          Welcome <span className="text-blue-400 font-semibold text-2xl">{name}</span> to your Dashboard
        </h1>
      </motion.div>

      {/* Layout */}
      <div className="flex flex-1 w-full relative">
        {/* Sidebar */}
        {shouldShowSidebar && (
          <motion.aside
            initial={{ x: -200 }}
            animate={{ x: 0 }}
            transition={{ type: "spring", stiffness: 80 }}
            className="fixed lg:relative top-0 left-0 h-full w-56 bg-gray-800/60 backdrop-blur-md shadow-lg z-30"
          >
            <div className="relative h-full">
              {!isLargeScreen && (
                <button
                  className="absolute top-4 right-4 text-white text-2xl"
                  onClick={handleDrawerToggle}
                >
                  <IoCloseSharp />
                </button>
              )}
              <UserDrawer />
            </div>
          </motion.aside>
        )}

        {/* Main Dashboard Content */}
        <main
          className={`flex-1 min-h-screen p-6 transition-all duration-300 ${
            shouldShowSidebar ? "pl-0 lg:pl-5" : ""
          } bg-gray-950/80 z-10`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="backdrop-blur-md bg-gray-900/60 text-white z-40"
      >
        <Footer />
      </motion.div>
    </div>
  );
};

export default UserDashboard;
