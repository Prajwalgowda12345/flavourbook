import { useEffect, useState } from 'react';
import RecipePopup from './RecipePopup';
import './styles/RecipeList.css';

const RecipeList = () => {
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch all categories when component mounts
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('http://localhost:5000/recipie');
        const data = await res.json();
        // Extract unique categories from the recipes
        const uniqueCategories = Array.from(new Set(data.map(recipe => recipe.recipie_catogory)));
        setCategories(['All', ...uniqueCategories]); // Add 'All' category
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };
    
    fetchCategories();
  }, []);

  // Fetch recipes whenever the selected category changes
  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      try {
        // Fetch all recipes
        const res = await fetch('http://localhost:5000/recipie');
        const data = await res.json();
        
        // Filter recipes based on selected category
        if (selectedCategory === 'All') {
          setRecipes(data);
        } else {
          const filteredRecipes = data.filter(recipe => 
            recipe.recipie_catogory === selectedCategory
          );
          setRecipes(filteredRecipes);
        }
      } catch (err) {
        console.error('Error fetching recipes:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [selectedCategory]);

  // Handle category change
  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  return (
    <div className="rm-container">
      {/* Category Dropdown */}
      <div className="rm-category-filter">
        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="rm-category-dropdown"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="rm-recipe-collection">
        {loading ? (
          <div className="rm-loading">Loading recipes...</div>
        ) : recipes.length === 0 ? (
          <div className="rm-no-recipes">No recipes found for this category</div>
        ) : (
          /* Recipe Cards */
          <div className="rm-recipe-grid">
            {recipes.map((recipe) => (
              <div
                key={recipe._id}
                className="rm-recipe-item"
                onClick={() => setSelectedRecipe(recipe)}
              >
                <div className="rm-recipe-image-container">
                  <img
                    src={recipe.image_url}
                    alt={recipe.recipie_name}
                    className="rm-recipe-thumbnail"
                  />
                </div>
                <h3 className="rm-recipe-title">{recipe.recipie_name}</h3>
                <p className="rm-recipe-author">{recipe.creator_name}</p>
              </div>
            ))}
          </div>
        )}

        {/* Recipe Popup */}
        {selectedRecipe && (
          <RecipePopup recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
        )}
      </div>
    </div>
  );
};

export default RecipeList;