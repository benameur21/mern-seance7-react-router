
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useSelector } from 'react-redux';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } finally {
        setLoading(false);
      }
    }

    fetchOne();
  }, [id]);

  const handleDelete = async () => {
    try {
      await api.delete(`/articles/${id}`);
      navigate('/articles');
    } catch (err) {
      console.error('Erreur lors de la suppression :', err);
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (!article) return <p>Article introuvable.</p>;

  return (
    <article style={{ background: 'white', padding: '24px', borderRadius: '12px' }}>
      <span className="badge">{article.categorie}</span>
      <h1>{article.titre}</h1>
      <p>{article.contenu}</p>

      <Link to="/articles">&larr; Retour à la liste</Link>

      {user && (
        <button onClick={handleDelete}>
          Supprimer
        </button>
      )}
    </article>
  );
}
