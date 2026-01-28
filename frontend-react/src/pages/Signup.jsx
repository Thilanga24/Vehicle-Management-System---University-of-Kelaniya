import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

export default function Signup() {
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', role: '',
        department: '', faculty: '', phone: '', employeeId: '',
        password: '', confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const isDean = formData.role === 'dean';
    const showDepartments = !['dean', 'sar', 'registrar'].includes(formData.role) && formData.role !== '';
    const showFaculty = formData.role === 'dean';

    // Basic strength check
    const getStrength = (pass) => {
        let s = 0;
        if (pass.length > 7) s++;
        if (/[A-Z]/.test(pass)) s++;
        if (/[0-9]/.test(pass)) s++;
        return s;
    };
    const strength = getStrength(formData.password);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match");
            return;
        }
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            alert("Account created successfully (Demo). Please login.");
            navigate('/login');
        }, 1500);
    };

    return (
        <AuthLayout title="Create Account">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white">Create Account</h2>
                <p className="text-gray-300 mt-2">Join the University Transportation System</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-300 mb-1">First Name</label>
                        <input name="firstName" required className="input-field" onChange={handleChange} />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-300 mb-1">Last Name</label>
                        <input name="lastName" required className="input-field" onChange={handleChange} />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">Email Address</label>
                    <input type="email" name="email" required className="input-field" onChange={handleChange} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-300 mb-1">Role</label>
                        <select name="role" required className="input-field appearance-none" onChange={handleChange}>
                            <option value="">Select Role</option>
                            <option value="lecturer">Lecturer</option>
                            <option value="hod">HOD</option>
                            <option value="dean">Dean</option>
                            <option value="sar">SAR</option>
                            <option value="registrar">Registrar</option>
                            <option value="driver">Driver</option>
                        </select>
                    </div>

                    {showDepartments && (
                        <div>
                            <label className="block text-xs font-medium text-gray-300 mb-1">Department</label>
                            <select name="department" required className="input-field appearance-none" onChange={handleChange}>
                                <option value="">Select Dept</option>
                                <option value="cs">Computer Science</option>
                                <option value="math">Mathematics</option>
                                {/* ... more options */}
                            </select>
                        </div>
                    )}

                    {showFaculty && (
                        <div>
                            <label className="block text-xs font-medium text-gray-300 mb-1">Faculty</label>
                            <select name="faculty" required className="input-field appearance-none" onChange={handleChange}>
                                <option value="">Select Faculty</option>
                                <option value="science">Science</option>
                                <option value="humanities">Humanities</option>
                            </select>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-300 mb-1">Phone</label>
                        <input type="tel" name="phone" required className="input-field" onChange={handleChange} />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-300 mb-1">Staff ID</label>
                        <input name="employeeId" required className="input-field" onChange={handleChange} />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">Password</label>
                    <input type="password" name="password" required className="input-field" onChange={handleChange} />
                    <div className="mt-1 h-1 w-full bg-slate-700 rounded overflow-hidden">
                        <div
                            className={`h-full transition-all duration-300 ${strength < 2 ? 'bg-red-500 w-1/3' : strength < 3 ? 'bg-yellow-500 w-2/3' : 'bg-green-500 w-full'}`}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">Confirm Password</label>
                    <input type="password" name="confirmPassword" required className="input-field" onChange={handleChange} />
                </div>

                <button type="submit" disabled={loading} className="btn-primary w-full mt-4">
                    {loading ? 'Creating...' : 'Create Account'}
                </button>
            </form>

            <div className="mt-4 text-center text-sm">
                <span className="text-gray-400">Already have an account? </span>
                <Link to="/login" className="text-blue-400 hover:text-blue-300">Sign In</Link>
            </div>
        </AuthLayout>
    );
}
