# Product Requirements Document: FlavorVault

## Product Vision
FlavorVault is a personal recipe management and meal planning application that helps home cooks organize their favorite recipes, plan weekly meals, and generate smart shopping lists. Users can save recipes from anywhere, tag them by cuisine or dietary preferences, and build meal plans that automatically create grocery lists.

## Problem Statement
Home cooks struggle with recipe organization across multiple platforms (bookmarks, screenshots, Pinterest, handwritten notes). Meal planning is time-consuming, and creating shopping lists requires manually reviewing multiple recipes. FlavorVault centralizes recipe storage and automates meal planning workflows.

---

## Core Requirements

### 1. Web Application Frontend

#### Landing Page (Public)
**Vibe Description:**
"Create an appetizing landing page with warm, food-inspired colors (cream, sage green, terracotta accents). Hero section shows a beautiful food photo montage and headline explaining FlavorVault in one line. Two prominent CTAs: 'Start Cooking' and 'Sign In'. Include 3-4 feature highlights with icons (save recipes, plan meals, generate lists, organize collections)."

**Key Elements:**
- Hero headline: "Your recipes, organized. Your meals, planned."
- Feature highlights (4 icons with short descriptions)
- CTA buttons for signup/login
- Sample recipe cards preview
- Responsive design that works on mobile and desktop

#### Recipe Collection (Authenticated Users)
**Vibe Description:**
"Main dashboard displays user's recipe collection in a Pinterest-style grid. Each recipe card shows a photo (if available), title, cuisine tag, and quick-view prep time. Search bar at top with filter chips for tags (Italian, Vegetarian, Quick Meals, etc.). Floating '+' button to add new recipe. Clean, visual-first design that makes you want to cook."

**Key Elements:**
- Masonry/grid layout of recipe cards
- Search functionality (by title, ingredients, tags)
- Filter by cuisine, dietary restriction, meal type, prep time
- Quick actions: favorite, add to meal plan, delete
- "Add Recipe" floating action button
- Navigation: My Recipes, Meal Plans, Shopping List, Profile

#### Add/Edit Recipe Form
**Vibe Description:**
"Simple, step-by-step form that doesn't feel overwhelming. Fields for recipe name, photo URL, ingredients (add multiple with + button), instructions (numbered steps), prep/cook time, servings, and tags. Option to paste a recipe URL and auto-import (future feature). Save as draft or publish to collection."

**Key Elements:**
- Recipe name (required)
- Photo URL or upload (optional)
- Ingredients list (dynamic add/remove)
- Instructions (numbered steps, dynamic add/remove)
- Prep time, cook time, servings (all optional)
- Tag selection (multi-select: cuisine, dietary, meal type)
- Source URL (optional, for attribution)
- Save button

#### Recipe Detail View
**Vibe Description:**
"Full-screen recipe view optimized for cooking. Large photo at top, title, then ingredients list and instructions side-by-side (desktop) or stacked (mobile). Each instruction step has a checkbox so you can track progress while cooking. Buttons to edit, delete, or add to meal plan. Print-friendly format."

**Key Elements:**
- Hero image
- Recipe metadata (servings, times, tags)
- Ingredients list with checkboxes
- Step-by-step instructions with checkboxes
- Edit, Delete, Add to Meal Plan buttons
- Print view option

#### Meal Planner
**Vibe Description:**
"Weekly calendar view showing 7 days. Each day has slots for breakfast, lunch, dinner. Drag recipes from collection into calendar slots, or click '+' to browse and add. Shows mini recipe cards in each slot. Generate shopping list button at top pulls all ingredients from week's recipes. Simple and visual."

**Key Elements:**
- 7-day calendar grid
- 3 meal slots per day (breakfast, lunch, dinner)
- Drag-and-drop recipe assignment
- Quick add from recipe collection
- Clear/remove meal functionality
- "Generate Shopping List" button
- Previous/Next week navigation

