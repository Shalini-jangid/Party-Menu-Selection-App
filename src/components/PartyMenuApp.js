import React, { useState, useMemo } from 'react';
import { Search, ChefHat, Utensils, Cookie, Salad, Plus, Minus, Eye, ArrowLeft } from 'lucide-react';

// Mock data files (simulating separate JSON imports)
const dishesData = [
  // Starters
  {
    id: 1,
    name: "Paneer Tikka",
    mealType: "STARTER",
    type: "VEG",
    description: "Marinated paneer cubes grilled to perfection with aromatic spices",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=200&fit=crop",
    category: { name: "North Indian" }
  },
  {
    id: 2,
    name: "Chicken Wings",
    mealType: "STARTER",
    type: "NON-VEG",
    description: "Crispy chicken wings with tangy buffalo sauce",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=300&h=200&fit=crop",
    category: { name: "Continental" }
  },
  {
    id: 3,
    name: "Samosa",
    mealType: "STARTER",
    type: "VEG",
    description: "Crispy triangular pastries filled with spiced potatoes",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop",
    category: { name: "Indian" }
  },
  {
    id: 4,
    name: "Fish Fingers",
    mealType: "STARTER",
    type: "NON-VEG",
    description: "Crispy breaded fish strips served with tartar sauce",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=300&h=200&fit=crop",
    category: { name: "Continental" }
  },
  
  // Main Course dishes from provided data
  
  {
    categoryId: 1,
    mealType: "MAIN COURSE",
    type: "VEG",
    description: "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=200&fit=crop",
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    dishType: "CURRY",
    id: 7,
    name: "Kadhai Paneer"
  },
  {
    id: 8,
    name: "Butter Chicken",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    description: "Tender chicken in rich tomato and butter sauce",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9MpiGBtcx_76W3D7CKmu-SK-iK9NogykESQ&s",
    category: { name: "North Indian" }
  },
  {
    id: 9,
    name: "Dal Tadka",
    mealType: "MAIN COURSE",
    type: "VEG",
    description: "Yellow lentils tempered with aromatic spices",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop",
    category: { name: "North Indian" }
  },
  {
    id: 10,
    name: "Chicken Biryani",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    description: "Aromatic basmati rice cooked with spiced chicken",
    image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/01/Chicken-Biryani.jpg",
    category: { name: "North Indian" }
  },
  
  // Desserts
  {
    id: 11,
    name: "Gulab Jamun",
    mealType: "DESSERT",
    type: "VEG",
    description: "Soft milk dumplings soaked in cardamom sugar syrup",
    image: "https://media.istockphoto.com/id/521788423/photo/gulab-jamun.jpg?s=612x612&w=0&k=20&c=oMoXZUYPBZq_N8h9yqB16HsmGF4G-oEcRwEg-K8zZ0o=",
    category: { name: "Indian Sweets" }
  },
  {
    id: 12,
    name: "Chocolate Cake",
    mealType: "DESSERT",
    type: "VEG",
    description: "Rich chocolate cake with smooth chocolate frosting",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop",
    category: { name: "Western" }
  },
  {
    id: 13,
    name: "Kulfi",
    mealType: "DESSERT",
    type: "VEG",
    description: "Traditional Indian ice cream flavored with cardamom and pistachios",
    image: "https://media.istockphoto.com/id/657090194/photo/rajwari-or-rajwadi-sweet-kesar-badam-pista-kulfi-or-ice-cream-candy.jpg?s=612x612&w=0&k=20&c=qr9qpyJKBHBy9iS9nQn-0h4f-xn6rE4TUOtXiYZwkoY=",
    category: { name: "Indian Sweets" }
  },
  {
    id: 14,
    name: "Tiramisu",
    mealType: "DESSERT",
    type: "VEG",
    description: "Classic Italian dessert with coffee-soaked ladyfingers",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=200&fit=crop",
    category: { name: "Italian" }
  },
  
  // Sides
  {
    id: 15,
    name: "Naan",
    mealType: "SIDES",
    type: "VEG",
    description: "Soft leavened Indian bread baked in tandoor",
    image: "https://t4.ftcdn.net/jpg/07/18/16/87/360_F_718168709_mc2zfZw46fQxI81ifoYBEWhJwpsL5iPY.jpg",
    category: { name: "Bread" }
  },
  {
    id: 16,
    name: "Basmati Rice",
    mealType: "SIDES",
    type: "VEG",
    description: "Fragrant long-grain basmati rice",
    image: "https://www.shutterstock.com/image-photo/cooked-rice-steam-black-bowl-260nw-1483238579.jpg",
    category: { name: "Rice" }
  },
  {
    id: 17,
    name: "Mixed Raita",
    mealType: "SIDES",
    type: "VEG",
    description: "Cooling yogurt-based side dish with cucumber and mint",
    image: "https://www.ceepeespices.in/wp-content/uploads/2021/12/recipe-Mixed-Veg-Raita.jpg",
    category: { name: "Accompaniments" }
  },
  {
    id: 18,
    name: "Papad",
    mealType: "SIDES",
    type: "VEG",
    description: "Crispy thin Indian wafer made from lentil flour",
    image: "https://t4.ftcdn.net/jpg/00/55/23/19/360_F_55231952_mE2OfUMAO3d4fkG92NYKNaWtj2cEdVgF.jpg",
    category: { name: "Accompaniments" }
  }
];

