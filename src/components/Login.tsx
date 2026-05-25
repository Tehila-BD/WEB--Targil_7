import React, { useState } from 'react';
import { login, setCurrentUser } from '../userService'; 

export const Login: React.FC = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const result = login(identifier, password);

    if (!result) {
      alert('שגיאה: אימייל/שם משתמש או סיסמה שגויים');
    } else if ('error' in result) {
      alert(result.error);
    } else {
      setCurrentUser(result);
      alert(`ברוך הבא, ${result.username}!`);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '300px', margin: 'auto' }}>
      <h2>התחברות</h2>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="text" value={identifier} onChange={(e) => setIdentifier(e.target.value)} placeholder="אימייל או שם משתמש" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="סיסמה" required />
        <button type="submit">התחבר</button>
      </form>
    </div>
  );
};