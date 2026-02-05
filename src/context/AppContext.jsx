import { createContext, useContext, useReducer, useEffect } from 'react'
import { mockRecipes } from '../data/mockRecipes'

const AppContext = createContext(null)

const initialState = {
    user: null,
    isAuthenticated: false,
    recipes: [],
    mealPlans: {},
    shoppingList: [],
    preferences: {
        dietary: [],
        measurement: 'imperial'
    }
}

function loadState() {
    try {
        const saved = localStorage.getItem('flavorvault_state')
        if (saved) {
            const parsed = JSON.parse(saved)
            return { ...initialState, ...parsed }
        }
    } catch (e) {
        console.error('Failed to load state:', e)
    }
    return { ...initialState, recipes: mockRecipes }
}

function appReducer(state, action) {
    switch (action.type) {
        case 'LOGIN':
            return {
                ...state,
                user: action.payload,
                isAuthenticated: true
            }
        case 'LOGOUT':
            return {
                ...state,
                user: null,
                isAuthenticated: false
            }
        case 'ADD_RECIPE':
            return {
                ...state,
                recipes: [...state.recipes, action.payload]
            }
        case 'UPDATE_RECIPE':
            return {
                ...state,
                recipes: state.recipes.map(r =>
                    r.id === action.payload.id ? action.payload : r
                )
            }
        case 'DELETE_RECIPE':
            return {
                ...state,
                recipes: state.recipes.filter(r => r.id !== action.payload)
            }
        case 'TOGGLE_FAVORITE':
            return {
                ...state,
                recipes: state.recipes.map(r =>
                    r.id === action.payload ? { ...r, isFavorite: !r.isFavorite } : r
                )
            }
        case 'SET_MEAL_PLAN':
            return {
                ...state,
                mealPlans: {
                    ...state.mealPlans,
                    [action.payload.weekKey]: action.payload.plan
                }
            }
        case 'UPDATE_MEAL_SLOT':
            const { weekKey, day, mealType, recipeId } = action.payload
            const currentPlan = state.mealPlans[weekKey] || {}
            return {
                ...state,
                mealPlans: {
                    ...state.mealPlans,
                    [weekKey]: {
                        ...currentPlan,
                        [day]: {
                            ...(currentPlan[day] || {}),
                            [mealType]: recipeId
                        }
                    }
                }
            }
        case 'GENERATE_SHOPPING_LIST':
            return {
                ...state,
                shoppingList: action.payload
            }
        case 'TOGGLE_SHOPPING_ITEM':
            return {
                ...state,
                shoppingList: state.shoppingList.map((item, idx) =>
                    idx === action.payload ? { ...item, purchased: !item.purchased } : item
                )
            }
        case 'ADD_SHOPPING_ITEM':
            return {
                ...state,
                shoppingList: [...state.shoppingList, action.payload]
            }
        case 'CLEAR_PURCHASED':
            return {
                ...state,
                shoppingList: state.shoppingList.filter(item => !item.purchased)
            }
        case 'UPDATE_PREFERENCES':
            return {
                ...state,
                preferences: { ...state.preferences, ...action.payload }
            }
        default:
            return state
    }
}

export function AppProvider({ children }) {
    const [state, dispatch] = useReducer(appReducer, null, loadState)

    // Persist state to localStorage
    useEffect(() => {
        localStorage.setItem('flavorvault_state', JSON.stringify(state))
    }, [state])

    const value = {
        state,
        dispatch,
        // Helper functions
        login: (email) => dispatch({ type: 'LOGIN', payload: { email, displayName: email.split('@')[0] } }),
        logout: () => dispatch({ type: 'LOGOUT' }),
        addRecipe: (recipe) => dispatch({ type: 'ADD_RECIPE', payload: recipe }),
        updateRecipe: (recipe) => dispatch({ type: 'UPDATE_RECIPE', payload: recipe }),
        deleteRecipe: (id) => dispatch({ type: 'DELETE_RECIPE', payload: id }),
        toggleFavorite: (id) => dispatch({ type: 'TOGGLE_FAVORITE', payload: id }),
        updateMealSlot: (weekKey, day, mealType, recipeId) =>
            dispatch({ type: 'UPDATE_MEAL_SLOT', payload: { weekKey, day, mealType, recipeId } }),
        generateShoppingList: (items) => dispatch({ type: 'GENERATE_SHOPPING_LIST', payload: items }),
        toggleShoppingItem: (index) => dispatch({ type: 'TOGGLE_SHOPPING_ITEM', payload: index }),
        addShoppingItem: (item) => dispatch({ type: 'ADD_SHOPPING_ITEM', payload: item }),
        clearPurchased: () => dispatch({ type: 'CLEAR_PURCHASED' }),
        updatePreferences: (prefs) => dispatch({ type: 'UPDATE_PREFERENCES', payload: prefs })
    }

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
    const context = useContext(AppContext)
    if (!context) {
        throw new Error('useApp must be used within AppProvider')
    }
    return context
}
