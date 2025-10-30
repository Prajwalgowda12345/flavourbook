import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './styles/Login.css';

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { 
        islogin, 
        setIslogin,
        userId, 
        setUserId,
        userEmail, 
        setUserEmail,
        userName, 
        setUserName,
        userToken, 
        setUserToken 
    } = useContext(AuthContext);
    
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/login', form, {
                headers: { 'Content-Type': 'application/json' }
            });
            const data = res.data;

            if (data.token) {
                localStorage.setItem('token', data.token);
                setIslogin(true);
            }

            const user = data.user;
            setUserId(user._id);
            setUserEmail(user.email);
            setUserName(user.name);
            setUserToken(user.token);

            setMessage(data.message);
        } catch (error) {
            console.error(error);
            setMessage('Login failed. Please check your credentials.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (islogin) {
            navigate('/home');
        }
    }, [islogin, navigate]);

    return (
        <div className="sl_container">
            <div className="sl_login_card">
                <div className="sl_login_header">
                    <h2 className="sl_login_title">Sign In</h2>
                    <p className="sl_login_subtitle">Please sign in to continue</p>
                </div>

                <form className="sl_login_form" onSubmit={handleSubmit}>
                    <div className="sl_input_group">
                        <label className="sl_input_label">Email</label>
                        <div className="sl_input_container">
                            <input
                                className="sl_input_field"
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="sl_input_group">
                        <label className="sl_input_label">Password</label>
                        <div className="sl_input_container">
                            <input
                                className="sl_input_field"
                                name="password"
                                type="password"
                                placeholder="Enter your password"
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {message && <div className={`sl_message ${message.includes('failed') ? 'sl_error' : 'sl_success'}`}>{message}</div>}

                    <button className="sl_login_button" type="submit" disabled={isLoading}>
                        {isLoading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                {userId && (
                    <div className="sl_user_info">
                        <div className="sl_user_info_header">
                            <h3>User Information</h3>
                        </div>
                        <div className="sl_user_info_content">
                            <p><span>ID:</span> {userId}</p>
                            <p><span>Email:</span> {userEmail}</p>
                            <p><span>Name:</span> {userName}</p>
                            <p className="sl_token"><span>Token:</span> {userToken && userToken.slice(0, 15)}...</p>
                        </div>
                    </div>
                )}

                <div className="sl_extra_links">
                    <p className="sl_signup_link">
                        Don't have an account? <Link to="/signup">Create Account</Link><br />
                        <Link to="/admin">Admin Login</Link>
                    </p>
                    
                </div>
            </div>
        </div>
    );
}