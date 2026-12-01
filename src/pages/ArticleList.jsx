
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categorieActive, setCategorieActive] = useState('Tous');

  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        const res = await api.get('/articles');
        setArticles(res.data);
      } catch (err) {
        setError('Impossible de contacter le serveur Express (port 5000).');
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, []);

  // Filtrage des articles selon la catégorie sélectionnée
  const articlesFiltres = categorieActive === 'Tous'
    ? articles
    : articles.filter(article => article.categorie === categorieActive);

  if (loading) return <p>Chargement des articles depuis Express...</p>;
  if (error) return <div style={{ color: 'red' }}>Erreur : {error}</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h2>Catalogue des Articles ({articlesFiltres.length})</h2>
        <Link to="/nouveau" className="btn-primary">
          + Nouvel Article
        </Link>
      </div>

      {/* Boutons de filtrage par catégorie */}

      <div className="filter-buttons">
      {['Tous', 'Architecture', 'Front-End', 'Back-End'].map((categorie) => (
        <button
          key={categorie}
          className={`filter-btn ${categorieActive === categorie ? 'active' : ''}`}
          onClick={() => setCategorieActive(categorie)}
        >
          {categorie}
        </button>
      ))}
    </div>


      {/* Affichage des articles filtrés */}
      <div className="card-grid">
        {articlesFiltres.map((article) => (
          <div key={article.id} className="card">
            <span className="badge">{article.categorie}</span>
            <h3>{article.titre}</h3>
            <p>{article.contenu}</p>
            <Link to={`/articles/${article.id}`}>
              Lire le détail &rarr;
            </Link>
          </div>
        ))}
      </div>

      {/* Message si aucun article ne correspond */}
      {articlesFiltres.length === 0 && (
        <p>Aucun article dans cette catégorie.</p>
      )}
    </div>
  );
}
