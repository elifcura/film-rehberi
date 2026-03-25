import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Kişisel Film Rehberine Hoş Geldiniz</h1>
      <p>En sevdiğim filmleri burada keşfedebilirsiniz.</p>
      <button onClick={() => navigate('/filmler')}>Filmleri Keşfet</button>
    </div>
  );
};
export default Home;