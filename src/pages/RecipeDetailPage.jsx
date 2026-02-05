import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import './RecipeDetailPage.css'

export default function RecipeDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { state, deleteRecipe, toggleFavorite, updateMealSlot } = useApp()

    const recipe = state.recipes.find(r => r.id === id)

    const [checkedIngredients, setCheckedIngredients] = useState([])
    const [checkedSteps, setCheckedSteps] = useState([])
    const [showMealPicker, setShowMealPicker] = useState(false)

    if (!recipe) {
        return (
            <div className="recipe-not-found">
                <h2>Recipe not found</h2>
                <Link to="/app/recipes" className="btn btn-primary">Back to Recipes</Link>
            </div>
        )
    }

    const toggleIngredient = (index) => {
        setCheckedIngredients(prev =>
            prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
        )
    }

    const toggleStep = (index) => {
        setCheckedSteps(prev =>
            prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
        )
    }

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this recipe?')) {
            deleteRecipe(recipe.id)
            navigate('/app/recipes')
        }
    }

    const handleAddToMealPlan = (day, mealType) => {
        const today = new Date()
        const weekStart = new Date(today.setDate(today.getDate() - today.getDay()))
        const weekKey = weekStart.toISOString().split('T')[0]
        updateMealSlot(weekKey, day, mealType, recipe.id)
        setShowMealPicker(false)
    }

    const totalTime = (recipe.prepTimeMinutes || 0) + (recipe.cookTimeMinutes || 0)

    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
    const mealTypes = ['breakfast', 'lunch', 'dinner']

    return (
        <div className="recipe-detail-page">
            {/* Hero Image */}
            <div
                className="recipe-hero"
                style={{ backgroundImage: recipe.photoUrl ? `url(${recipe.photoUrl})` : 'none' }}
            >
                {!recipe.photoUrl && <span className="hero-placeholder">🍽️</span>}
                <div className="hero-overlay">
                    <Link to="/app/recipes" className="back-btn">← Back</Link>
                    <div className="hero-actions">
                        <button
                            className={`action-btn favorite ${recipe.isFavorite ? 'active' : ''}`}
                            onClick={() => toggleFavorite(recipe.id)}
                        >
                            {recipe.isFavorite ? '❤️' : '🤍'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Recipe Content */}
            <div className="recipe-content">
                <header className="recipe-header">
                    <h1>{recipe.title}</h1>
                    {recipe.description && <p className="recipe-description">{recipe.description}</p>}

                    <div className="recipe-meta">
                        {recipe.prepTimeMinutes && (
                            <div className="meta-item">
                                <span className="meta-icon">⏱</span>
                                <span className="meta-label">Prep</span>
                                <span className="meta-value">{recipe.prepTimeMinutes} min</span>
                            </div>
                        )}
                        {recipe.cookTimeMinutes && (
                            <div className="meta-item">
                                <span className="meta-icon">🔥</span>
                                <span className="meta-label">Cook</span>
                                <span className="meta-value">{recipe.cookTimeMinutes} min</span>
                            </div>
                        )}
                        {totalTime > 0 && (
                            <div className="meta-item">
                                <span className="meta-icon">⏰</span>
                                <span className="meta-label">Total</span>
                                <span className="meta-value">{totalTime} min</span>
                            </div>
                        )}
                        {recipe.servings && (
                            <div className="meta-item">
                                <span className="meta-icon">👥</span>
                                <span className="meta-label">Servings</span>
                                <span className="meta-value">{recipe.servings}</span>
                            </div>
                        )}
                    </div>

                    <div className="recipe-tags">
                        {recipe.tags.map(tag => (
                            <span key={tag} className="tag">{tag}</span>
                        ))}
                    </div>
                </header>

                {/* Action Buttons */}
                <div className="recipe-actions">
                    <Link to={`/app/recipes/${recipe.id}/edit`} className="btn btn-outline">
                        ✏️ Edit
                    </Link>
                    <div className="meal-plan-dropdown">
                        <button
                            className="btn btn-primary"
                            onClick={() => setShowMealPicker(!showMealPicker)}
                        >
                            📅 Add to Meal Plan
                        </button>
                        {showMealPicker && (
                            <div className="meal-picker">
                                <div className="meal-picker-header">Select a meal slot</div>
                                {days.map(day => (
                                    <div key={day} className="meal-picker-day">
                                        <span className="day-name">{day}</span>
                                        <div className="day-meals">
                                            {mealTypes.map(meal => (
                                                <button
                                                    key={meal}
                                                    className="meal-btn"
                                                    onClick={() => handleAddToMealPlan(day, meal)}
                                                >
                                                    {meal}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <button className="btn btn-ghost" onClick={handleDelete}>
                        🗑️ Delete
                    </button>
                </div>

                {/* Two Column Layout */}
                <div className="recipe-body">
                    {/* Ingredients */}
                    <section className="ingredients-section">
                        <h2>Ingredients</h2>
                        <ul className="ingredients-list">
                            {recipe.ingredients.map((ing, index) => (
                                <li
                                    key={index}
                                    className={`ingredient-item ${checkedIngredients.includes(index) ? 'checked' : ''}`}
                                    onClick={() => toggleIngredient(index)}
                                >
                                    <span className="checkbox">
                                        {checkedIngredients.includes(index) ? '✓' : ''}
                                    </span>
                                    <span className="ingredient-text">
                                        <strong>{ing.quantity} {ing.unit}</strong> {ing.item}
                                        {ing.notes && <span className="ingredient-notes"> ({ing.notes})</span>}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Instructions */}
                    <section className="instructions-section">
                        <h2>Instructions</h2>
                        <ol className="instructions-list">
                            {recipe.instructions.map((step, index) => (
                                <li
                                    key={index}
                                    className={`instruction-item ${checkedSteps.includes(index) ? 'checked' : ''}`}
                                    onClick={() => toggleStep(index)}
                                >
                                    <span className="step-number">{index + 1}</span>
                                    <span className="step-text">{step}</span>
                                    <span className="step-check">
                                        {checkedSteps.includes(index) ? '✓' : ''}
                                    </span>
                                </li>
                            ))}
                        </ol>
                    </section>
                </div>

                {/* Source */}
                {recipe.sourceUrl && (
                    <div className="recipe-source">
                        <span>Source: </span>
                        <a href={recipe.sourceUrl} target="_blank" rel="noopener noreferrer">
                            {recipe.sourceUrl}
                        </a>
                    </div>
                )}
            </div>
        </div>
    )
}
