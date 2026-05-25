import { Register } from './components/Register';
import { Login } from './components/Login';

function App() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial, sans-serif' }}>
      <h1> Welcome!</h1>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '50px', marginTop: '30px' }}>
        <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
          <Register />
        </div>

        <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
          <Login />
        </div>
      </div>
    </div>
  );
}

export default App;