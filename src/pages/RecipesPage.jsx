import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { allTags } from '../data/mockRecipes'
import './RecipesPage.css'

export default function RecipesPage() {
    const { state, toggleFavorite } = useApp()
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedTags, setSelectedTags] = useState([])

    const filteredRecipes = useMemo(() => {
        return state.recipes.filter(recipe => {
            const matchesSearch =
                recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                recipe.ingredients.some(ing =>
                    ing.item.toLowerCase().includes(searchQuery.toLowerCase())
                )

            const matchesTags = selectedTags.length === 0 ||
                selectedTags.some(tag => recipe.tags.includes(tag))

            return matchesSearch && matchesTags
        })
    }, [state.recipes, searchQuery, selectedTags])

    const toggleTag = (tag) => {
        setSelectedTags(prev =>
            prev.includes(tag)
                ? prev.filter(t => t !== tag)
                : [...prev, tag]
        )
    }

    const popularTags = ['Italian', 'Quick Meals', 'Vegetarian', 'Healthy', 'Dinner', 'Breakfast']

    return (
        <div className="recipes-page">
            <header className="page-header">
                <div className="header-left">
                    <h1>My Recipes</h1>
                    <p className="recipe-count">{state.recipes.length} recipes in your collection</p>
                </div>
                <Link to="/app/recipes/new" className="btn btn-primary">
                    <span>+</span> Add Recipe
                </Link>
            </header>

            {/* Search & Filter */}
            <div className="search-section">
                <div className="search-bar">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        className="input search-input"
                        placeholder="Search recipes or ingredients..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && (
                        <button className="search-clear" onClick={() => setSearchQuery('')}>✕</button>
                    )}
                </div>

                <div className="filter-chips">
                    {popularTags.map(tag => (
                        <button
                            key={tag}
                            className={`chip ${selectedTags.includes(tag) ? 'active' : ''}`}
                            onClick={() => toggleTag(tag)}
                        >
                            {tag}
                        </button>
                    ))}
                    {selectedTags.length > 0 && (
                        <button className="chip chip-clear" onClick={() => setSelectedTags([])}>
                            Clear all
                        </button>
                    )}
                </div>
            </div>

            {/* Recipe Grid */}
            {filteredRecipes.length > 0 ? (
                <div className="recipe-grid">
                    {filteredRecipes.map((recipe, index) => (
                        <article
                            key={recipe.id}
                            className="recipe-card"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            <Link to={`/app/recipes/${recipe.id}`} className="card-link">
                                <div
                                    className="card-image"
                                    style={{ backgroundImage: recipe.photoUrl ? `url(${recipe.photoUrl})` : 'none' }}
                                >
                                    {!recipe.photoUrl && <span className="no-image">🍽️</span>}
                                    <button
                                        className={`favorite-btn ${recipe.isFavorite ? 'active' : ''}`}
                                        onClick={(e) => {
                                            e.preventDefault()
                                            e.stopPropagation()
                                            toggleFavorite(recipe.id)
                                        }}
                                    >
                                        {recipe.isFavorite ? '❤️' : '🤍'}
                                    </button>
                                </div>
                                <div className="card-content">
                                    <h3 className="card-title">{recipe.title}</h3>
                                    <div className="card-meta">
                                        {recipe.prepTimeMinutes && (
                                            <span className="meta-item">⏱ {recipe.prepTimeMinutes + (recipe.cookTimeMinutes || 0)} min</span>
                                        )}
                                        {recipe.servings && (
                                            <span className="meta-item">👥 {recipe.servings}</span>
                                        )}
                                    </div>
                                    <div className="card-tags">
                                        {recipe.tags.slice(0, 3).map(tag => (
                                            <span key={tag} className="tag">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </Link>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <div className="empty-icon">🍳</div>
                    <h3>No recipes found</h3>
                    <p>
                        {searchQuery || selectedTags.length > 0
                            ? 'Try adjusting your search or filters'
                            : 'Start building your collection!'}
                    </p>
                    <Link to="/app/recipes/new" className="btn btn-primary">
                        Add Your First Recipe
                    </Link>
                </div>
            )}

            {/* Floating Add Button (Mobile) */}
            <Link to="/app/recipes/new" className="fab">
                <span>+</span>
            </Link>
        </div>
    )
}
