import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import RecipesPage from './pages/RecipesPage'
import RecipeDetailPage from './pages/RecipeDetailPage'
import AddRecipePage from './pages/AddRecipePage'
import MealPlannerPage from './pages/MealPlannerPage'
import ShoppingListPage from './pages/ShoppingListPage'
import ProfilePage from './pages/ProfilePage'
import AuthPage from './pages/AuthPage'

function App() {
    return (
        <AppProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/auth" element={<AuthPage />} />
                    <Route path="/app" element={<Layout />}>
                        <Route index element={<RecipesPage />} />
                        <Route path="recipes" element={<RecipesPage />} />
                        <Route path="recipes/:id" element={<RecipeDetailPage />} />
                        <Route path="recipes/new" element={<AddRecipePage />} />
                        <Route path="recipes/:id/edit" element={<AddRecipePage />} />
                        <Route path="meal-planner" element={<MealPlannerPage />} />
                        <Route path="shopping-list" element={<ShoppingListPage />} />
                        <Route path="profile" element={<ProfilePage />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </AppProvider>
    )
}

export default App
