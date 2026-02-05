import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { categorizeIngredient } from '../data/mockRecipes'
import './ShoppingListPage.css'

export default function ShoppingListPage() {
    const { state, toggleShoppingItem, addShoppingItem, clearPurchased } = useApp()
    const [newItem, setNewItem] = useState('')
    const [newCategory, setNewCategory] = useState('Other')

    const categories = ['Produce', 'Dairy', 'Meat & Seafood', 'Pantry', 'Grains', 'Canned Goods', 'Other']

    // Group items by category
    const groupedItems = state.shoppingList.reduce((acc, item, index) => {
        const category = categorizeIngredient(item)
        if (!acc[category]) acc[category] = []
        acc[category].push({ ...item, index })
        return acc
    }, {})

    const handleAddItem = (e) => {
        e.preventDefault()
        if (newItem.trim()) {
            addShoppingItem({
                item: newItem.trim(),
                quantity: 1,
                unit: '',
                category: newCategory,
                purchased: false
            })
            setNewItem('')
        }
    }

    const completedCount = state.shoppingList.filter(item => item.purchased).length
    const totalCount = state.shoppingList.length

    return (
        <div className="shopping-list-page">
            <header className="page-header">
                <div className="header-left">
                    <h1>Shopping List</h1>
                    {totalCount > 0 && (
                        <p className="list-progress">
                            {completedCount} of {totalCount} items checked
                        </p>
                    )}
                </div>
                {completedCount > 0 && (
                    <button className="btn btn-outline" onClick={clearPurchased}>
                        Clear Completed
                    </button>
                )}
            </header>

            {/* Progress Bar */}
            {totalCount > 0 && (
                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{ width: `${(completedCount / totalCount) * 100}%` }}
                    ></div>
                </div>
            )}

            {/* Add Item Form */}
            <form onSubmit={handleAddItem} className="add-item-form">
                <input
                    type="text"
                    className="input"
                    placeholder="Add an item..."
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                />
                <select
                    className="input category-select"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                >
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
                <button type="submit" className="btn btn-primary">
                    Add
                </button>
            </form>

            {/* Shopping List */}
            {totalCount > 0 ? (
                <div className="shopping-categories">
                    {categories.map(category => {
                        const items = groupedItems[category]
                        if (!items || items.length === 0) return null

                        return (
                            <div key={category} className="category-section">
                                <h2 className="category-title">
                                    <span className="category-icon">
                                        {category === 'Produce' ? '🥬' :
                                            category === 'Dairy' ? '🥛' :
                                                category === 'Meat & Seafood' ? '🥩' :
                                                    category === 'Pantry' ? '🫙' :
                                                        category === 'Grains' ? '🌾' :
                                                            category === 'Canned Goods' ? '🥫' : '📦'}
                                    </span>
                                    {category}
                                    <span className="category-count">{items.length}</span>
                                </h2>
                                <ul className="item-list">
                                    {items.map((item) => (
                                        <li
                                            key={item.index}
                                            className={`shopping-item ${item.purchased ? 'purchased' : ''}`}
                                            onClick={() => toggleShoppingItem(item.index)}
                                        >
                                            <span className="item-checkbox">
                                                {item.purchased ? '✓' : ''}
                                            </span>
                                            <span className="item-details">
                                                <span className="item-name">
                                                    {item.quantity > 0 && <strong>{item.quantity} {item.unit}</strong>} {item.item}
                                                </span>
                                                {item.notes && <span className="item-notes">{item.notes}</span>}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )
                    })}
                </div>
            ) : (
                <div className="empty-state">
                    <div className="empty-icon">🛒</div>
                    <h3>Your shopping list is empty</h3>
                    <p>Generate a list from your meal plan, or add items manually above.</p>
                </div>
            )}
        </div>
    )
}
