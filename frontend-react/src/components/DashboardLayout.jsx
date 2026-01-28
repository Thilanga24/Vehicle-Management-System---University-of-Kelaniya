import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { logout } from '../services/authService';

const NAV_ITEMS = [
    { label: 'Dashboard', path: '/admin-dashboard', icon: 'fas fa-tachometer-alt' },
    { label: 'Vehicle Management', path: '/vehicle-management', icon: 'fas fa-car' },
    { label: 'Driver Management', path: '/driver-management', icon: 'fas fa-users' },
    { label: 'Reservations', path: '/reservation', icon: 'fas fa-calendar-check' },
    { label: 'User Management', path: '/user-management', icon: 'fas fa-user-cog' },
    { label: 'Reports & Analytics', path: '/reports-analytics', icon: 'fas fa-chart-bar' },
    { label: 'Maintenance', path: '/maintenance-management', icon: 'fas fa-tools' },
    { label: 'Notifications', path: '/notifications-center', icon: 'fas fa-bell' },
];

export default function DashboardLayout({ children, title, userRole = 'Admin' }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 flex overflow-hidden">
            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-800 border-r border-slate-700 transition-transform duration-300 ease-in-out transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    } lg:translate-x-0 lg:static lg:inset-0`}
            >
                <div className="h-full flex flex-col">
                    {/* Header */}
                    <div className="h-16 flex items-center px-6 border-b border-slate-700">
                        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                            {title || 'Admin Dashboard'}
                        </h1>
                    </div>

                    {/* Nav */}
                    <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                        {NAV_ITEMS.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`flex items-center px-3 py-2.5 rounded-lg transition-colors group ${isActive
                                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                                            : 'text-slate-400 hover:text-white hover:bg-slate-700'
                                        }`}
                                >
                                    <i className={`${item.icon} w-6 text-center text-lg ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-white'}`}></i>
                                    <span className="ml-3 font-medium">{item.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User & Logout */}
                    <div className="p-4 border-t border-slate-700 bg-slate-800/50">
                        <div className="flex items-center mb-3 px-2">
                            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                                {userRole.charAt(0).toUpperCase()}
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-white">Current User</p>
                                <p className="text-xs text-slate-400 capitalize">{userRole}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-red-100 bg-red-600/10 hover:bg-red-600/20 border border-red-600/20 rounded-lg transition-colors"
                        >
                            <i className="fas fa-sign-out-alt mr-2"></i>
                            Logout
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Mobile Header */}
                <header className="lg:hidden flex items-center justify-between h-16 px-4 border-b border-slate-700 bg-slate-800">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="text-slate-400 hover:text-white focus:outline-none"
                    >
                        <i className="fas fa-bars text-xl"></i>
                    </button>
                    <span className="font-semibold text-white">UoK VMS</span>
                    <div className="w-8"></div> {/* Spacer */}
                </header>

                <main className="flex-1 overflow-y-auto p-4 lg:p-8 relative">
                    {children}
                </main>
            </div>

            {/* Overlay for mobile sidebar */}
            {sidebarOpen && (
                <div
                    className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
}
