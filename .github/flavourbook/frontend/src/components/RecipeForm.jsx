import { useContext, useState } from 'react';
import './styles/RecipeManager.css';
import { AuthContext } from '../context/AuthContext';

const RecipeForm = ({ onRecipeAdded }) => {
  const [recipie_name, setName] = useState('');
  const [recipie_summary, setSummary] = useState('');
  const [image, setImage] = useState(null);
  const [recipie_catogory, setCategory] = useState('');  // Default empty string
  const [submitting, setSubmitting] = useState(false);

  const {
    islogin, setIslogin,
    userId, setUserId,
    userEmail, setUserEmail,
    userName, setUserName,
    userToken, setUserToken
  } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData();
    formData.append('creator_name', userName);
    formData.append('creator_id', userId);
    formData.append('recipie_name', recipie_name);
    formData.append('recipie_catogory', recipie_catogory);
    formData.append('recipie_summary', recipie_summary);
    formData.append('image', image);

    try {
      const res = await fetch('http://localhost:5000/recipie/add', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        await res.json();
        setName('');
        setSummary('');
        setImage(null);
        setCategory(''); // Reset category selection
        onRecipeAdded();
      }
    } catch (err) {
      console.error('Error posting recipe:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="recipe-form" onSubmit={handleSubmit}>
      <input
        className="recipe-input"
        placeholder="Recipe name"
        value={recipie_name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <textarea
        className="recipe-textarea"
        placeholder="Add ingrident details and cooking steps here "
        value={recipie_summary}
        onChange={(e) => setSummary(e.target.value)}
        required
      />

      <select
  className="recipe-select"
  value={recipie_catogory}
  onChange={(e) => setCategory(e.target.value)}
  required
>
  <option value="" disabled>Select Category</option>

  <optgroup label="Indian">
    <option value="South Indian">South Indian</option>
    <option value="North Indian">North Indian</option>
    <option value="Gujarati">Gujarati</option>
    <option value="Maharashtrian">Maharashtrian</option>
    <option value="Punjabi">Punjabi</option>
  </optgroup>

  <optgroup label="Foreign">
    <option value="Italian">Italian</option>
    <option value="Chinese">Chinese</option>
    <option value="Mexican">Mexican</option>
    <option value="Thai">Thai</option>
    <option value="American">American</option>
    <option value="Middle Eastern">Middle Eastern</option>
    <option value="Japanese">Japanese</option>
    <option value="Korean">Korean</option>
    <option value="Mediterranean">Mediterranean</option>
  </optgroup>

  <optgroup label="Meal Type 🍛">
    <option value="Breakfast">Breakfast</option>
    <option value="Lunch">Lunch</option>
    <option value="Dinner">Dinner</option>
    <option value="Snacks">Snacks</option>
    <option value="Brunch">Brunch</option>
  </optgroup>

  <optgroup label="Food Nature 🍧">
    <option value="Vegetarian">Vegetarian</option>
    <option value="Non-Vegetarian">Non-Vegetarian</option>
    <option value="Vegan">Vegan</option>
    <option value="Gluten-Free">Gluten-Free</option>
    <option value="Keto-Friendly">Keto-Friendly</option>
  </optgroup>

  <optgroup label="Dish Type 🍮">
    <option value="Desserts">Desserts</option>
    <option value="Starters">Starters / Appetizers</option>
    <option value="Main Course">Main Course</option>
    <option value="Salads">Salads</option>
    <option value="Soups">Soups</option>
    <option value="Breads">Breads & Rotis</option>
    <option value="Rice">Rice & Biryani</option>
  </optgroup>

  <optgroup label="Others 🥤">
    <option value="Juices">Juices & Beverages</option>
    <option value="Street Food">Street Food</option>
    <option value="Healthy Recipes">Healthy Recipes</option>
    <option value="Fast Food">Fast Food</option>
    <option value="Coastal Cuisine">Coastal Cuisine</option>
  </optgroup>

</select>


      <input
        type="file"
        accept="image/*"
        className="recipe-file-input"
        onChange={(e) => setImage(e.target.files[0])}
        required
      />

      <button 
        type="submit" 
        className="recipe-button" 
        disabled={submitting || !recipie_catogory} // Disable button if no category selected
      >
        {submitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
};

export default RecipeForm;
