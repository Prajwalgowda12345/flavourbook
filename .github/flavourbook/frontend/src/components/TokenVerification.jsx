import { useContext, useEffect, useState } from 'react';

import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

export default function TokenVerification() {
  const [status, setStatus] = useState('');
  const [name, setName] = useState('');

  const {
    setIslogin,
    setUserId,
    setUserEmail,
    setUserName,
    setUserToken
  } = useContext(AuthContext);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setStatus('No token found');
      return;
    }

    axios.get(`http://localhost:5000/verifytoken/${token}`)
      .then(res => {
        const data = res.data;
        if (data.valid && data.user) {
          const user = data.user;
          setUserId(user._id);
          setUserEmail(user.email);
          setUserName(user.name);
          setUserToken(user.token);

          setName(user.name);
          setStatus('Token is valid');
          setIslogin(true);
        } else {
          setStatus('Invalid token');
        }
      })
      .catch(() => {
        setStatus('Error verifying token');
      });
  }, []);

  return (
    <div >
    
    </div>
  );
}
