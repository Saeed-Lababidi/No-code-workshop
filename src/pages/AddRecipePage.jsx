import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { allTags, cuisineTags, dietaryTags, mealTypeTags } from '../data/mockRecipes'
import './AddRecipePage.css'

export default function AddRecipePage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { state, addRecipe, updateRecipe } = useApp()

    const isEditing = Boolean(id)
    const existingRecipe = isEditing ? state.recipes.find(r => r.id === id) : null

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        photoUrl: '',
        ingredients: [{ item: '', quantity: '', unit: '', notes: '' }],
        instructions: [''],
        prepTimeMinutes: '',
        cookTimeMinutes: '',
        servings: '',
        tags: [],
        sourceUrl: ''
    })

    useEffect(() => {
        if (existingRecipe) {
            setFormData({
                ...existingRecipe,
                prepTimeMinutes: existingRecipe.prepTimeMinutes || '',
                cookTimeMinutes: existingRecipe.cookTimeMinutes || '',
                servings: existingRecipe.servings || ''
            })
        }
    }, [existingRecipe])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleIngredientChange = (index, field, value) => {
        const newIngredients = [...formData.ingredients]
        newIngredients[index] = { ...newIngredients[index], [field]: value }
        setFormData(prev => ({ ...prev, ingredients: newIngredients }))
    }

    const addIngredient = () => {
        setFormData(prev => ({
            ...prev,
            ingredients: [...prev.ingredients, { item: '', quantity: '', unit: '', notes: '' }]
        }))
    }

    const removeIngredient = (index) => {
        if (formData.ingredients.length > 1) {
            setFormData(prev => ({
                ...prev,
                ingredients: prev.ingredients.filter((_, i) => i !== index)
            }))
        }
    }

    const handleInstructionChange = (index, value) => {
        const newInstructions = [...formData.instructions]
        newInstructions[index] = value
        setFormData(prev => ({ ...prev, instructions: newInstructions }))
    }

    const addInstruction = () => {
        setFormData(prev => ({
            ...prev,
            instructions: [...prev.instructions, '']
        }))
    }

    const removeInstruction = (index) => {
        if (formData.instructions.length > 1) {
            setFormData(prev => ({
                ...prev,
                instructions: prev.instructions.filter((_, i) => i !== index)
            }))
        }
    }

    const toggleTag = (tag) => {
        setFormData(prev => ({
            ...prev,
            tags: prev.tags.includes(tag)
                ? prev.tags.filter(t => t !== tag)
                : [...prev.tags, tag]
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const recipeData = {
            ...formData,
            id: isEditing ? id : `recipe-${Date.now()}`,
            ingredients: formData.ingredients.filter(ing => ing.item.trim()),
            instructions: formData.instructions.filter(inst => inst.trim()),
            prepTimeMinutes: formData.prepTimeMinutes ? parseInt(formData.prepTimeMinutes) : null,
            cookTimeMinutes: formData.cookTimeMinutes ? parseInt(formData.cookTimeMinutes) : null,
            servings: formData.servings ? parseInt(formData.servings) : null,
            isFavorite: existingRecipe?.isFavorite || false,
            createdAt: existingRecipe?.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }

        if (isEditing) {
            updateRecipe(recipeData)
        } else {
            addRecipe(recipeData)
        }

        navigate('/app/recipes')
    }

    const unitOptions = ['', 'tsp', 'tbsp', 'cup', 'oz', 'lb', 'g', 'kg', 'ml', 'L', 'piece', 'whole', 'clove', 'can', 'bunch', 'pinch']

    return (
        <div className="add-recipe-page">
            <header className="page-header">
                <Link to="/app/recipes" className="back-link">← Back to Recipes</Link>
                <h1>{isEditing ? 'Edit Recipe' : 'Add New Recipe'}</h1>
            </header>

            <form onSubmit={handleSubmit} className="recipe-form">
                {/* Basic Info */}
                <section className="form-section">
                    <h2>Basic Info</h2>

                    <div className="form-group">
                        <label className="label" htmlFor="title">Recipe Name *</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            className="input"
                            placeholder="e.g., Grandma's Apple Pie"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="label" htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            className="input textarea"
                            placeholder="A brief description of your recipe..."
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                        />
                    </div>

                    <div className="form-group">
                        <label className="label" htmlFor="photoUrl">Photo URL</label>
                        <input
                            type="url"
                            id="photoUrl"
                            name="photoUrl"
                            className="input"
                            placeholder="https://example.com/photo.jpg"
                            value={formData.photoUrl}
                            onChange={handleChange}
                        />
                        {formData.photoUrl && (
                            <div className="photo-preview">
                                <img src={formData.photoUrl} alt="Recipe preview" onError={(e) => e.target.style.display = 'none'} />
                            </div>
                        )}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="label" htmlFor="prepTimeMinutes">Prep Time (min)</label>
                            <input
                                type="number"
                                id="prepTimeMinutes"
                                name="prepTimeMinutes"
                                className="input"
                                min="0"
                                value={formData.prepTimeMinutes}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label className="label" htmlFor="cookTimeMinutes">Cook Time (min)</label>
                            <input
                                type="number"
                                id="cookTimeMinutes"
                                name="cookTimeMinutes"
                                className="input"
                                min="0"
                                value={formData.cookTimeMinutes}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label className="label" htmlFor="servings">Servings</label>
                            <input
                                type="number"
                                id="servings"
                                name="servings"
                                className="input"
                                min="1"
                                value={formData.servings}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </section>

                {/* Ingredients */}
                <section className="form-section">
                    <h2>Ingredients</h2>

                    <div className="ingredients-inputs">
                        {formData.ingredients.map((ing, index) => (
                            <div key={index} className="ingredient-row">
                                <input
                                    type="text"
                                    className="input qty-input"
                                    placeholder="Qty"
                                    value={ing.quantity}
                                    onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value)}
                                />
                                <select
                                    className="input unit-select"
                                    value={ing.unit}
                                    onChange={(e) => handleIngredientChange(index, 'unit', e.target.value)}
                                >
                                    {unitOptions.map(unit => (
                                        <option key={unit} value={unit}>{unit || 'Unit'}</option>
                                    ))}
                                </select>
                                <input
                                    type="text"
                                    className="input item-input"
                                    placeholder="Ingredient"
                                    value={ing.item}
                                    onChange={(e) => handleIngredientChange(index, 'item', e.target.value)}
                                />
                                <input
                                    type="text"
                                    className="input notes-input"
                                    placeholder="Notes (optional)"
                                    value={ing.notes}
                                    onChange={(e) => handleIngredientChange(index, 'notes', e.target.value)}
                                />
                                <button
                                    type="button"
                                    className="btn-icon-sm remove-btn"
                                    onClick={() => removeIngredient(index)}
                                    disabled={formData.ingredients.length === 1}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    <button type="button" className="btn btn-outline btn-sm" onClick={addIngredient}>
                        + Add Ingredient
                    </button>
                </section>

                {/* Instructions */}
                <section className="form-section">
                    <h2>Instructions</h2>

                    <div className="instructions-inputs">
                        {formData.instructions.map((step, index) => (
                            <div key={index} className="instruction-row">
                                <span className="step-num">{index + 1}</span>
                                <textarea
                                    className="input step-input"
                                    placeholder={`Step ${index + 1}...`}
                                    value={step}
                                    onChange={(e) => handleInstructionChange(index, e.target.value)}
                                    rows={2}
                                />
                                <button
                                    type="button"
                                    className="btn-icon-sm remove-btn"
                                    onClick={() => removeInstruction(index)}
                                    disabled={formData.instructions.length === 1}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    <button type="button" className="btn btn-outline btn-sm" onClick={addInstruction}>
                        + Add Step
                    </button>
                </section>

                {/* Tags */}
                <section className="form-section">
                    <h2>Tags</h2>

                    <div className="tags-group">
                        <h4>Cuisine</h4>
                        <div className="tag-options">
                            {cuisineTags.map(tag => (
                                <button
                                    key={tag}
                                    type="button"
                                    className={`tag-btn ${formData.tags.includes(tag) ? 'active' : ''}`}
                                    onClick={() => toggleTag(tag)}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="tags-group">
                        <h4>Dietary</h4>
                        <div className="tag-options">
                            {dietaryTags.map(tag => (
                                <button
                                    key={tag}
                                    type="button"
                                    className={`tag-btn ${formData.tags.includes(tag) ? 'active' : ''}`}
                                    onClick={() => toggleTag(tag)}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="tags-group">
                        <h4>Meal Type</h4>
                        <div className="tag-options">
                            {mealTypeTags.map(tag => (
                                <button
                                    key={tag}
                                    type="button"
                                    className={`tag-btn ${formData.tags.includes(tag) ? 'active' : ''}`}
                                    onClick={() => toggleTag(tag)}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Source */}
                <section className="form-section">
                    <h2>Source (Optional)</h2>

                    <div className="form-group">
                        <label className="label" htmlFor="sourceUrl">Recipe Source URL</label>
                        <input
                            type="url"
                            id="sourceUrl"
                            name="sourceUrl"
                            className="input"
                            placeholder="https://example.com/original-recipe"
                            value={formData.sourceUrl}
                            onChange={handleChange}
                        />
                    </div>
                </section>

                {/* Submit */}
                <div className="form-actions">
                    <Link to="/app/recipes" className="btn btn-ghost">Cancel</Link>
                    <button type="submit" className="btn btn-primary btn-lg">
                        {isEditing ? 'Save Changes' : 'Save Recipe'}
                    </button>
                </div>
            </form>
        </div>
    )
}
