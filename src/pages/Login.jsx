import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Login() {
  const [email, setEmail] = useState('etudiant@polytecsousse.tn');
  const [password, setPassword] = useState('mern2026');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setErreur('');
      const res = await api.post('/auth/login', { email, password });

      dispatch(
        loginSuccess({
          token: res.data.token,
          user: res.data.user
        })
      );
      navigate('/articles');
    } catch (error) {
      setErreur(error.response?.data?.message || 'Identifiants invalides.');
    }
  };

  return (
    <section className="card" style={{ maxWidth: '420px', margin: '0 auto' }}>
      <h2>Connexion</h2>
      {erreur && <p style={{ color: '#b91c1c' }}>{erreur}</p>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '12px' }}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: '12px' }}>
          <label htmlFor="password">Mot de passe</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <button type="submit">Se connecter</button>
      </form>
    </section>
  );
}