const ingredientsData = {
  1: {
    ingredients: [
      { name: "Paneer", quantity: "250g" },
      { name: "Yogurt", quantity: "2 tbsp" },
      { name: "Ginger-garlic paste", quantity: "1 tbsp" },
      { name: "Red chili powder", quantity: "1 tsp" },
      { name: "Garam masala", quantity: "1/2 tsp" },
      { name: "Cumin powder", quantity: "1/2 tsp" },
      { name: "Salt", quantity: "to taste" },
      { name: "Oil", quantity: "2 tbsp" }
    ]
  },
  2: {
    ingredients: [
      { name: "Chicken wings", quantity: "500g" },
      { name: "Buffalo sauce", quantity: "3 tbsp" },
      { name: "Garlic powder", quantity: "1 tsp" },
      { name: "Paprika", quantity: "1 tsp" },
      { name: "Salt", quantity: "to taste" },
      { name: "Black pepper", quantity: "1/2 tsp" },
      { name: "Butter", quantity: "2 tbsp" }
    ]
  },
  3: {
    ingredients: [
      { name: "All-purpose flour", quantity: "2 cups" },
      { name: "Potatoes", quantity: "3 medium" },
      { name: "Green peas", quantity: "1/2 cup" },
      { name: "Cumin seeds", quantity: "1 tsp" },
      { name: "Coriander seeds", quantity: "1 tsp" },
      { name: "Ginger", quantity: "1 inch piece" },
      { name: "Green chilies", quantity: "2" },
      { name: "Oil for frying", quantity: "as needed" }
    ]
  },
  4: {
    ingredients: [
      { name: "Fish fillets", quantity: "400g" },
      { name: "Breadcrumbs", quantity: "1 cup" },
      { name: "Eggs", quantity: "2" },
      { name: "All-purpose flour", quantity: "1/2 cup" },
      { name: "Salt", quantity: "to taste" },
      { name: "Black pepper", quantity: "1/2 tsp" },
      { name: "Lemon juice", quantity: "1 tbsp" }
    ]
  },
  19: {
    ingredients: [
      { name: "Potatoes", quantity: "4 large" },
      { name: "Green peas", quantity: "1/2 cup" },
      { name: "Ginger", quantity: "1 inch piece" },
      { name: "Green chilies", quantity: "2" },
      { name: "Cumin seeds", quantity: "1 tsp" },
      { name: "Red chili powder", quantity: "1/2 tsp" },
      { name: "Garam masala", quantity: "1/2 tsp" },
      { name: "Salt", quantity: "to taste" },
      { name: "Oil", quantity: "3 tbsp" }
    ]
  },
  20: {
    ingredients: [
      { name: "Minced mutton", quantity: "500g" },
      { name: "Onions", quantity: "2 large" },
      { name: "Ginger-garlic paste", quantity: "2 tbsp" },
      { name: "Red chili powder", quantity: "2 tsp" },
      { name: "Garam masala", quantity: "1 tsp" },
      { name: "Coriander leaves", quantity: "1/4 cup" },
      { name: "Mint leaves", quantity: "2 tbsp" },
      { name: "Salt", quantity: "to taste" }
    ]
  },
  5: {
    ingredients: [
      { name: "Paneer", quantity: "300g" },
      { name: "Onions", quantity: "2 large" },
      { name: "Capsicum", quantity: "1 large" },
      { name: "Tomatoes", quantity: "3 medium" },
      { name: "Ginger-garlic paste", quantity: "2 tbsp" },
      { name: "Red chili powder", quantity: "2 tsp" },
      { name: "Coriander powder", quantity: "1 tsp" },
      { name: "Garam masala", quantity: "1 tsp" },
      { name: "Oil", quantity: "3 tbsp" },
      { name: "Salt", quantity: "to taste" }
    ]
  },
  6: {
    ingredients: [
      { name: "Chicken", quantity: "500g" },
      { name: "Butter", quantity: "50g" },
      { name: "Heavy cream", quantity: "1/2 cup" },
      { name: "Tomato puree", quantity: "1 cup" },
      { name: "Ginger-garlic paste", quantity: "1 tbsp" },
      { name: "Garam masala", quantity: "1 tsp" },
      { name: "Fenugreek leaves", quantity: "1 tsp" },
      { name: "Onions", quantity: "1 large" },
      { name: "Salt", quantity: "to taste" }
    ]
  },
  7: {
    ingredients: [
      { name: "Black lentils", quantity: "1 cup" },
      { name: "Red kidney beans", quantity: "1/4 cup" },
      { name: "Butter", quantity: "3 tbsp" },
      { name: "Heavy cream", quantity: "1/4 cup" },
      { name: "Tomato puree", quantity: "1/2 cup" },
      { name: "Ginger-garlic paste", quantity: "1 tbsp" },
      { name: "Garam masala", quantity: "1 tsp" },
      { name: "Salt", quantity: "to taste" }
    ]
  },
  8: {
    ingredients: [
      { name: "Basmati rice", quantity: "2 cups" },
      { name: "Chicken", quantity: "500g" },
      { name: "Yogurt", quantity: "1/2 cup" },
      { name: "Onions", quantity: "3 large" },
      { name: "Saffron", quantity: "a pinch" },
      { name: "Biryani masala", quantity: "2 tsp" },
      { name: "Mint leaves", quantity: "1/4 cup" },
      { name: "Ghee", quantity: "4 tbsp" },
      { name: "Salt", quantity: "to taste" }
    ]
  },
  9: {
    ingredients: [
      { name: "Chickpeas", quantity: "1 cup" },
      { name: "All-purpose flour", quantity: "2 cups" },
      { name: "Onions", quantity: "2 large" },
      { name: "Tomatoes", quantity: "3 medium" },
      { name: "Ginger-garlic paste", quantity: "1 tbsp" },
      { name: "Cumin seeds", quantity: "1 tsp" },
      { name: "Chole masala", quantity: "2 tsp" },
      { name: "Oil", quantity: "4 tbsp" },
      { name: "Salt", quantity: "to taste" }
    ]
  },
  10: {
    ingredients: [
      { name: "Fish", quantity: "500g" },
      { name: "Coconut milk", quantity: "1 cup" },
      { name: "Curry leaves", quantity: "10-12" },
      { name: "Mustard seeds", quantity: "1 tsp" },
      { name: "Turmeric powder", quantity: "1/2 tsp" },
      { name: "Red chili powder", quantity: "2 tsp" },
      { name: "Ginger", quantity: "1 inch piece" },
      { name: "Garlic", quantity: "4 cloves" },
      { name: "Onions", quantity: "1 large" }
    ]
  },
  11: {
    ingredients: [
      { name: "Milk powder", quantity: "1 cup" },
      { name: "All-purpose flour", quantity: "2 tbsp" },
      { name: "Ghee", quantity: "2 tbsp" },
      { name: "Sugar", quantity: "1.5 cups" },
      { name: "Water", quantity: "2 cups" },
      { name: "Cardamom powder", quantity: "1/2 tsp" },
      { name: "Rose water", quantity: "1 tsp" }
    ]
  },
  12: {
    ingredients: [
      { name: "All-purpose flour", quantity: "2 cups" },
      { name: "Cocoa powder", quantity: "1/2 cup" },
      { name: "Sugar", quantity: "1.5 cups" },
      { name: "Eggs", quantity: "3" },
      { name: "Butter", quantity: "1/2 cup" },
      { name: "Milk", quantity: "1 cup" },
      { name: "Vanilla essence", quantity: "1 tsp" },
      { name: "Baking powder", quantity: "2 tsp" }
    ]
  },
  13: {
    ingredients: [
      { name: "Full-fat milk", quantity: "1 liter" },
      { name: "Sugar", quantity: "1/2 cup" },
      { name: "Cardamom powder", quantity: "1/2 tsp" },
      { name: "Pistachios", quantity: "2 tbsp" },
      { name: "Almonds", quantity: "2 tbsp" },
      { name: "Cornstarch", quantity: "2 tbsp" }
    ]
  },
  14: {
    ingredients: [
      { name: "Ladyfinger biscuits", quantity: "24 pieces" },
      { name: "Mascarpone cheese", quantity: "500g" },
      { name: "Strong coffee", quantity: "2 cups" },
      { name: "Eggs", quantity: "4" },
      { name: "Sugar", quantity: "3/4 cup" },
      { name: "Cocoa powder", quantity: "for dusting" },
      { name: "Dark rum", quantity: "2 tbsp" }
    ]
  },
  15: {
    ingredients: [
      { name: "All-purpose flour", quantity: "2 cups" },
      { name: "Yogurt", quantity: "1/4 cup" },
      { name: "Oil", quantity: "2 tbsp" },
      { name: "Salt", quantity: "1/2 tsp" },
      { name: "Sugar", quantity: "1 tsp" },
      { name: "Baking powder", quantity: "1/2 tsp" },
      { name: "Water", quantity: "as needed" }
    ]
  },
  16: {
    ingredients: [
      { name: "Basmati rice", quantity: "2 cups" },
      { name: "Water", quantity: "4 cups" },
      { name: "Salt", quantity: "1 tsp" },
      { name: "Bay leaves", quantity: "2" },
      { name: "Green cardamom", quantity: "3-4" },
      { name: "Cinnamon stick", quantity: "1 inch" },
      { name: "Oil", quantity: "1 tbsp" }
    ]
  },
  17: {
    ingredients: [
      { name: "Yogurt", quantity: "1 cup" },
      { name: "Cucumber", quantity: "1 large" },
      { name: "Onions", quantity: "1 small" },
      { name: "Tomatoes", quantity: "1 medium" },
      { name: "Mint leaves", quantity: "2 tbsp" },
      { name: "Cumin powder", quantity: "1/2 tsp" },
      { name: "Black salt", quantity: "1/2 tsp" },
      { name: "Regular salt", quantity: "to taste" }
    ]
  },
  18: {
    ingredients: [
      { name: "Urad dal flour", quantity: "1 cup" },
      { name: "Salt", quantity: "1/2 tsp" },
      { name: "Cumin seeds", quantity: "1/2 tsp" },
      { name: "Black pepper", quantity: "1/4 tsp" },
      { name: "Oil", quantity: "for deep frying" },
      { name: "Water", quantity: "as needed" }
    ]
  },
  21: {
    ingredients: [
      { name: "Red kidney beans", quantity: "1 cup" },
      { name: "Basmati rice", quantity: "1 cup" },
      { name: "Onions", quantity: "2 large" },
      { name: "Tomatoes", quantity: "3 medium" },
      { name: "Ginger-garlic paste", quantity: "1 tbsp" },
      { name: "Rajma masala", quantity: "2 tsp" },
      { name: "Red chili powder", quantity: "1 tsp" },
      { name: "Turmeric powder", quantity: "1/2 tsp" },
      { name: "Oil", quantity: "3 tbsp" }
    ]
  },
  22: {
    ingredients: [
      { name: "Mutton", quantity: "750g" },
      { name: "Yogurt", quantity: "1/2 cup" },
      { name: "Onions", quantity: "3 large" },
      { name: "Kashmiri red chili powder", quantity: "2 tsp" },
      { name: "Fennel powder", quantity: "1 tsp" },
      { name: "Ginger powder", quantity: "1 tsp" },
      { name: "Garam masala", quantity: "1 tsp" },
      { name: "Ghee", quantity: "4 tbsp" },
      { name: "Salt", quantity: "to taste" }
    ]
  }
};

