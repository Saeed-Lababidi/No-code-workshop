import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import './MealPlannerPage.css'

export default function MealPlannerPage() {
    const { state, updateMealSlot, generateShoppingList } = useApp()

    const [currentWeekStart, setCurrentWeekStart] = useState(() => {
        const today = new Date()
        const day = today.getDay()
        const diff = today.getDate() - day
        return new Date(today.setDate(diff))
    })

    const [showRecipePicker, setShowRecipePicker] = useState(null) // { day, mealType }

    const weekKey = currentWeekStart.toISOString().split('T')[0]
    const currentPlan = state.mealPlans[weekKey] || {}

    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
    const mealTypes = ['breakfast', 'lunch', 'dinner']

    const weekDates = useMemo(() => {
        return days.map((_, index) => {
            const date = new Date(currentWeekStart)
            date.setDate(date.getDate() + index)
            return date
        })
    }, [currentWeekStart])

    const navigateWeek = (direction) => {
        const newDate = new Date(currentWeekStart)
        newDate.setDate(newDate.getDate() + (direction * 7))
        setCurrentWeekStart(newDate)
    }

    const getRecipeForSlot = (day, mealType) => {
        const recipeId = currentPlan[day]?.[mealType]
        return recipeId ? state.recipes.find(r => r.id === recipeId) : null
    }

    const handleSelectRecipe = (recipeId) => {
        if (showRecipePicker) {
            updateMealSlot(weekKey, showRecipePicker.day, showRecipePicker.mealType, recipeId)
            setShowRecipePicker(null)
        }
    }

    const handleClearSlot = (day, mealType) => {
        updateMealSlot(weekKey, day, mealType, null)
    }

    const handleGenerateShoppingList = () => {
        const ingredients = []

        days.forEach(day => {
            mealTypes.forEach(mealType => {
                const recipe = getRecipeForSlot(day, mealType)
                if (recipe) {
                    recipe.ingredients.forEach(ing => {
                        ingredients.push({
                            ...ing,
                            purchased: false,
                            recipeId: recipe.id
                        })
                    })
                }
            })
        })

        // Aggregate similar ingredients
        const aggregated = ingredients.reduce((acc, ing) => {
            const key = ing.item.toLowerCase()
            if (acc[key]) {
                acc[key].quantity = (parseFloat(acc[key].quantity) || 0) + (parseFloat(ing.quantity) || 0)
            } else {
                acc[key] = { ...ing }
            }
            return acc
        }, {})

        generateShoppingList(Object.values(aggregated))
    }

    const formatDateRange = () => {
        const start = weekDates[0]
        const end = weekDates[6]
        const options = { month: 'short', day: 'numeric' }
        return `${start.toLocaleDateString('en-US', options)} - ${end.toLocaleDateString('en-US', options)}, ${end.getFullYear()}`
    }

    return (
        <div className="meal-planner-page">
            <header className="page-header">
                <div className="header-left">
                    <h1>Meal Planner</h1>
                    <p className="week-range">{formatDateRange()}</p>
                </div>
                <div className="header-actions">
                    <Link to="/app/shopping-list" className="btn btn-primary" onClick={handleGenerateShoppingList}>
                        🛒 Generate Shopping List
                    </Link>
                </div>
            </header>

            {/* Week Navigation */}
            <div className="week-nav">
                <button className="btn btn-ghost" onClick={() => navigateWeek(-1)}>
                    ← Previous Week
                </button>
                <button className="btn btn-outline" onClick={() => setCurrentWeekStart(new Date(new Date().setDate(new Date().getDate() - new Date().getDay())))}>
                    Today
                </button>
                <button className="btn btn-ghost" onClick={() => navigateWeek(1)}>
                    Next Week →
                </button>
            </div>

            {/* Calendar Grid */}
            <div className="calendar-grid">
                {/* Header Row */}
                <div className="calendar-header">
                    <div className="header-spacer"></div>
                    {days.map((day, index) => (
                        <div key={day} className="day-header">
                            <span className="day-name">{day}</span>
                            <span className="day-date">{weekDates[index].getDate()}</span>
                        </div>
                    ))}
                </div>

                {/* Meal Rows */}
                {mealTypes.map(mealType => (
                    <div key={mealType} className="meal-row">
                        <div className="meal-label">
                            <span className="meal-icon">
                                {mealType === 'breakfast' ? '🌅' : mealType === 'lunch' ? '☀️' : '🌙'}
                            </span>
                            <span>{mealType}</span>
                        </div>
                        {days.map(day => {
                            const recipe = getRecipeForSlot(day, mealType)
                            return (
                                <div key={`${day}-${mealType}`} className="meal-slot">
                                    {recipe ? (
                                        <div className="slot-recipe">
                                            {recipe.photoUrl && (
                                                <div
                                                    className="slot-image"
                                                    style={{ backgroundImage: `url(${recipe.photoUrl})` }}
                                                ></div>
                                            )}
                                            <div className="slot-info">
                                                <Link to={`/app/recipes/${recipe.id}`} className="slot-title">
                                                    {recipe.title}
                                                </Link>
                                                <button
                                                    className="slot-remove"
                                                    onClick={() => handleClearSlot(day, mealType)}
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button
                                            className="slot-empty"
                                            onClick={() => setShowRecipePicker({ day, mealType })}
                                        >
                                            <span className="slot-plus">+</span>
                                            <span className="slot-hint">Add meal</span>
                                        </button>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                ))}
            </div>

            {/* Recipe Picker Modal */}
            {showRecipePicker && (
                <div className="modal-overlay" onClick={() => setShowRecipePicker(null)}>
                    <div className="modal recipe-picker-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>
                                Add {showRecipePicker.mealType} for {showRecipePicker.day}
                            </h3>
                            <button className="modal-close" onClick={() => setShowRecipePicker(null)}>✕</button>
                        </div>
                        <div className="modal-body">
                            {state.recipes.length > 0 ? (
                                <div className="picker-grid">
                                    {state.recipes.map(recipe => (
                                        <button
                                            key={recipe.id}
                                            className="picker-item"
                                            onClick={() => handleSelectRecipe(recipe.id)}
                                        >
                                            {recipe.photoUrl && (
                                                <div
                                                    className="picker-image"
                                                    style={{ backgroundImage: `url(${recipe.photoUrl})` }}
                                                ></div>
                                            )}
                                            <span className="picker-title">{recipe.title}</span>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="picker-empty">
                                    <p>No recipes yet!</p>
                                    <Link to="/app/recipes/new" className="btn btn-primary">
                                        Add Your First Recipe
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
