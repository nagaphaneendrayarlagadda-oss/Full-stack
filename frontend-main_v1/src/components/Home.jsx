import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { callApi, apibaseurl } from '../lib.js';

const Home = () => {
    const { role } = useParams();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const normalizedRole = role ? role.toString().toLowerCase() : '';
    const roleLabel = normalizedRole === 'manager' ? 'Manager' : normalizedRole === 'user' ? 'User' : '';

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await callApi('POST', `${apibaseurl}/authservice/signin`, {
                email: username,
                password,
                role: normalizedRole || 'user',
            });
            console.log('Login response:', response);
            if (response && response.code === 200 && response.jwt) {
                localStorage.setItem('token', response.jwt);
                navigate('/');
            } else {
                setError(response?.message || 'Invalid response from server');
            }
        } catch (err) {
            console.log('Login error:', err);
            setError(err.message || 'Login failed');
        }
    };

    const handleSelectRole = (selectedRole) => {
        navigate(`/home/${selectedRole}`);
    };

    const loginForm = () => (
        <div style={{ padding: '20px' }}>
            <h3>{roleLabel || 'Select a login type'}</h3>
            {!roleLabel ? (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <button type='button' onClick={() => handleSelectRole('user')}>
                        User Login
                    </button>
                    <button type='button' onClick={() => handleSelectRole('manager')}>
                        Manager Login
                    </button>
                </div>
            ) : (
                <form onSubmit={handleLogin} style={{ display: 'grid', gap: '12px' }}>
                    <div>
                        <label>Email:</label>
                        <input
                            type="email"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
                        />
                    </div>
                    <div>
                        <label>Password:</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
                        />
                    </div>
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    <button type="submit">Login as {roleLabel}</button>
                    <button type='button' onClick={() => navigate('/home')}>
                        Choose another role
                    </button>
                </form>
            )}
        </div>
    );

    return (
        <div className='dashboard-shell'>
            <header className='dashboard-topbar'>
                <div className='topbar-brand'>
                    <div className='topbar-logo'>
                        <img src='/logoico.png' alt='Micro Task Hub' />
                    </div>
                    <div className='topbar-brand-text'>
                        <span className='brand-name'>Micro-Task Hub</span>
                        <div style={{ fontSize: '0.85em', color: '#888' }}>Login</div>
                    </div>
                </div>
            </header>

            <div className='dashboard-body'>
                <aside className='dashboard-sidebar'>
                    <div className='sidebar-title'>Menu</div>
                    <nav className='sidebar-menu'>
                        <button type='button' className='sidebar-link' onClick={() => navigate('/home')}>
                            <span className='sidebar-link-icon'>🏠</span>
                            <span className='sidebar-link-text'>Home</span>
                        </button>
                        <button type='button' className='sidebar-link' onClick={() => handleSelectRole('user')}>
                            <span className='sidebar-link-icon'>👤</span>
                            <span className='sidebar-link-text'>User Login</span>
                        </button>
                        <button type='button' className='sidebar-link' onClick={() => handleSelectRole('manager')}>
                            <span className='sidebar-link-icon'>🛡️</span>
                            <span className='sidebar-link-text'>Manager Login</span>
                        </button>
                        <button type='button' className='sidebar-link' onClick={() => window.location.reload()}>
                            <span className='sidebar-link-icon'>🔄</span>
                            <span className='sidebar-link-text'>Refresh</span>
                        </button>
                    </nav>
                </aside>

                <main className='dashboard-content'>
                    <div className='content-title'>Login Page</div>
                    {loginForm()}
                </main>
            </div>
        </div>
    );
}

export default Home;
