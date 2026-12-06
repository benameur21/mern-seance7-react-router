
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header style={{ backgroundColor: '#1e3a8a', color: 'white', padding: '14px 20px' }}>
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h1 style={{ fontSize: '1.2rem' }}>
          Polytech Portal -- MERN S7
        </h1>

        <nav style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {/* Accueil */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Accueil
          </NavLink>

          {/* Articles */}
          <NavLink
            to="/articles"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Articles (API)
          </NavLink>

          {/* Publier */}
          <NavLink
            to="/nouveau"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            + Publier
          </NavLink>

          {/* Authentication */}
          {user ? (
            <button onClick={handleLogout}>
              Deconnexion ({user.name})
            </button>
          ) : (
            <>
              <NavLink to="/login" className="nav-link">
                Connexion
              </NavLink>

              <NavLink to="/register" className="nav-link">
                Inscription
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
