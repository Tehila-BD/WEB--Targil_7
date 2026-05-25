import React, { useState } from 'react';
import { register } from '../userService'; 

export const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // קריאה לפונקציה מהסרביס שלנו
    const result = register(formData.username, formData.email, formData.password);
    
    if (result.error) {
      alert(`שגיאה: ${result.error}`);
    } else {
      alert('המשתמש נרשם בהצלחה!');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '300px', margin: 'auto' }}>
      <h2>הרשמה</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="text" name="username" value={formData.username} onChange={handleChange} placeholder="שם משתמש" required />
        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="אימייל" required />
        <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="סיסמה" required />
        <button type="submit">הירשם</button>
      </form>
    </div>
  );
};