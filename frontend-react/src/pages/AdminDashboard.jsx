import { useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';

export default function AdminDashboard() {

    // Example data
    const stats = [
        { label: 'Total Vehicles', value: 45, color: 'blue', icon: 'fas fa-car' },
        { label: 'Active Drivers', value: 28, color: 'green', icon: 'fas fa-user-check' },
        { label: 'Today\'s Trips', value: 15, color: 'yellow', icon: 'fas fa-route' },
        { label: 'Pending Requests', value: 8, color: 'red', icon: 'fas fa-clock' },
    ];

    const recentActivity = [
        { action: 'Vehicle Request', user: 'Dr. Silva', detail: 'Van - UOK-2245', time: '10:30 AM', status: 'Approved' },
        { action: 'Vehicle Added', user: 'Admin', detail: 'Car - UOK-2250', time: '10:15 AM', status: 'Active' },
        { action: 'Trip Completed', user: 'Driver Perera', detail: 'Bus - UOK-2230', time: '09:45 AM', status: 'Completed' },
    ];

    return (
        <DashboardLayout title="System Administration" userRole="Admin">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-slate-800/50 border border-white/10 p-6 rounded-xl shadow-lg relative overflow-hidden group hover:translate-y-[-2px] transition-all">
                        <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-${stat.color}-500`}>
                            <i className={`${stat.icon} text-6xl`}></i>
                        </div>
                        <div className="relative z-10">
                            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
                            <p className={`text-3xl font-bold text-${stat.color}-400 mt-2`}>{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-slate-800/50 border border-white/10 rounded-xl p-6 shadow-lg">
                    <h3 className="text-lg font-bold text-white mb-4">Recent System Activity</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-700 text-slate-400 text-sm">
                                    <th className="py-3 font-medium">Time</th>
                                    <th className="py-3 font-medium">User</th>
                                    <th className="py-3 font-medium">Action</th>
                                    <th className="py-3 font-medium">Details</th>
                                    <th className="py-3 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm text-slate-300">
                                {recentActivity.map((item, idx) => (
                                    <tr key={idx} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                                        <td className="py-3">{item.time}</td>
                                        <td className="py-3 font-medium text-white">{item.user}</td>
                                        <td className="py-3">{item.action}</td>
                                        <td className="py-3 text-slate-400">{item.detail}</td>
                                        <td className="py-3">
                                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-900/40 text-green-400 border border-green-700/50">
                                                {item.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Actions / System Status */}
                <div className="space-y-6">
                    <div className="bg-slate-800/50 border border-white/10 rounded-xl p-6 shadow-lg">
                        <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
                        <div className="space-y-3">
                            <button className="w-full btn-primary bg-emerald-600 hover:bg-emerald-700">
                                <i className="fas fa-user-plus mr-2"></i> Register Driver
                            </button>
                            <button className="w-full btn-primary bg-amber-600 hover:bg-amber-700">
                                <i className="fas fa-file-alt mr-2"></i> Generate Report
                            </button>
                        </div>
                    </div>

                    <div className="bg-slate-800/50 border border-white/10 rounded-xl p-6 shadow-lg">
                        <h3 className="text-lg font-bold text-white mb-4">Fleet Status</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">Available</span>
                                <div className="flex items-center space-x-2">
                                    <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                                        <div className="bg-green-500 h-full" style={{ width: '70%' }}></div>
                                    </div>
                                    <span className="text-green-400 font-bold">32</span>
                                </div>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">Maintenance</span>
                                <div className="flex items-center space-x-2">
                                    <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                                        <div className="bg-red-500 h-full" style={{ width: '20%' }}></div>
                                    </div>
                                    <span className="text-red-400 font-bold">8</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
