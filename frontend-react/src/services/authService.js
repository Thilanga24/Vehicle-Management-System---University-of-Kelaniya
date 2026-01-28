// Mock authentication service
// In a real app, this would make API calls to your backend

export const demoAccounts = {
    'admin@uok.lk': { password: 'Admin@123', role: 'admin', name: 'System Administrator' },
    'staff@uok.lk': { password: 'Staff@123', role: 'staff', name: 'Dr. John Silva' },
    'hod@uok.lk': { password: 'Hod@123', role: 'hod', name: 'Prof. Jane Perera' },
    'dean@uok.lk': { password: 'Dean@123', role: 'dean', name: 'Prof. Michael Fernando' },
    'sar@uok.lk': { password: 'Sar@123', role: 'sar', name: 'SAR Officer Kumar' },
    'registrar@uok.lk': { password: 'Registrar@123', role: 'registrar', name: 'Registrar Bandara' }
};

export async function login(email, password, role) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const account = demoAccounts[email];
            if (!account) {
                return reject(new Error('Account not found.'));
            }
            if (account.password !== password) {
                return reject(new Error('Invalid password.'));
            }
            if (account.role !== role) {
                return reject(new Error(`Role mismatch. Please select ${account.role}.`));
            }

            const userData = {
                email,
                name: account.name,
                role: account.role,
                token: 'mock-jwt-token'
            };

            // Persist to storage
            sessionStorage.setItem('user', JSON.stringify(userData));
            resolve(userData);
        }, 1000);
    });
}

export function logout() {
    sessionStorage.removeItem('user');
    window.location.href = '/login';
}

export function getCurrentUser() {
    try {
        return JSON.parse(sessionStorage.getItem('user'));
    } catch {
        return null;
    }
}
