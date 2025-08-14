import { useDispatch, useSelector } from 'react-redux';
import logo from '../../assets/images/mediclogo.png';
import { NavLink, useNavigate } from 'react-router-dom';
import { logout } from '../../features/users/userSlice.ts';
import type { RootState } from '../../app/store';
import { useEffect, useState } from 'react';
import { Moon, Sun, Bell } from 'lucide-react';

const Navbar = () => {
    const userrole = useSelector((state: RootState) => state.user.user?.role);
    const userToken = useSelector((state: RootState) => state.user.token);
    const isAdmin = userrole === 'admin';
    const isDoctor = userrole === 'doctor';
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [dark, setDark] = useState(true);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [showNotifications, setShowNotifications] = useState(false);

    const toggleTheme = () => {
        setDark(!dark);
        document.documentElement.classList.toggle('dark');
    };

    // Close notifications when clicking outside (optional improvement)
    useEffect(() => {
        const closeOnOutsideClick = (e: MouseEvent) => {
            const notifBox = document.getElementById('notification-box');
            if (notifBox && !notifBox.contains(e.target as Node)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', closeOnOutsideClick);
        return () => document.removeEventListener('mousedown', closeOnOutsideClick);
    }, []);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`Search submitted: "${searchTerm}"`);
        // TODO: replace with actual search logic or navigation
        setSearchTerm('');
    };

    return (
        <header className=" w-full z-50 font-poppins border-b-2 border-blue-500/50 backdrop-blur-3xl bg-gradient-to-br from-blue-900/40 via-gray-800/30 to-gray-900/40 shadow-lg">
            <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-white">
                {/* Logo and Brand */}
                <div className="flex items-center gap-4">
                    <img src={logo} alt="Logo" className="w-12 h-12 rounded-xl border-2 border-blue-500/50" />
                    <h1 className="text-2xl font-semibold tracking-wide hover:scale-105 transition duration-300">MediCare</h1>
                </div>

                {/* Nav Links */}
                <ul className="hidden lg:flex space-x-8 text-base font-medium items-center">
                    {['/', '/about', '/contact'].map((path, i) => (
                        <li key={i}>
                            <NavLink
                                to={path}
                                className={({ isActive }) =>
                                    `hover:text-cyan-400 hover:scale-105 transition duration-200 ${
                                        isActive ? 'text-cyan-400 font-semibold' : ''
                                    }`
                                }
                            >
                                {path === '/' ? 'Home' : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
                            </NavLink>
                        </li>
                    ))}
                    <li>
                        <NavLink
                            to={isAdmin ? '/admin/dashboard' : isDoctor ? '/doctor/dashboard' : '/user/dashboard'}
                            className="hover:text-cyan-400 hover:scale-105 transition duration-200"
                        >
                            Dashboard
                        </NavLink>
                    </li>
                </ul>

                {/* Right Section */}
                <div className="flex items-center space-x-4">
                    {/* Search Bar */}
                    <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search..."
                            className="px-4 py-2 rounded-full bg-white/20 text-sm outline-none w-48 text-white placeholder:text-white/70 backdrop-blur-md"
                        />
                        <button
                            type="submit"
                            className="absolute right-3 top-2.5 text-white/70 hover:text-white"
                            title="Search"
                        >
                            
                        </button>
                    </form>

                    {/* Notifications */}
                    <div className="relative">
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="relative hover:scale-110 transition"
                        >
                            <Bell size={20} />
                            <span className="absolute -top-1 -right-1 bg-red-500 rounded-full text-xs w-4 h-4 text-white flex items-center justify-center">3</span>
                        </button>
                        {showNotifications && (
                            <div
                                id="notification-box"
                                className="absolute right-0 mt-2 w-60 bg-white text-black rounded-md shadow-xl z-50 text-sm p-4 space-y-2"
                            >
                                <h3 className="font-semibold text-gray-700 mb-2">Notifications</h3>
                                <ul className="space-y-1">
                                    <li className="border-b pb-1">🔔 New message from admin</li>
                                    <li className="border-b pb-1">📅 Appointment reminder</li>
                                    <li>🛠️ System update available</li>
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Theme Toggle */}
                    <button onClick={toggleTheme} className="hover:scale-110 transition">
                        {dark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    {/* Auth / Profile */}
                    {!userToken ? (
                        <>
                            <NavLink
                                to="/register"
                                className="border-2 border-cyan-400 px-4 py-1.5 rounded-full text-cyan-400 hover:bg-cyan-400 hover:text-black transition font-medium text-sm"
                            >
                                Register
                            </NavLink>
                            <NavLink
                                to="/login"
                                className="border-2 border-blue-400 px-4 py-1.5 rounded-full text-blue-400 hover:bg-blue-400 hover:text-black transition font-medium text-sm"
                            >
                                Login
                            </NavLink>
                        </>
                    ) : (
                        <div className="relative">
                            <img
                                src="https://i.pravatar.cc/40"
                                alt="Profile"
                                onClick={() => setShowProfileMenu(!showProfileMenu)}
                                className="w-10 h-10 rounded-full cursor-pointer border-2 border-white hover:scale-105 transition"
                            />
                            {showProfileMenu && (
                                <div className="absolute right-0 mt-2 w-40 bg-gray-900 text-white shadow-xl rounded-lg overflow-hidden text-sm z-50">
                                    <NavLink to="/profile" className="block px-4 py-2 hover:bg-gray-700">Profile</NavLink>
                                    <NavLink to="/settings" className="block px-4 py-2 hover:bg-gray-700">Settings</NavLink>
                                    <button
                                        onClick={() => {
                                            dispatch(logout());
                                            navigate('/');
                                        }}
                                        className="w-full text-left px-4 py-2 hover:bg-red-600 text-red-400"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
