import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { dietaryTags } from '../data/mockRecipes'
import './ProfilePage.css'

export default function ProfilePage() {
    const { state, updatePreferences, logout } = useApp()
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

    const handleDietaryToggle = (tag) => {
        const current = state.preferences.dietary || []
        const updated = current.includes(tag)
            ? current.filter(t => t !== tag)
            : [...current, tag]
        updatePreferences({ dietary: updated })
    }

    const handleMeasurementChange = (value) => {
        updatePreferences({ measurement: value })
    }

    const recipeStats = {
        total: state.recipes.length,
        favorites: state.recipes.filter(r => r.isFavorite).length,
        cuisines: [...new Set(state.recipes.flatMap(r => r.tags.filter(t =>
            ['Italian', 'Indian', 'Thai', 'Mexican', 'American', 'Mediterranean', 'Japanese', 'Chinese'].includes(t)
        )))].length
    }

    return (
        <div className="profile-page">
            <header className="page-header">
                <h1>Profile</h1>
            </header>

            {/* User Info Card */}
            <section className="profile-card">
                <div className="user-avatar-large">
                    👨‍🍳
                </div>
                <div className="user-details">
                    <h2>{state.user?.displayName || 'Chef'}</h2>
                    <p>{state.user?.email || 'chef@flavorvault.app'}</p>
                    <span className="member-since">Member since {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                </div>
            </section>

            {/* Stats */}
            <section className="stats-section">
                <h3>Your Collection</h3>
                <div className="stats-grid">
                    <div className="stat-card">
                        <span className="stat-icon">📖</span>
                        <span className="stat-value">{recipeStats.total}</span>
                        <span className="stat-label">Recipes</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-icon">❤️</span>
                        <span className="stat-value">{recipeStats.favorites}</span>
                        <span className="stat-label">Favorites</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-icon">🌍</span>
                        <span className="stat-value">{recipeStats.cuisines}</span>
                        <span className="stat-label">Cuisines</span>
                    </div>
                </div>
            </section>

            {/* Preferences */}
            <section className="settings-section">
                <h3>Preferences</h3>

                <div className="setting-group">
                    <label className="setting-label">Dietary Restrictions</label>
                    <p className="setting-description">Select any dietary restrictions to filter your recipes</p>
                    <div className="dietary-options">
                        {dietaryTags.map(tag => (
                            <button
                                key={tag}
                                className={`dietary-btn ${(state.preferences.dietary || []).includes(tag) ? 'active' : ''}`}
                                onClick={() => handleDietaryToggle(tag)}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="setting-group">
                    <label className="setting-label">Measurement Units</label>
                    <p className="setting-description">Choose your preferred measurement system</p>
                    <div className="measurement-options">
                        <button
                            className={`measurement-btn ${state.preferences.measurement === 'imperial' ? 'active' : ''}`}
                            onClick={() => handleMeasurementChange('imperial')}
                        >
                            <span className="measurement-icon">🇺🇸</span>
                            <span>Imperial</span>
                            <span className="measurement-example">cups, oz, lbs</span>
                        </button>
                        <button
                            className={`measurement-btn ${state.preferences.measurement === 'metric' ? 'active' : ''}`}
                            onClick={() => handleMeasurementChange('metric')}
                        >
                            <span className="measurement-icon">🌍</span>
                            <span>Metric</span>
                            <span className="measurement-example">ml, g, kg</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* Account Actions */}
            <section className="account-section">
                <h3>Account</h3>

                <div className="account-actions">
                    <button className="btn btn-outline" disabled>
                        Change Password
                    </button>
                    <button className="btn btn-outline" disabled>
                        Export My Data
                    </button>
                </div>

                <div className="danger-zone">
                    <h4>Danger Zone</h4>
                    {!showDeleteConfirm ? (
                        <button
                            className="btn btn-danger"
                            onClick={() => setShowDeleteConfirm(true)}
                        >
                            Delete Account
                        </button>
                    ) : (
                        <div className="delete-confirm">
                            <p>Are you sure? This action cannot be undone.</p>
                            <div className="confirm-actions">
                                <button
                                    className="btn btn-ghost"
                                    onClick={() => setShowDeleteConfirm(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => {
                                        localStorage.clear()
                                        window.location.href = '/'
                                    }}
                                >
                                    Yes, Delete Everything
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Version */}
            <footer className="profile-footer">
                <p>FlavorVault v1.0.0</p>
                <p>Made with ❤️ for home cooks</p>
            </footer>
        </div>
    )
}
