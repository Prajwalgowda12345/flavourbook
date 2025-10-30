import { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import './styles/RecipePopup.css';
import { AuthContext } from '../context/AuthContext';

const RecipePopup = ({ recipe, onClose }) => {
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([]);
  const [viewAll, setViewAll] = useState(false);

const { islogin, setIslogin  ,userId, setUserId,
        userEmail, setUserEmail,
        userName, setUserName,
        userToken, setUserToken } = useContext(AuthContext);


  useEffect(() => {
    if (recipe) {
      setComments(recipe.comments || []);
      setViewAll(false);
      setCommentText('');
    }
  }, [recipe]);

  const handlePostComment = async () => {
    try {
      const response = await axios.post(`http://localhost:5000/recipie/${recipe._id}/comments`, {
        username: userName,
        userid: userId,
        comment: commentText,
      });

      setComments(response.data.recipe.comments);
      setCommentText('');
    } catch (err) {
      console.error('Failed to post comment:', err);
    }
  };

  if (!recipe) return null;

  const visibleComments = viewAll ? comments : comments.slice(-2);

  return (
    <div className="recipe-popup-overlay" onClick={onClose}>
      <div className="recipe-popup-content" onClick={(e) => e.stopPropagation()}>
        <button className="recipe-popup-close-btn" onClick={onClose}>X</button>
        <img src={recipe.image_url} alt={recipe.recipie_name} className="recipe-popup-img" />
        <h2>{recipe.recipie_name}</h2>
        <p><strong>Creator:</strong> {recipe.creator_name}</p>
        <p><strong>Category:</strong> {recipe.recipie_catogory}</p>
        <p><strong>Steps and Ingridient details:</strong> {recipe.recipie_summary}</p>

        <div className="recipe-comments-section">
          <h3>Comments</h3>
          {visibleComments.map((c) => (
            <div key={c._id} className="recipe-comment">
              <strong>{c.username}</strong>: {c.comment}
            </div>
          ))}

          {comments.length > 2 && (
            <button className="view-more-comments-btn" onClick={() => setViewAll(!viewAll)}>
              {viewAll ? 'Hide comments' : 'View more'}
            </button>
          )}

          <div className="post-comment-section">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="comment-textarea"
            />
            <button onClick={handlePostComment} disabled={!commentText.trim()} className="post-comment-btn">
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipePopup;
