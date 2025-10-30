import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import RecipeForm from "./RecipeForm";
import RecipeList from "./RecipeList";
import { useNavigate } from 'react-router-dom';
import RecipeTitle from "./RecipeTitle";

const Home = () => {
  const navigate = useNavigate();
  const { islogin } = useContext(AuthContext);

  useEffect(() => {
    if (!islogin) {
      navigate('/login');
    }
  }, [islogin, navigate]);

  return (
    <>
      <RecipeTitle />
      <RecipeList />
    </>
  );
};

export default Home;
