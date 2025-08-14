import { Outlet } from "react-router";
import Navbar from "../../components/nav/Navbar";
import AdminDrawer from "./aside/AdminDrawer";
import Footer from "../../components/footer/Footer";
import { FaBars } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";

const AdminDashboard = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const name = useSelector((state: RootState) =>
    state.user.user?.firstName || "Admin"
  );

  const handleDrawerToggle = () => {
    setDrawerOpen((prev) => !prev);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <Navbar />

      {/* Welcome Bar */}
      <div className="flex items-center px-6 py-4 bg-gray-800 shadow-md backdrop-blur-md">
        <button
          className="mr-4 text-white text-2xl lg:hidden"
          onClick={handleDrawerToggle}
        >
          {drawerOpen ? <IoCloseSharp /> : <FaBars />}
        </button>
        <span className="text-white text-lg font-semibold">
          Welcome{" "}
          <span className="font-bold text-blue-400 text-2xl">{name}</span> to
          your Admin Dashboard
        </span>
      </div>

      {/* Main Layout */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside
          className={`bg-gray-900 shadow-lg transition-all duration-300 z-40 lg:static fixed top-0 left-0 h-full lg:h-auto lg:translate-x-0 w-64 ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="h-full relative">
            {/* Mobile Close Button */}
            <button
              className="absolute top-4 right-4 text-white text-2xl lg:hidden"
              onClick={handleDrawerToggle}
            >
              <IoCloseSharp />
            </button>
            <AdminDrawer />
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 bg-gray-950 bg-opacity-60 backdrop-blur-md overflow-x-auto">
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
