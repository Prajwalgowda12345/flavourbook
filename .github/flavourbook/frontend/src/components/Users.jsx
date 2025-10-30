import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import './styles/Users.css';
import { AuthContext } from '../context/AuthContext';

const Users = () => {
  const [users, setUsers] = useState([]);
  const { setUsercount } = useContext(AuthContext);

  useEffect(() => {
    axios.get('http://localhost:5000/users')
      .then(response => {
        const fetchedUsers = response.data.users || [];
        setUsers(fetchedUsers);
        setUsercount(fetchedUsers.length); // Assign user count
      })
      .catch(error => {
        console.error('Error fetching users:', error);
      });
  }, []);

  return (
    <div className="users-container">
      <h2 className="users-title">User List</h2>
      <ul className="users-list">
        {users.map(user => (
          <li key={user._id} className="user-item">
            <p className="user-name">Name: {user.name}</p>
            <p className="user-email">Email: {user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
