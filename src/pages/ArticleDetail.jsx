import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams();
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

  if (loading) return <p>Chargement...</p>;
  if (!article) return <p>Article introuvable.</p>;

  return (
    <article style={{ background: 'white', padding: '24px', borderRadius: '12px' }}>
      <span className="badge">{article.categorie}</span>
      <h1>{article.titre}</h1>
      <p>{article.contenu}</p>
      <Link to="/articles">&larr; Retour à la liste</Link>
    </article>
  );
}