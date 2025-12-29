import { useState } from "react";
import { register } from '../../Services/api';
import './Login.scss';

function Register({ onSwitch, onRegister }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password || !confirmPassword || !firstName || !lastName) {
            setError('Zəhmət olmasa bütün xanaları doldurun');
            return;
        }

        if (password !== confirmPassword) {
            setError('Parollar uyğun gəlmir');
            return;
        }

        if (password.length < 6) {
            setError('Parol ən azı 6 simvol olmalıdır');
            return;
        }

        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumber = /[0-9]/.test(password);

        if (!hasUpperCase || !hasLowerCase || !hasNumber) {
            setError('Parol ən azı 1 böyük hərf, 1 kiçik hərf və 1 rəqəm olmalıdır');
            return;
        }

        setLoading(true);
        console.log('Register attempt:', { email, firstName, lastName });

        try {
            const res = await register(email, password, firstName, lastName);
            console.log('Register successful:', res);
            
            localStorage.setItem('accessToken', res.accessToken);
            localStorage.setItem('refreshToken', res.refreshToken);
            localStorage.setItem('user', JSON.stringify(res.user));
            
            onRegister(res.user);
        } catch (err) {
            console.error('Register failed:', err);
            const message = err.response?.data?.message;
            if (message?.includes('already exists') || message?.includes('artıq')) {
                setError('Bu email artıq qeydiyyatdan keçib');
            } else {
                setError(message || 'Xəta baş verdi');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>Qeydiyyat</h1>
                    <p>Yeni hesab yaradın</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="firstName">Ad</label>
                        <input
                            id="firstName"
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="Adınız"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="lastName">Soyad</label>
                        <input
                            id="lastName"
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="Soyadınız"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="email@example.com"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Parol</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">Parolu təsdiq edin</label>
                        <input
                            id="confirmPassword"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                            placeholder="••••••••"
                            disabled={loading}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? 'Gözləyin...' : 'Qeydiyyatdan keç'}
                    </button>
                </form>

                <div className="login-footer">
                    <p>
                        Artıq hesabınız var?{' '}
                        <button
                            type="button"
                            onClick={onSwitch}
                            className="link-button"
                        >
                            Daxil olun
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Register;
