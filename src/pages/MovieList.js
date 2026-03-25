import { Link } from 'react-router-dom';
import { movies } from '../data'; // Veriyi içeri alıyoruz

const MovieList = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Tüm Filmler</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {movies.map((movie) => (
          <div key={movie.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
            <h3>{movie.title}</h3>
            <p>Puan: {movie.score}</p>
            {/* Dinamik slug kullanarak detay sayfasına yönlendiriyoruz */}
            <Link to={`/film/${movie.slug}`} style={{ color: 'blue' }}>
              Detayları Gör
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieList;