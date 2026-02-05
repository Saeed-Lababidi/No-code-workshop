import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import './AuthPage.css'

export default function AuthPage() {
    const navigate = useNavigate()
    const { login } = useApp()

    const [isLogin, setIsLogin] = useState(true)
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    })
    const [errors, setErrors] = useState({})

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    }

    const validatePassword = (password) => {
        return password.length >= 8 && /\d/.test(password)
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        setErrors(prev => ({ ...prev, [name]: '' }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const newErrors = {}

        if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email address'
        }

        if (!validatePassword(formData.password)) {
            newErrors.password = 'Password must be at least 8 characters with at least one number'
        }

        if (!isLogin && formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match'
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        // Mock authentication - in a real app, this would call an API
        login(formData.email)
        navigate('/app/recipes')
    }

    return (
        <div className="auth-page">
            <div className="auth-background">
                <div className="auth-orb auth-orb-1"></div>
                <div className="auth-orb auth-orb-2"></div>
            </div>

            <div className="auth-container">
                <Link to="/" className="auth-logo">
                    <span className="logo-icon">🍳</span>
                    <span className="logo-text">FlavorVault</span>
                </Link>

                <div className="auth-card">
                    <div className="auth-tabs">
                        <button
                            className={`auth-tab ${isLogin ? 'active' : ''}`}
                            onClick={() => setIsLogin(true)}
                        >
                            Sign In
                        </button>
                        <button
                            className={`auth-tab ${!isLogin ? 'active' : ''}`}
                            onClick={() => setIsLogin(false)}
                        >
                            Sign Up
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <h2>{isLogin ? 'Welcome Back!' : 'Create Your Account'}</h2>
                        <p className="auth-subtitle">
                            {isLogin
                                ? 'Sign in to access your recipes'
                                : 'Start organizing your recipes today'}
                        </p>

                        <div className="form-group">
                            <label className="label" htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className={`input ${errors.email ? 'input-error' : ''}`}
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            {errors.email && <span className="error-message">{errors.email}</span>}
                        </div>

                        <div className="form-group">
                            <label className="label" htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                className={`input ${errors.password ? 'input-error' : ''}`}
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            {errors.password && <span className="error-message">{errors.password}</span>}
                            {!isLogin && (
                                <span className="input-hint">At least 8 characters with one number</span>
                            )}
                        </div>

                        {!isLogin && (
                            <div className="form-group">
                                <label className="label" htmlFor="confirmPassword">Confirm Password</label>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    className={`input ${errors.confirmPassword ? 'input-error' : ''}`}
                                    placeholder="••••••••"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />
                                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary btn-lg auth-submit">
                            {isLogin ? 'Sign In' : 'Create Account'}
                        </button>

                        {isLogin && (
                            <a href="#" className="forgot-password">Forgot your password?</a>
                        )}
                    </form>

                    <div className="auth-divider">
                        <span>or continue with</span>
                    </div>

                    <div className="social-auth">
                        <button className="btn btn-outline social-btn" disabled>
                            <span>🔐</span> Demo Account
                        </button>
                    </div>
                </div>

                <p className="auth-footer">
                    By continuing, you agree to our Terms of Service and Privacy Policy
                </p>
            </div>
        </div>
    )
}
