import { createContext, useState, useContext } from 'react';

// ✅ Create and export the context only once
export const AuthContext = createContext();

// ✅ Create a provider component
export function AuthProvider({ children }) {
    const [username, setUsername] = useState(null);
    
    const [islogin, setIslogin] = useState(false);
    const [userId, setUserId] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [userName, setUserName] = useState('');
    const [userToken, setUserToken] = useState('');

    const[usercount,setUsercount]=useState(0);


    return (
        <AuthContext.Provider value={{
            username, setUsername,
            islogin,
            setIslogin,
            userId, setUserId,
            userEmail, setUserEmail,
            userName, setUserName,
            userToken, setUserToken,
            usercount,setUsercount
        }}>
            {children}
        </AuthContext.Provider>
    );
}

// ✅ Custom hook to use the context easily
export function useAuth() {
    return useContext(AuthContext);
}
