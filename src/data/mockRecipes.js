export const mockRecipes = [
    {
        id: 'recipe-1',
        title: 'Classic Margherita Pizza',
        description: 'A timeless Italian pizza with fresh mozzarella, tomatoes, and basil.',
        photoUrl: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=800',
        ingredients: [
            { item: 'pizza dough', quantity: 1, unit: 'ball', notes: 'store-bought or homemade' },
            { item: 'San Marzano tomatoes', quantity: 1, unit: 'can', notes: 'crushed' },
            { item: 'fresh mozzarella', quantity: 8, unit: 'oz', notes: 'sliced' },
            { item: 'fresh basil leaves', quantity: 10, unit: 'leaves', notes: '' },
            { item: 'olive oil', quantity: 2, unit: 'tbsp', notes: 'extra virgin' },
            { item: 'salt', quantity: 1, unit: 'tsp', notes: '' },
            { item: 'garlic', quantity: 2, unit: 'cloves', notes: 'minced' }
        ],
        instructions: [
            'Preheat oven to 475°F (245°C) with a pizza stone if you have one.',
            'Crush the tomatoes by hand and mix with minced garlic, olive oil, and salt.',
            'Stretch the pizza dough into a 12-inch circle on a floured surface.',
            'Spread the tomato sauce evenly, leaving a 1-inch border.',
            'Arrange mozzarella slices on top of the sauce.',
            'Bake for 12-15 minutes until the crust is golden and cheese is bubbly.',
            'Top with fresh basil leaves and drizzle with olive oil before serving.'
        ],
        prepTimeMinutes: 20,
        cookTimeMinutes: 15,
        servings: 4,
        tags: ['Italian', 'Dinner', 'Vegetarian'],
        sourceUrl: '',
        isFavorite: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'recipe-2',
        title: 'Honey Garlic Salmon',
        description: 'Tender salmon fillets glazed with a sweet and savory honey garlic sauce.',
        photoUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800',
        ingredients: [
            { item: 'salmon fillets', quantity: 4, unit: 'pieces', notes: '6 oz each' },
            { item: 'honey', quantity: 3, unit: 'tbsp', notes: '' },
            { item: 'soy sauce', quantity: 2, unit: 'tbsp', notes: 'low sodium' },
            { item: 'garlic', quantity: 4, unit: 'cloves', notes: 'minced' },
            { item: 'lemon juice', quantity: 1, unit: 'tbsp', notes: 'fresh' },
            { item: 'butter', quantity: 2, unit: 'tbsp', notes: '' },
            { item: 'salt and pepper', quantity: 1, unit: 'pinch', notes: 'to taste' }
        ],
        instructions: [
            'Pat salmon dry and season with salt and pepper.',
            'In a small bowl, whisk together honey, soy sauce, garlic, and lemon juice.',
            'Heat butter in a large skillet over medium-high heat.',
            'Add salmon fillets skin-side up and cook for 4 minutes until golden.',
            'Flip salmon and pour the honey garlic sauce over the top.',
            'Cook for another 4-5 minutes, basting with the sauce.',
            'Serve immediately with the pan sauce drizzled on top.'
        ],
        prepTimeMinutes: 10,
        cookTimeMinutes: 12,
        servings: 4,
        tags: ['Seafood', 'Dinner', 'Quick Meals', 'Gluten-Free'],
        sourceUrl: '',
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'recipe-3',
        title: 'Greek Yogurt Parfait',
        description: 'A healthy breakfast parfait with creamy yogurt, fresh berries, and crunchy granola.',
        photoUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800',
        ingredients: [
            { item: 'Greek yogurt', quantity: 2, unit: 'cups', notes: 'plain or vanilla' },
            { item: 'mixed berries', quantity: 1, unit: 'cup', notes: 'strawberries, blueberries, raspberries' },
            { item: 'granola', quantity: 0.5, unit: 'cup', notes: '' },
            { item: 'honey', quantity: 2, unit: 'tbsp', notes: '' },
            { item: 'chia seeds', quantity: 1, unit: 'tbsp', notes: 'optional' }
        ],
        instructions: [
            'Layer half the Greek yogurt in the bottom of two glasses or bowls.',
            'Add half the berries on top of the yogurt.',
            'Sprinkle with half the granola.',
            'Repeat with remaining yogurt, berries, and granola.',
            'Drizzle with honey and sprinkle chia seeds on top.',
            'Serve immediately for best texture.'
        ],
        prepTimeMinutes: 5,
        cookTimeMinutes: 0,
        servings: 2,
        tags: ['Breakfast', 'Healthy', 'Vegetarian', 'Quick Meals'],
        sourceUrl: '',
        isFavorite: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'recipe-4',
        title: 'Chicken Tikka Masala',
        description: 'Creamy, aromatic curry with tender chicken pieces in a rich tomato-based sauce.',
        photoUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800',
        ingredients: [
            { item: 'chicken breast', quantity: 1.5, unit: 'lbs', notes: 'cut into cubes' },
            { item: 'plain yogurt', quantity: 1, unit: 'cup', notes: 'for marinade' },
            { item: 'garam masala', quantity: 2, unit: 'tbsp', notes: '' },
            { item: 'turmeric', quantity: 1, unit: 'tsp', notes: '' },
            { item: 'tomato sauce', quantity: 2, unit: 'cups', notes: '' },
            { item: 'heavy cream', quantity: 1, unit: 'cup', notes: '' },
            { item: 'onion', quantity: 1, unit: 'large', notes: 'diced' },
            { item: 'garlic', quantity: 4, unit: 'cloves', notes: 'minced' },
            { item: 'ginger', quantity: 1, unit: 'tbsp', notes: 'grated' },
            { item: 'cilantro', quantity: 0.25, unit: 'cup', notes: 'for garnish' }
        ],
        instructions: [
            'Marinate chicken in yogurt, half the garam masala, and turmeric for at least 1 hour.',
            'Thread chicken onto skewers and grill or broil until charred, about 10 minutes.',
            'In a large pan, sauté onion until soft, then add garlic and ginger.',
            'Add remaining garam masala and cook for 1 minute until fragrant.',
            'Pour in tomato sauce and simmer for 15 minutes.',
            'Stir in heavy cream and add the cooked chicken.',
            'Simmer for 10 more minutes until sauce thickens.',
            'Garnish with fresh cilantro and serve with rice or naan.'
        ],
        prepTimeMinutes: 75,
        cookTimeMinutes: 40,
        servings: 6,
        tags: ['Indian', 'Dinner', 'Spicy'],
        sourceUrl: '',
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'recipe-5',
        title: 'Avocado Toast with Poached Egg',
        description: 'Trendy yet timeless - creamy avocado on crispy toast topped with a perfectly poached egg.',
        photoUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800',
        ingredients: [
            { item: 'sourdough bread', quantity: 2, unit: 'slices', notes: 'thick cut' },
            { item: 'ripe avocado', quantity: 1, unit: 'whole', notes: '' },
            { item: 'eggs', quantity: 2, unit: 'large', notes: 'fresh' },
            { item: 'white vinegar', quantity: 1, unit: 'tbsp', notes: 'for poaching' },
            { item: 'red pepper flakes', quantity: 0.25, unit: 'tsp', notes: '' },
            { item: 'salt and pepper', quantity: 1, unit: 'pinch', notes: 'to taste' },
            { item: 'lemon juice', quantity: 1, unit: 'tsp', notes: '' }
        ],
        instructions: [
            'Toast the sourdough bread until golden and crispy.',
            'Mash the avocado with lemon juice, salt, and pepper.',
            'Bring water to a gentle simmer and add vinegar.',
            'Create a whirlpool and carefully drop in an egg, cook for 3 minutes.',
            'Remove poached egg with a slotted spoon.',
            'Spread mashed avocado on toast and top with poached egg.',
            'Season with red pepper flakes, salt, and pepper.'
        ],
        prepTimeMinutes: 5,
        cookTimeMinutes: 10,
        servings: 2,
        tags: ['Breakfast', 'Healthy', 'Vegetarian', 'Quick Meals'],
        sourceUrl: '',
        isFavorite: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'recipe-6',
        title: 'Thai Green Curry',
        description: 'Fragrant and spicy Thai curry with vegetables and coconut milk.',
        photoUrl: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800',
        ingredients: [
            { item: 'green curry paste', quantity: 3, unit: 'tbsp', notes: '' },
            { item: 'coconut milk', quantity: 2, unit: 'cans', notes: '13.5 oz each' },
            { item: 'chicken thighs', quantity: 1, unit: 'lb', notes: 'sliced' },
            { item: 'bamboo shoots', quantity: 1, unit: 'can', notes: 'drained' },
            { item: 'Thai basil', quantity: 0.5, unit: 'cup', notes: '' },
            { item: 'fish sauce', quantity: 2, unit: 'tbsp', notes: '' },
            { item: 'brown sugar', quantity: 1, unit: 'tbsp', notes: '' },
            { item: 'bell peppers', quantity: 2, unit: 'medium', notes: 'sliced' }
        ],
        instructions: [
            'Heat 2 tbsp coconut cream in a wok until it starts to separate.',
            'Add green curry paste and fry for 2 minutes until fragrant.',
            'Add chicken and stir-fry until almost cooked through.',
            'Pour in remaining coconut milk and bring to a simmer.',
            'Add bamboo shoots and bell peppers, cook for 5 minutes.',
            'Season with fish sauce and brown sugar.',
            'Stir in Thai basil and serve over jasmine rice.'
        ],
        prepTimeMinutes: 15,
        cookTimeMinutes: 25,
        servings: 4,
        tags: ['Thai', 'Dinner', 'Spicy', 'Gluten-Free'],
        sourceUrl: '',
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
]

export const cuisineTags = ['Italian', 'Indian', 'Thai', 'Mexican', 'American', 'Mediterranean', 'Japanese', 'Chinese']
export const dietaryTags = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Paleo']
export const mealTypeTags = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert']
export const otherTags = ['Quick Meals', 'Healthy', 'Spicy', 'Comfort Food', 'Seafood']

export const allTags = [...cuisineTags, ...dietaryTags, ...mealTypeTags, ...otherTags]

export const ingredientCategories = {
    'Produce': ['tomato', 'onion', 'garlic', 'basil', 'cilantro', 'ginger', 'pepper', 'avocado', 'lemon', 'berries', 'bamboo'],
    'Dairy': ['mozzarella', 'cheese', 'yogurt', 'cream', 'butter', 'milk', 'egg'],
    'Meat & Seafood': ['chicken', 'salmon', 'beef', 'pork', 'fish'],
    'Pantry': ['olive oil', 'soy sauce', 'honey', 'salt', 'pepper', 'sugar', 'flour', 'vinegar', 'curry', 'garam masala', 'turmeric'],
    'Grains': ['bread', 'rice', 'pasta', 'dough', 'granola', 'naan'],
    'Canned Goods': ['tomato sauce', 'coconut milk', 'fish sauce']
}

export function categorizeIngredient(ingredient) {
    const lowerItem = ingredient.item.toLowerCase()
    for (const [category, keywords] of Object.entries(ingredientCategories)) {
        if (keywords.some(kw => lowerItem.includes(kw))) {
            return category
        }
    }
    return 'Other'
}
