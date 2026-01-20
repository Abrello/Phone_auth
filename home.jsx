import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Home() {
  const { user, logout, loading } = useContext(AuthContext);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
      <h1>Phone Auth App</h1>

      {user ? (
        <>
          <h2>Welcome, {user.phone}</h2>
          <button
            onClick={logout}
            style={{ padding: '0.8rem 2rem', fontSize: '1.1rem', marginTop: '1rem' }}
          >
            Logout
          </button>
        </>
      ) : (
        <div style={{ marginTop: '2rem' }}>
          <Link to="/login" style={{ margin: '0 1.5rem', fontSize: '1.2rem' }}>
            Login
          </Link>
          <Link to="/register" style={{ fontSize: '1.2rem' }}>
            Register
          </Link>
        </div>
      )}
    </div>
  );
}