#### Shopping List
**Vibe Description:**
"Auto-generated list from meal plan, grouped by category (produce, dairy, meat, pantry, etc.). Each item has a checkbox. Users can manually add items not from recipes. Mark items as purchased with a tap. Clear completed items button. Export as text or print."

**Key Elements:**
- Categorized ingredient list
- Checkboxes for each item
- Manual add item input
- Category grouping (auto-detected or manual)
- Clear completed button
- Export/print functionality
- Date range indicator (which meal plan generated this)

#### Profile & Settings
**Vibe Description:**
"Clean profile page showing account email, member since date, and collection stats (total recipes, favorite cuisines, most-cooked meals). Settings for dietary restrictions (to filter recipes), measurement preferences (metric/imperial), and account management (change password, delete account)."

**Key Elements:**
- Account information display
- Recipe collection statistics
- Dietary preference settings
- Measurement unit preference
- Change password form
- Delete account option (with confirmation)
- Logout button

---

### 2. User Authentication

**Vibe Description:**
"Implement secure user authentication so each person's recipe collection remains private. Users sign up with email and password, log in to access their recipes, and stay logged in across sessions. Use industry-standard security practices."

**Requirements:**
- **Sign Up Flow:**
  - Email validation (proper format)
  - Password requirements (minimum 8 characters, at least one number)
  - Password confirmation field
  - Duplicate email prevention
  - Automatic login after successful signup

- **Login Flow:**
  - Email and password fields
  - "Remember me" option
  - Error messages for invalid credentials
  - Redirect to recipe collection on success

- **Session Management:**
  - Secure session cookies/tokens
  - Automatic logout after 30 days of inactivity
  - Protected routes (redirect to login if not authenticated)
  - Persistent login across browser sessions

- **Security Features:**
  - Password hashing (bcrypt or Argon2)
  - Protection against SQL injection
  - CSRF protection
  - Rate limiting on login attempts (prevent brute force)
  - Email verification (optional for MVP)

---

### 3. Database Design

**Vibe Description:**
"Set up a relational database that stores user accounts, recipes, meal plans, and shopping lists. Design normalized tables with proper relationships: users own recipes, recipes belong to meal plans, meal plans generate shopping lists."

#### Schema

**Users Table:**
```
users
├── id (primary key, UUID)
├── email (unique, not null)
├── password_hash (not null)
├── display_name (optional)
├── dietary_preferences (JSON: vegetarian, vegan, gluten-free, etc.)
├── measurement_preference (enum: metric/imperial, default: imperial)
├── created_at (timestamp)
└── updated_at (timestamp)
```

**Recipes Table:**
```
recipes
├── id (primary key, UUID)
├── user_id (foreign key → users.id)
├── title (not null, max 200 chars)
├── description (text, optional)
├── photo_url (text, optional)
├── ingredients (JSON array of objects: {item, quantity, unit})
├── instructions (JSON array of strings, numbered steps)
├── prep_time_minutes (integer, optional)
├── cook_time_minutes (integer, optional)
├── servings (integer, optional)
├── tags (JSON array: [cuisine, dietary, meal_type])
├── source_url (text, optional)
├── is_favorite (boolean, default: false)
├── created_at (timestamp)
└── updated_at (timestamp)
```

**Meal Plans Table:**
```
meal_plans
├── id (primary key, UUID)
├── user_id (foreign key → users.id)
├── week_start_date (date, not null)
├── meals (JSON object: {day: {breakfast: recipe_id, lunch: recipe_id, dinner: recipe_id}})
├── created_at (timestamp)
└── updated_at (timestamp)
```

**Shopping Lists Table:**
```
shopping_lists
├── id (primary key, UUID)
├── user_id (foreign key → users.id)
├── meal_plan_id (foreign key → meal_plans.id, nullable)
├── items (JSON array of objects: {item, quantity, unit, category, purchased})
├── week_start_date (date, for reference)
├── created_at (timestamp)
└── updated_at (timestamp)
```

