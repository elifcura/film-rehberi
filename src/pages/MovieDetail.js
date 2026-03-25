import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies } from '../data'; // Veri setimizi içe aktarıyoruz
import '../App.css'; // Stil dosyamızı bağlıyoruz

const MovieDetail = () => {
  // 1. URL'deki :filmSlug parametresini yakalıyoruz
  const { filmSlug } = useParams();
  const navigate = useNavigate();

  // 2. Veri setinden ilgili filmi buluyoruz
  const movie = movies.find((m) => m.slug === filmSlug);

  // 3. Film bulunamazsa (Manuel hatalı URL girişi vb.) kullanıcıyı bilgilendiriyoruz
  if (!movie) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Film Bulunamadı!</h2>
        <button className="btn btn-primary" onClick={() => navigate('/filmler')}>
          Listeye Dön
        </button>
      </div>
    );
  }

  // 4. Rastgele bir filme yönlendirme fonksiyonu (Ödev isterleri)
  const handleRandomMovie = () => {
    // Mevcut film dışındaki filmleri filtreleyebiliriz (isteğe bağlı)
    const otherMovies = movies.filter(m => m.slug !== filmSlug);
    const randomIndex = Math.floor(Math.random() * otherMovies.length);
    const randomSlug = otherMovies[randomIndex].slug;
    
    navigate(`/film/${randomSlug}`);
  };

  return (
    <div className="container">
      {/* Listeye Geri Dön Butonu */}
      <button 
        className="btn btn-secondary" 
        onClick={() => navigate('/filmler')}
        style={{ marginBottom: '20px', cursor: 'pointer' }}
      >
        ← Filmlere Geri Dön
      </button>

      <div className="detail-container">
        <header style={{ borderBottom: '1px solid #333', marginBottom: '20px', paddingBottom: '10px' }}>
          <h1 style={{ color: '#e50914', margin: '0 0 10px 0' }}>{movie.title}</h1>
          <span className="score-badge">IMDb: {movie.score}</span>
        </header>

        <section className="movie-info">
          <p><strong>Yönetmen:</strong> {movie.director}</p>
          <div style={{ marginTop: '20px' }}>
            <h4 style={{ color: '#b3b3b3' }}>Özet</h4>
            <p style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#fff' }}>
              {movie.summary}
            </p>
          </div>
        </section>

        <footer style={{ marginTop: '40px' }}>
          <button 
            className="btn btn-primary" 
            onClick={handleRandomMovie}
            style={{ width: '100%', fontSize: '1rem' }}
          >
            Sıradaki Rastgele Film →
          </button>
        </footer>
      </div>
    </div>
  );
};

export default MovieDetail;