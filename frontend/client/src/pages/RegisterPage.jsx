// src/pages/RegisterPage.jsx
import React, { useState } from 'react';
import axios from 'axios'; // axios import

function RegisterPage() {
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'Client', 
  });

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault(); 

    try {
      
      const res = await axios.post('/api/auth/register', formData);

      console.log('User registered successfully!', res.data);
      alert('Registration Successful!');
      // TODO: After Register Send Login page

    } catch (err) {
      
      console.error(err.response.data);
      alert('Error: ' + err.response.data.msg); 
    }
  };

  return (
    <div>
      <h1>Register Page</h1>
      {/* 5. HTML Form  */}
      <form onSubmit={onSubmit}>
        <div>
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={onChange}
            required
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={onChange}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={onChange}
            required
            minLength="6" 
          />
        </div>
        <div>
          <label>Register as:</label>
          <select name="role" value={formData.role} onChange={onChange}>
            <option value="Client">Client (I need a website)</option>
            <option value="Developer">Developer (I build websites)</option>
          </select>
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default RegisterPage;