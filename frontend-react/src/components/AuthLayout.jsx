import { Link } from 'react-router-dom';

export default function AuthLayout({ children, title }) {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            position: 'relative',
            overflow: 'hidden',



        }}>
            {/* Dark Overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.92) 0%, rgba(30, 41, 59, 0.88) 100%)',
                backdropFilter: 'blur(2px)'
            }} />

            {/* Gradient Accents */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                <div style={{ position: 'absolute', top: 0, left: '25%', width: '24rem', height: '24rem', background: 'rgba(99, 102, 241, 0.15)', borderRadius: '9999px', filter: 'blur(80px)' }} />
                <div style={{ position: 'absolute', bottom: 0, right: '25%', width: '24rem', height: '24rem', background: 'rgba(59, 130, 246, 0.15)', borderRadius: '9999px', filter: 'blur(80px)' }} />
            </div>

            <div style={{ width: '100%', maxWidth: '28rem', position: 'relative', zIndex: 10 }}>
                {/* Logo and Title */}
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{
                        background: 'linear-gradient(to right, #3b82f6, #6366f1)',
                        borderRadius: '9999px',
                        width: '5rem',
                        height: '5rem',
                        margin: '0 auto 1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
                    }}>
                        <svg xmlns="http://www.w3.org/2000/svg" style={{ height: '3rem', width: '3rem', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                    </div>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>UoK VMS</h1>
                    <p style={{ color: '#e2e8f0', marginBottom: '0.25rem', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>University of Kelaniya</p>
                    <p style={{ color: '#cbd5e1', fontSize: '0.875rem', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>{title || 'Vehicle Management System'}</p>
                </div>

                {/* Content Card */}
                <div style={{
                    position: 'relative',
                    background: 'rgba(30, 41, 59, 0.7)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '1rem',
                    padding: '2rem',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)'
                }}>
                    {children}
                </div>

                {/* Footer */}
                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <p style={{ color: 'rgba(226, 232, 240, 0.8)', fontSize: '0.875rem', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
                        © {new Date().getFullYear()} University of Kelaniya. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
}
