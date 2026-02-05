import { Link } from 'react-router-dom'
import './LandingPage.css'

export default function LandingPage() {
    const features = [
        { icon: '📖', title: 'Save Recipes', description: 'Organize your favorite recipes in one beautiful collection' },
        { icon: '📅', title: 'Plan Meals', description: 'Drag and drop recipes into your weekly meal calendar' },
        { icon: '🛒', title: 'Smart Shopping', description: 'Auto-generate grocery lists from your meal plans' },
        { icon: '🏷️', title: 'Easy Organization', description: 'Tag by cuisine, dietary needs, and meal type' }
    ]

    const previewRecipes = [
        { title: 'Lemon Herb Chicken', time: '35 min', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400' },
        { title: 'Summer Fruit Salad', time: '10 min', image: 'https://images.unsplash.com/photo-1564093497595-593b96d80180?w=400' },
        { title: 'Creamy Pasta', time: '25 min', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400' }
    ]

    return (
        <div className="landing-page">
            {/* Header */}
            <header className="landing-header">
                <div className="container">
                    <div className="header-content">
                        <div className="logo">
                            <span className="logo-icon">🍳</span>
                            <span className="logo-text">FlavorVault</span>
                        </div>
                        <Link to="/auth" className="btn btn-outline">Sign In</Link>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-background">
                    <div className="hero-orb hero-orb-1"></div>
                    <div className="hero-orb hero-orb-2"></div>
                    <div className="hero-orb hero-orb-3"></div>
                </div>
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title animate-slideUp">
                            Your recipes, <span className="text-accent">organized</span>.<br />
                            Your meals, <span className="text-primary">planned</span>.
                        </h1>
                        <p className="hero-subtitle animate-slideUp stagger-1">
                            FlavorVault helps home cooks save recipes, plan weekly meals, and create smart shopping lists — all in one beautiful app.
                        </p>
                        <div className="hero-ctas animate-slideUp stagger-2">
                            <Link to="/auth" className="btn btn-primary btn-lg">
                                Start Cooking
                                <span className="btn-arrow">→</span>
                            </Link>
                            <Link to="/auth" className="btn btn-outline btn-lg">
                                Sign In
                            </Link>
                        </div>
                    </div>

                    {/* Preview Cards */}
                    <div className="preview-cards animate-slideUp stagger-3">
                        {previewRecipes.map((recipe, index) => (
                            <div key={index} className="preview-card" style={{ animationDelay: `${300 + index * 100}ms` }}>
                                <div className="preview-image" style={{ backgroundImage: `url(${recipe.image})` }}></div>
                                <div className="preview-info">
                                    <h4>{recipe.title}</h4>
                                    <span className="preview-time">⏱ {recipe.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">Everything you need to cook better</h2>
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card" style={{ animationDelay: `${index * 100}ms` }}>
                                <div className="feature-icon">{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="how-section">
                <div className="container">
                    <h2 className="section-title">Simple. Beautiful. Delicious.</h2>
                    <div className="steps-grid">
                        <div className="step">
                            <div className="step-number">1</div>
                            <h4>Add Your Recipes</h4>
                            <p>Save recipes from anywhere with ingredients and instructions.</p>
                        </div>
                        <div className="step-arrow">→</div>
                        <div className="step">
                            <div className="step-number">2</div>
                            <h4>Plan Your Week</h4>
                            <p>Drag recipes into your weekly calendar for each meal.</p>
                        </div>
                        <div className="step-arrow">→</div>
                        <div className="step">
                            <div className="step-number">3</div>
                            <h4>Shop Smarter</h4>
                            <p>Generate a shopping list with everything you need.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to get cooking?</h2>
                        <p>Join thousands of home cooks who have simplified their kitchen life.</p>
                        <Link to="/auth" className="btn btn-secondary btn-lg">
                            Get Started Free
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="logo">
                            <span className="logo-icon">🍳</span>
                            <span className="logo-text">FlavorVault</span>
                        </div>
                        <p>Made with ❤️ for home cooks everywhere</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}
