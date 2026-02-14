import React from 'react';
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../services/firebase";
import { GoogleLogo } from "phosphor-react";

const Login = () => {
  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Error signing in: ", error);
      alert("Failed to sign in. Please try again.");
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '80vh',
      textAlign: 'center'
    }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '2.5rem' }}>Activity Logger</h1>
      <p style={{ marginBottom: '2rem', color: 'var(--secondary-text)', maxWidth: '400px' }}>
        Sign in to sync your 10-year journey across all your devices and keep your data safe forever.
      </p>
      <button
        onClick={handleLogin}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          padding: '1rem 2rem',
          fontSize: '1.2rem',
          backgroundColor: 'white',
          color: 'var(--text-color)',
          border: '1px solid var(--border-color)',
          borderRadius: '8px',
          cursor: 'pointer',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
          transition: 'transform 0.1s, box-shadow 0.1s',
          fontFamily: 'var(--font-sans)',
        }}
        onMouseDown={(e) => e.target.style.transform = 'scale(0.98)'}
        onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
      >
        <GoogleLogo size={24} weight="bold" style={{ color: '#4285F4' }} />
        Sign in with Google
      </button>
    </div>
  );
};

export default Login;
