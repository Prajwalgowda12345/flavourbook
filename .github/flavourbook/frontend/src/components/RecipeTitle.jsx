import React from 'react';
import './styles/RecipeTitle.css';

const RecipeTitle = () => {
  return (
    <>
      <div className="recipe-title-container">
        <p className="recipe-intro-line">Craving something new?</p>
        <h2 className="recipe-intro-heading">Try these delicious recipes curated just for you!</h2>
      </div>
    </>
  );
};

export default RecipeTitle;