**Indexes:**
- `users.email` (unique, for login lookups)
- `recipes.user_id` (for fetching user's recipes)
- `recipes.tags` (GIN index for tag filtering, if using PostgreSQL)
- `meal_plans.user_id, week_start_date` (composite, for fetching weekly plans)
- `shopping_lists.user_id` (for fetching user's lists)

**Constraints:**
- Cascade delete: when user is deleted, delete all their recipes, meal plans, and shopping lists
- One meal plan per user per week (unique constraint on user_id + week_start_date)
- Recipe ingredients stored as JSON for flexibility

**Alternative: Firebase Firestore Schema:**
```
users/{userId}
  - email
  - passwordHash (handled by Firebase Auth)
  - displayName
  - dietaryPreferences
  - measurementPreference
  - createdAt

recipes/{recipeId}
  - userId
  - title
  - description
  - photoUrl
  - ingredients (array)
  - instructions (array)
  - prepTime, cookTime, servings
  - tags (array)
  - sourceUrl
  - isFavorite
  - createdAt, updatedAt

mealPlans/{mealPlanId}
  - userId
  - weekStartDate
  - meals (map)
  - createdAt, updatedAt

shoppingLists/{listId}
  - userId
  - mealPlanId
  - items (array)
  - weekStartDate
  - createdAt, updatedAt
```

---

## Technical Stack

### Recommended Approach:
- **Frontend:** React with Tailwind CSS
- **Backend:** Node.js with Express.js
- **Database:** PostgreSQL (recommended) or Firebase Firestore
- **Auth:** Firebase Authentication or Passport.js with JWT
- **File Storage:** Cloudinary or Firebase Storage (for recipe photos)
- **Hosting:** 
  - Frontend: Vercel or Netlify
  - Backend: Railway, Render, or Google Cloud Run
  - Database: Supabase (PostgreSQL) or Firebase

### Firebase-Based Stack (Simplified):
- **Frontend:** React with Tailwind CSS
- **Auth:** Firebase Authentication
- **Database:** Firestore
- **Storage:** Firebase Storage
- **Hosting:** Firebase Hosting

**Vibe Description for Firebase:**
"Use Firebase to handle all backend complexity. Firebase Authentication manages users, Firestore stores all data with real-time sync, and Firebase Storage handles recipe images. No separate backend server needed—everything runs through Firebase SDK calls from the React frontend."

---

## User Stories

### Recipe Management
1. **As a home cook**, I want to add recipes with ingredients and instructions so that I can digitize my collection.

2. **As a user**, I want to upload or link photos to my recipes so that I can remember what dishes look like.

3. **As a user**, I want to tag recipes by cuisine and dietary restrictions so that I can filter my collection.

4. **As a user**, I want to search my recipes by title or ingredients so that I can quickly find what I need.

5. **As a user**, I want to edit or delete recipes so that I can keep my collection accurate.

### Meal Planning
6. **As a meal planner**, I want to drag recipes into a weekly calendar so that I can plan breakfasts, lunches, and dinners.

7. **As a user**, I want to view previous and upcoming weeks so that I can plan ahead or reference past meals.

8. **As a busy parent**, I want to quickly assign recipes to meal slots without complicated workflows.

### Shopping Lists
9. **As a shopper**, I want to generate a shopping list from my meal plan so that I don't have to manually compile ingredients.

10. **As a user in a store**, I want to check off items as I shop so that I can track what's in my cart.

11. **As a user**, I want to add non-recipe items to my shopping list so that I can manage all groceries in one place.

12. **As a user**, I want to see ingredients grouped by category (produce, dairy, etc.) so that shopping is more efficient.

### Account Management
13. **As a new user**, I want to create an account so that my recipes are saved and accessible anywhere.

14. **As a returning user**, I want to stay logged in so that I can quickly access my recipes.

---

## Success Metrics

### MVP Goals:
- ✅ User signup and login with email/password
- ✅ Create, read, update, delete recipes
- ✅ Recipe collection view with search and filtering
- ✅ Weekly meal planner with recipe assignment
- ✅ Auto-generated shopping list from meal plan
- ✅ Responsive design (mobile and desktop)
- ✅ Data persistence and user isolation

### Post-MVP Goals:
- Recipe import from URLs (web scraping)
- Recipe sharing between users
- Cooking mode (step-by-step with timers)
- Nutritional information calculation
- Recipe rating and notes
- Multiple meal plan templates

---

## Development Phases

### Phase 1: Foundation (Week 1)
**Vibe: "Get the skeleton up and running"**
- Project setup (React + Firebase or Express)
- Database initialization and schema creation
- Static UI components for all major pages
- Navigation and routing between pages

### Phase 2: Authentication (Week 1-2)
**Vibe: "Lock down user access"**
- Implement Firebase Auth or custom auth with JWT
- Signup and login forms with validation
- Protected routes and session management
- User profile page

### Phase 3: Recipe CRUD (Week 2-3)
**Vibe: "Build the core recipe functionality"**
- Add recipe form with dynamic fields
- Recipe detail view
- Edit and delete functionality
- Recipe collection grid view
- Search and filter implementation

### Phase 4: Meal Planning (Week 3-4)
**Vibe: "Make meal planning visual and easy"**
- Weekly calendar component
- Recipe assignment to meal slots
- Drag-and-drop functionality (optional)
- Previous/next week navigation

### Phase 5: Shopping Lists (Week 4)
**Vibe: "Connect meal plans to grocery shopping"**
- Auto-generate shopping list from meal plan
- Ingredient aggregation and categorization
- Checkbox functionality for items
- Manual item addition

### Phase 6: Polish & Deploy (Week 5)
**Vibe: "Make it beautiful and ship it"**
- Responsive design refinements
- Loading states and error handling
- Performance optimization
- Deployment to production
- User testing and bug fixes

---

## API Endpoints (If Building Custom Backend)

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Authenticate user
- `POST /api/auth/logout` - End user session
- `GET /api/auth/me` - Get current user info

### Recipes
- `GET /api/recipes` - Get all recipes for logged-in user (with filters)
- `GET /api/recipes/:id` - Get single recipe details
- `POST /api/recipes` - Create new recipe
- `PUT /api/recipes/:id` - Update existing recipe
- `DELETE /api/recipes/:id` - Delete recipe

### Meal Plans
- `GET /api/meal-plans` - Get meal plans (query by week)
- `GET /api/meal-plans/:id` - Get specific meal plan
- `POST /api/meal-plans` - Create new meal plan
- `PUT /api/meal-plans/:id` - Update meal plan
- `DELETE /api/meal-plans/:id` - Delete meal plan

### Shopping Lists
- `GET /api/shopping-lists` - Get shopping lists for user
- `POST /api/shopping-lists/generate` - Generate from meal plan
- `PUT /api/shopping-lists/:id` - Update list (mark items, add items)
- `DELETE /api/shopping-lists/:id` - Delete list

---

## UI/UX Guidelines

### Design Principles
1. **Visual-first**: Recipe cards should emphasize photos
2. **Minimal friction**: Adding recipes should take < 2 minutes
3. **Mobile-optimized**: Many users will cook from their phones
4. **Forgiving**: Easy to undo/edit mistakes
5. **Scannable**: Use clear hierarchy and whitespace

### Color Palette
- Primary: Sage green (#9CAF88)
- Secondary: Terracotta (#E07A5F)
- Neutral: Cream (#F4F1DE)
- Text: Charcoal (#3D3D3D)
- Accent: Warm orange (#F2CC8F)

### Typography
- Headings: Playfair Display or similar serif (elegant, food-editorial feel)
- Body: Inter or similar sans-serif (clean, readable)
- Recipe titles: Medium weight, 20-24px
- Body text: Regular weight, 16px

### Component Library
- Use shadcn/ui or Material-UI for consistent components
- Custom styling with Tailwind CSS
- Icons: Lucide React or Heroicons

---

## Data Models (Detailed)

### Recipe Ingredient Object
```json
{
  "item": "olive oil",
  "quantity": 2,
  "unit": "tbsp",
  "notes": "extra virgin"
}
```

### Meal Plan Structure
```json
{
  "monday": {
    "breakfast": "recipe-uuid-123",
    "lunch": "recipe-uuid-456",
    "dinner": null
  },
  "tuesday": {
    "breakfast": null,
    "lunch": "recipe-uuid-789",
    "dinner": "recipe-uuid-101"
  }
  // ... rest of week
}
```

### Shopping List Item
```json
{
  "item": "roma tomatoes",
  "quantity": 6,
  "unit": "whole",
  "category": "produce",
  "purchased": false,
  "recipeIds": ["recipe-uuid-123", "recipe-uuid-456"]
}
```

---

## Security Considerations

### Authentication
- Never store passwords in plain text
- Use bcrypt or Argon2 for password hashing
- Implement rate limiting on login endpoints (5 attempts per 15 minutes)
- Use HTTPS in production
- Implement CSRF tokens for state-changing operations

### Data Access
- Always verify user ownership before returning recipe data
- Use parameterized queries to prevent SQL injection
- Validate and sanitize all user inputs
- Implement row-level security (if using Supabase)

### File Uploads
- Validate file types (images only)
- Limit file sizes (max 5MB per image)
- Scan for malware if allowing uploads
- Use signed URLs for secure access

---

## Testing Strategy

### Unit Tests
- Recipe CRUD operations
- Ingredient parsing and aggregation
- Shopping list generation logic
- User authentication flows

### Integration Tests
- API endpoint functionality
- Database queries and relationships
- Authentication middleware

### E2E Tests (using Cypress or Playwright)
- Complete user signup and login flow
- Add recipe and view in collection
- Create meal plan and generate shopping list
- Mobile responsive behavior

---

## Future Enhancements

### V2 Features
- **Recipe Import**: Paste URL and auto-extract recipe data
- **Recipe Scaling**: Adjust servings and auto-calculate ingredients
- **Cooking Mode**: Step-by-step view with timers
- **Nutritional Info**: Calculate calories, macros per serving
- **Recipe Sharing**: Share recipes with other FlavorVault users
- **Collections**: Organize recipes into folders/collections
- **Recipe Notes**: Add personal modifications or ratings

### V3 Features
- **Social Features**: Follow other cooks, share meal plans
- **Meal Suggestions**: AI-powered meal planning based on preferences
- **Inventory Tracking**: Track pantry items, suggest recipes
- **Voice Control**: Add ingredients hands-free while cooking
- **Smart Scaling**: Adjust shopping lists based on what you have
- **Recipe AI**: Generate recipes based on ingredients you have

---

## Deployment Checklist

### Pre-Launch
- [ ] Set up production database
- [ ] Configure environment variables
- [ ] Set up error tracking (Sentry)
- [ ] Set up analytics (Google Analytics or Plausible)
- [ ] Configure CDN for images (Cloudinary)
- [ ] Set up automated backups
- [ ] Write deployment documentation

### Launch
- [ ] Deploy frontend to Vercel/Netlify
- [ ] Deploy backend to Railway/Render
- [ ] Point domain to production
- [ ] Enable SSL certificate
- [ ] Test all critical user flows in production
- [ ] Monitor error rates and performance

### Post-Launch
- [ ] Set up user feedback mechanism
- [ ] Monitor usage metrics
- [ ] Address critical bugs within 24 hours
- [ ] Plan first iteration based on user feedback

---

## Conclusion

FlavorVault solves a real problem for home cooks: fragmented recipe storage and tedious meal planning. By combining recipe management, meal planning, and shopping list generation in one intuitive app, FlavorVault streamlines the entire cooking workflow.

The tech stack leverages modern tools (React, Firebase/PostgreSQL, Tailwind) to deliver a responsive, performant experience. The database design supports future features like recipe sharing and nutritional tracking while keeping the MVP scope achievable.

**Core Value Proposition**: Save recipes once, plan meals visually, shop with confidence.