// CategoryTabs Component
const CategoryTabs = ({ categories, selectedCategory, onCategorySelect, getSelectedCountByCategory }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {categories.map((category) => {
        const Icon = category.icon;
        const selectedCount = getSelectedCountByCategory(category.id);
        
        return (
          <button
            key={category.id}
            onClick={() => onCategorySelect(category.id)}
            className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-colors ${
              selectedCategory === category.id
                ? 'bg-orange-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{category.name}</span>
            {selectedCount > 0 && (
              <span className={`ml-1 px-2 py-1 text-xs rounded-full ${
                selectedCategory === category.id 
                  ? 'bg-white text-orange-500' 
                  : 'bg-orange-500 text-white'
              }`}>
                {selectedCount}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

// SearchBar Component
const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="relative mb-6">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
      <input
        type="text"
        placeholder="Search dishes..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
      />
    </div>
  );
};

// FilterButtons Component
const FilterButtons = ({ vegFilter, nonVegFilter, onVegFilterToggle, onNonVegFilterToggle }) => {
  return (
    <div className="flex space-x-4 mb-6">
      <button
        onClick={onVegFilterToggle}
        className={`px-4 py-2 rounded-lg border transition-colors ${
          vegFilter 
            ? 'bg-green-100 border-green-500 text-green-700' 
            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
        }`}
      >
        🌱 Veg
      </button>
      <button
        onClick={onNonVegFilterToggle}
        className={`px-4 py-2 rounded-lg border transition-colors ${
          nonVegFilter 
            ? 'bg-red-100 border-red-500 text-red-700' 
            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
        }`}
      >
        🍖 Non-Veg
      </button>
    </div>
  );
};

// DishCard Component
const DishCard = ({ dish, isSelected, onToggleSelection, onViewIngredients }) => {
  return (
    <div 
      className={`bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105 ${
        isSelected ? 'ring-2 ring-orange-500' : ''
      }`}
    >
      <img 
        src={dish.image || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop"} 
        alt={dish.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800">{dish.name}</h3>
          <span className={`px-2 py-1 text-xs rounded-full ${
            dish.type === 'VEG' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {dish.type === 'VEG' ? '🌱 Veg' : '🍖 Non-Veg'}
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{dish.description}</p>
        
        <div className="flex justify-between items-center">
          <button
            onClick={() => onViewIngredients(dish)}
            className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm"
          >
            <Eye className="w-4 h-4" />
            <span>Ingredients</span>
          </button>
          
          <button
            onClick={() => onToggleSelection(dish.id)}
            className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
              isSelected
                ? 'bg-orange-500 text-white hover:bg-orange-600'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {isSelected ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>{isSelected ? 'Remove' : 'Add'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// DishGrid Component
const DishGrid = ({ dishes, selectedDishes, onToggleSelection, onViewIngredients }) => {
  if (dishes.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No dishes found matching your criteria</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          isSelected={selectedDishes.has(dish.id)}
          onToggleSelection={onToggleSelection}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </div>
  );
};

// IngredientDetailScreen Component
const IngredientDetailScreen = ({ dish, ingredients, onGoBack }) => {
  const dishIngredients = ingredients[dish.id] || { 
    ingredients: [
      { name: "Sample ingredient", quantity: "As needed" },
      { name: "Spices", quantity: "To taste" }
    ] 
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <button 
            onClick={onGoBack}
            className="flex items-center text-orange-600 hover:text-orange-700 mb-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Menu
          </button>
          <div className="flex items-center space-x-4">
            <img 
              src={dish.image || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop"} 
              alt={dish.name}
              className="w-20 h-20 rounded-lg object-cover"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{dish.name}</h1>
              <p className="text-gray-600 mt-1">{dish.description}</p>
            </div>
          </div>
        </div>

        {/* Ingredients List */}
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Ingredients</h2>
          <div className="space-y-3">
            {dishIngredients.ingredients.map((ingredient, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-700">{ingredient.name}</span>
                <span className="text-gray-600 bg-white px-3 py-1 rounded-full text-sm">
                  {ingredient.quantity}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// SelectionSummary Component
const SelectionSummary = ({ totalCount }) => {
  if (totalCount === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-4 flex justify-between items-center">
        <div>
          <span className="text-lg font-semibold text-gray-800">
            Total Selected: {totalCount} dishes
          </span>
        </div>
        <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors">
          Continue
        </button>
      </div>
    </div>
  );
};

// Main PartyMenuApp Component
const PartyMenuApp = () => {
  const [selectedCategory, setSelectedCategory] = useState('STARTER');
  const [searchTerm, setSearchTerm] = useState('');
  const [vegFilter, setVegFilter] = useState(false);
  const [nonVegFilter, setNonVegFilter] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState(new Set());
  const [currentView, setCurrentView] = useState('menu');
  const [selectedDishForIngredient, setSelectedDishForIngredient] = useState(null);

  const categories = [
    { id: 'STARTER', name: 'Starter', icon: Utensils },
    { id: 'MAIN COURSE', name: 'Main Course', icon: ChefHat },
    { id: 'DESSERT', name: 'Dessert', icon: Cookie },
    { id: 'SIDES', name: 'Sides', icon: Salad }
  ];

  // Filter dishes based on category, search, and veg/non-veg filters
  const filteredDishes = useMemo(() => {
    return dishesData.filter(dish => {
      const matchesCategory = dish.mealType === selectedCategory;
      const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Updated filter logic: when veg is selected, show only veg; when non-veg is selected, show only non-veg
      let matchesTypeFilter = true;
      if (vegFilter && !nonVegFilter) {
        matchesTypeFilter = dish.type === 'VEG';
      } else if (nonVegFilter && !vegFilter) {
        matchesTypeFilter = dish.type === 'NON-VEG';
      } else if (vegFilter && nonVegFilter) {
        // If both are selected, show all dishes
        matchesTypeFilter = true;
      }
      // If neither is selected, show all dishes (default state)
      
      return matchesCategory && matchesSearch && matchesTypeFilter;
    });
  }, [selectedCategory, searchTerm, vegFilter, nonVegFilter]);

  // Count selected dishes by category
  const getSelectedCountByCategory = (category) => {
    return dishesData
      .filter(dish => dish.mealType === category && selectedDishes.has(dish.id))
      .length;
  };

  const totalSelectedCount = selectedDishes.size;

  const toggleDishSelection = (dishId) => {
    const newSelected = new Set(selectedDishes);
    if (newSelected.has(dishId)) {
      newSelected.delete(dishId);
    } else {
      newSelected.add(dishId);
    }
    setSelectedDishes(newSelected);
  };

  const viewIngredients = (dish) => {
    setSelectedDishForIngredient(dish);
    setCurrentView('ingredient');
  };

  const goBackToMenu = () => {
    setCurrentView('menu');
    setSelectedDishForIngredient(null);
  };

  // Render Ingredient Detail Screen
  if (currentView === 'ingredient' && selectedDishForIngredient) {
    return (
      <IngredientDetailScreen
        dish={selectedDishForIngredient}
        ingredients={ingredientsData}
        onGoBack={goBackToMenu}
      />
    );
  }

  // Render Main Menu Screen
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Party Menu Selection</h1>
          <p className="text-gray-600">Choose your favorite dishes for your party</p>
        </div>

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <FilterButtons
          vegFilter={vegFilter}
          nonVegFilter={nonVegFilter}
          onVegFilterToggle={() => setVegFilter(!vegFilter)}
          onNonVegFilterToggle={() => setNonVegFilter(!nonVegFilter)}
        />

        <CategoryTabs
          categories={categories}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
          getSelectedCountByCategory={getSelectedCountByCategory}
        />

        <DishGrid
          dishes={filteredDishes}
          selectedDishes={selectedDishes}
          onToggleSelection={toggleDishSelection}
          onViewIngredients={viewIngredients}
        />

        <SelectionSummary totalCount={totalSelectedCount} />
      </div>
    </div>
  );
};

export default PartyMenuApp;