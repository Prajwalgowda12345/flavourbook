const express = require('express');
const router = express.Router();
const multer = require('multer');
const { storage } = require('../config/cloudinary');
const upload = multer({ storage });

const { postRecipe, getAllRecipes ,addComment} = require('../controllers/recipeController');

router.post('/add', upload.single('image'), postRecipe);

router.get('/', getAllRecipes); // New route to get all recipes
router.post('/:recipeId/comments',addComment);

module.exports = router;
