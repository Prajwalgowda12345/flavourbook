import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './styles/Signup.css'; // Import the separate signup CSS

export default function Signup() {
    const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [passwordsMatch, setPasswordsMatch] = useState(true);

    const { setIslogin, setUserId, setUserEmail, setUserName, setUserToken } = useContext(AuthContext);
    
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        
        // Check if passwords match when either password field changes
        if (e.target.name === 'password' || e.target.name === 'confirmPassword') {
            if (e.target.name === 'password') {
                setPasswordsMatch(e.target.value === form.confirmPassword || form.confirmPassword === '');
            } else {
                setPasswordsMatch(form.password === e.target.value || e.target.value === '');
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validate password match
        if (form.password !== form.confirmPassword) {
            setPasswordsMatch(false);
            setMessage('Passwords do not match');
            return;
        }
        
        setIsLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/signup', form, {
                headers: { 'Content-Type': 'application/json' }
            });
            const data = res.data;

            if (data.token) {
                localStorage.setItem('token', data.token);
                setIslogin(true);
                
                // Set user info
                const user = data.user;
                setUserId(user._id);
                setUserEmail(user.email);
                setUserName(user.name);
                setUserToken(data.token);
                
                // Navigate to home after successful signup
                navigate('/home');
            }

            setMessage(data.message);
        } catch (error) {
            console.error(error);
            setMessage(error.response?.data?.message || 'Signup failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="ss_container">
            <div className="ss_signup_card">
                <div className="ss_signup_header">
              
                    <h2 className="ss_signup_title">Create Account</h2>
                    <p className="ss_signup_subtitle">Please fill in your details to sign up</p>
                </div>

                <form className="ss_signup_form" onSubmit={handleSubmit}>
                    <div className="ss_input_group">
                        <label className="ss_input_label">Full Name</label>
                        <div className="ss_input_container">
                            <input
                                className="ss_input_field"
                                name="name"
                                type="text"
                                placeholder="Enter your name"
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="ss_input_group">
                        <label className="ss_input_label">Email</label>
                        <div className="ss_input_container">
                            <input
                                className="ss_input_field"
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="ss_input_group">
                        <label className="ss_input_label">Password</label>
                        <div className="ss_input_container">
                            <input
                                className="ss_input_field"
                                name="password"
                                type="password"
                                placeholder="Create a password"
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="ss_input_group">
                        <label className="ss_input_label">Confirm Password</label>
                        <div className="ss_input_container">
                            <input
                                className="ss_input_field"
                                name="confirmPassword"
                                type="password"
                                placeholder="Confirm your password"
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {!passwordsMatch && (
                        <div className="ss_message ss_error">Passwords do not match</div>
                    )}

                    {message && (
                        <div className={`ss_message ${message.includes('success') ? 'ss_success' : 'ss_error'}`}>
                            {message}
                        </div>
                    )}

                    <button className="ss_signup_button" type="submit" disabled={isLoading || !passwordsMatch}>
                        {isLoading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <div className="ss_extra_links">
                    <p className="ss_login_link">
                        Already have an account? <Link to="/login">Sign In</Link> <br />
                        <Link to="/admin">Admin Login</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}