import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { login, demoAccounts } from '../services/authService';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // Forgot Password state
    const [showForgot, setShowForgot] = useState(false);
    const [fpStep, setFpStep] = useState(1); // 1: email, 2: code/reset
    const [fpEmail, setFpEmail] = useState('');
    const [fpCode, setFpCode] = useState('');
    const [fpNewPass, setFpNewPass] = useState('');
    const [fpStatus, setFpStatus] = useState({ type: '', msg: '' });

    const navigate = useNavigate();

    useEffect(() => {
        // Check if fields are empty and focus email (mimicking original behavior)
        // auto-focus is handled by autoFocus prop
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const user = await login(email, password, role);
            // Redirect based on role
            const dashboardMap = {
                admin: '/admin-dashboard',
                dean: '/dean-dashboard',
                hod: '/hod-dashboard',
                lecturer: '/lecturer-dashboard',
                staff: '/lecturer-dashboard', // fallback
                registrar: '/registrar-dashboard',
                sar: '/sar-dashboard',
            };
            navigate(dashboardMap[user.role] || '/');
        } catch (err) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };

    // --- Forgot Password Handlers (Simplified for demo) ---
    const handleFpSendCode = () => {
        if (!fpEmail || !fpEmail.includes('@')) {
            setFpStatus({ type: 'error', msg: 'Please enter a valid email.' });
            return;
        }
        // Demo logic: show code
        const code = Math.floor(100000 + Math.random() * 900000);
        setFpStatus({ type: 'warning', msg: `Demo mode: Use code ${code}` });
        setFpStep(2);
    };

    const handleFpReset = () => {
        if (fpNewPass.length < 8) {
            setFpStatus({ type: 'error', msg: 'Password must be at least 8 chars.' });
            return;
        }
        setFpStatus({ type: 'success', msg: 'Password reset successful (Demo).' });
        setTimeout(() => {
            setShowForgot(false);
            setFpStep(1);
            setFpStatus({ type: '', msg: '' });
        }, 1500);
    };

    return (
        <AuthLayout title="Login">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
                <p className="text-gray-300 mt-2">Sign in to your account</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
                <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#d1d5db', marginBottom: '0.5rem' }}>Email Address</label>
                    <input
                        type="email"
                        required
                        autoFocus
                        className="input-field"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#d1d5db', marginBottom: '0.5rem' }}>Password</label>
                    <div style={{ position: 'relative' }}>
                        <input
                            type={showPassword ? "text" : "password"}
                            required
                            className="input-field"
                            style={{ paddingRight: '2.5rem' }}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            style={{ position: 'absolute', top: '50%', right: '0.75rem', transform: 'translateY(-50%)', color: '#9ca3af', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem' }}
                        >
                            {showPassword ? '👁️' : '👁️‍🗨️'}
                        </button>
                    </div>
                </div>

                <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#d1d5db', marginBottom: '0.5rem' }}>Login as</label>
                    <select
                        required
                        className="input-field"
                        style={{ appearance: 'none', backgroundImage: 'url("data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3e%3cpath stroke=\'%239ca3af\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'1.5\' d=\'M6 8l4 4 4-4\'/%3e%3c/svg%3e")', backgroundPosition: 'right 0.5rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em', paddingRight: '2.5rem' }}
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="">Select your role</option>
                        <option value="staff">Staff</option>
                        <option value="hod">Head of Department</option>
                        <option value="dean">Dean</option>
                        <option value="sar">Senior Assistant Registrar</option>
                        <option value="registrar">Registrar</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <input
                            id="remember-me"
                            type="checkbox"
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-600 rounded bg-slate-700"
                        />
                        <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-300">
                            Remember me
                        </label>
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowForgot(true)}
                        className="text-sm font-medium text-blue-400 hover:text-blue-300 transition duration-200"
                    >
                        Forgot password?
                    </button>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full"
                >
                    {loading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Signing in...
                        </>
                    ) : (
                        'Sign In'
                    )}
                </button>
            </form>

            {/* Demo Accounts Hint */}
            <div className="mt-6 bg-blue-900/30 border border-blue-700/50 rounded-lg p-4 text-left">
                <h4 className="text-sm font-medium text-blue-300 mb-2 flex items-center">
                    <i className="fas fa-info-circle mr-2"></i> Demo Accounts
                </h4>
                <div className="text-xs text-gray-300 space-y-1">
                    {Object.entries(demoAccounts).slice(0, 4).map(([email, acc]) => (
                        <p key={email}><strong>{acc.role.toUpperCase()}:</strong> {email} / {acc.password}</p>
                    ))}
                </div>
            </div>

            <div className="mt-6 relative">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-600"></div></div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-slate-800 text-gray-400 rounded">New to UoK VMS?</span>
                </div>
            </div>

            <div className="mt-6 text-center">
                <Link to="/signup" className="font-medium text-blue-400 hover:text-blue-300 transition duration-200">
                    Create an account
                </Link>
            </div>

            {/* Forgot Password Modal */}
            {showForgot && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="w-full max-w-sm bg-slate-800 border border-white/10 rounded-2xl p-6 shadow-2xl relative">
                        <button
                            onClick={() => setShowForgot(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white"
                        >
                            <i className="fas fa-times"></i>
                        </button>
                        <h3 className="text-xl font-bold text-white mb-2">Reset Password</h3>

                        {fpStatus.msg && (
                            <div className={`text-sm p-3 rounded mb-4 ${fpStatus.type === 'error' ? 'bg-red-900/50 text-red-200' :
                                fpStatus.type === 'success' ? 'bg-green-900/50 text-green-200' :
                                    'bg-amber-900/50 text-amber-200'
                                }`}>
                                {fpStatus.msg}
                            </div>
                        )}

                        {fpStep === 1 ? (
                            <div className="space-y-4">
                                <p className="text-gray-300 text-sm">Enter your email to receive a code.</p>
                                <input
                                    className="input-field"
                                    placeholder="Email Address"
                                    value={fpEmail}
                                    onChange={e => setFpEmail(e.target.value)}
                                />
                                <button onClick={handleFpSendCode} className="btn-primary w-full">Send Code</button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <p className="text-gray-300 text-sm">Enter code and new password.</p>
                                <input
                                    className="input-field"
                                    placeholder="Verification Code"
                                    value={fpCode}
                                    onChange={e => setFpCode(e.target.value)}
                                />
                                <input
                                    type="password"
                                    className="input-field"
                                    placeholder="New Password"
                                    value={fpNewPass}
                                    onChange={e => setFpNewPass(e.target.value)}
                                />
                                <button onClick={handleFpReset} className="btn-primary w-full">Reset Password</button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </AuthLayout>
    );
}
