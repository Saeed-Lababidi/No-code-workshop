import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import './Layout.css'

export default function Layout() {
    const { state, logout } = useApp()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    return (
        <div className="app-layout">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <div className="logo">
                        <span className="logo-icon">🍳</span>
                        <span className="logo-text">FlavorVault</span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/app/recipes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        <span className="nav-icon">📖</span>
                        <span>My Recipes</span>
                    </NavLink>
                    <NavLink to="/app/meal-planner" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        <span className="nav-icon">📅</span>
                        <span>Meal Planner</span>
                    </NavLink>
                    <NavLink to="/app/shopping-list" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        <span className="nav-icon">🛒</span>
                        <span>Shopping List</span>
                    </NavLink>
                    <NavLink to="/app/profile" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        <span className="nav-icon">👤</span>
                        <span>Profile</span>
                    </NavLink>
                </nav>

                <div className="sidebar-footer">
                    {state.user && (
                        <div className="user-info">
                            <span className="user-avatar">👋</span>
                            <span className="user-name">{state.user.displayName}</span>
                        </div>
                    )}
                    <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </aside>

            <main className="main-content">
                <Outlet />
            </main>
        </div>
    )
}
