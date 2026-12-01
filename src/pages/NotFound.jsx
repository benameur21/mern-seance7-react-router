
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>404 - Page introuvable</h2>
      <p>La page que vous recherchez n'existe pas.</p>


      <button
        className="btn-back"
        onClick={() => navigate(-1)}
      >
        ← Retour Historique
      </button>

    </div>
  );
}
