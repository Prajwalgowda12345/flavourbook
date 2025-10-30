import { useContext } from "react";
import Navbar from "./Navbar";
import { AuthContext } from "../context/AuthContext";
import Signup from "./Signup";
import Login from "./Login";

const Dashboard = () => {
    const {islogin}=useContext(AuthContext);
  return (
    <>
    
   {!islogin? <Signup/>:
   <div>
   
   </div>
   
   }

    </>
  );
};

export default Dashboard;
