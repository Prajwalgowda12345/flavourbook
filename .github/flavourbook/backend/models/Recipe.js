const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  username: String,
  userid: mongoose.Schema.Types.ObjectId,
  comment: String,
});

const recipeSchema = new mongoose.Schema({
  creator_name: String,
  creator_id: mongoose.Schema.Types.ObjectId,
  image_url: String,
  recipie_name: String,
  recipie_catogory: String,
  recipie_summary: String,
  comments: [commentSchema],
});

module.exports = mongoose.model('Recipe', recipeSchema);
