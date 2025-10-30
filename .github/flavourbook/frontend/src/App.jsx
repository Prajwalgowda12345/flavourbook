// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import TokenVerification from './components/TokenVerification';
import Navbar from './components/Navbar';
import RecipeList from './components/RecipeList';
import RecipeForm from './components/RecipeForm';
import Dashboard from './components/Dashboard';
import About from './components/About';
import Home from './components/Home';
import Profile from './components/Profile';
import Upload from './components/Upload';
import RoutCheck from './components/RoutCheck';
import Footer1 from './components/Footer1';
import Admin from './components/Admin';



function App() {

  return (
    <Router>
      <div className="app-wrapper">
        <Navbar/>
        <RoutCheck/>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/home" element={<Home />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/about" element={<About />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
        <TokenVerification/>

        <Footer1/>
        
      
      </div>
    </Router>
  );
}

export default App;
