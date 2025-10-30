const Recipe = require('../models/Recipe');

// POST: Add a new recipe
const postRecipe = async (req, res) => {
  try {
    const { creator_name, creator_id, recipie_name, recipie_catogory, recipie_summary } = req.body;

    const newRecipe = new Recipe({
      creator_name,
      creator_id,
      image_url: req.file.path,
      recipie_name,
      recipie_catogory,
      recipie_summary,
      comments: [],
    });

    await newRecipe.save();
    res.status(201).json({ message: 'Recipe created successfully!', recipe: newRecipe });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ***************************************************************************************************************************
// POST: Add a new comment to a recipe
const addComment = async (req, res) => {
  try {
    const { recipeId } = req.params;
    const { username, userid, comment } = req.body;

    const recipe = await Recipe.findById(recipeId);
    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    const newComment = {
      username,
      userid,
      comment,
    };

    recipe.comments.push(newComment);
    await recipe.save();

    res.status(200).json({ message: 'Comment added successfully!', recipe });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ****************************************************************************************************************

// GET: Retrieve all recipes
const getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.status(200).json(recipes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


module.exports = {
  postRecipe,
  getAllRecipes,
  addComment
};