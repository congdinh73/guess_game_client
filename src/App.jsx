import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, Link, useLocation } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import axios from 'axios';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/register', {
        username, password, email
      });
      toast.success(res.data.message || 'Registration successful!', { theme: 'colored' });
      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
      }
      navigate('/login');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Registration failed!', { theme: 'colored' });
    }
    setLoading(false);
  };
  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Register</h2>
        <div className="form-group">
          <label>Username</label>
          <input type="text" value={username} onChange={e => setUsername(e.target.value)} required minLength={3} placeholder="Enter username" />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} placeholder="Enter password" />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="Enter email" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary">{loading ? 'Processing...' : 'Register'}</button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '15px' }}>
        Already have an account? <Link to="/login" style={{ color: '#007bff' }}>Login here</Link>
      </p>
    </div>
  );
}

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/login', {
        username, password
      });
      toast.success(res.data.message || 'Login successful!', { theme: 'colored' });
      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
        navigate('/game');
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Invalid username or password!', { theme: 'colored' });
    }
    setLoading(false);
  };
  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <div className="form-group">
          <label>Username</label>
          <input type="text" value={username} onChange={e => setUsername(e.target.value)} required placeholder="Enter username" />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="Enter password" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary">{loading ? 'Processing...' : 'Login'}</button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '15px' }}>
        Don't have an account? <Link to="/register" style={{ color: '#007bff' }}>Register here</Link>
      </p>
    </div>
  );
}

function Game() {
  const [guess, setGuess] = useState(1);
  const [score, setScore] = useState(0);
  const [turns, setTurns] = useState(0);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    axios.get('/api/game/me', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      setScore(res.data.score);
      setTurns(res.data.turns);
    }).catch(() => {});
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (turns <= 0) {
      toast.error('You have no turns left!', { theme: 'colored' });
      return;
    }
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await axios.post('/api/game/guess', {
        guessNumber: guess
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setScore(res.data.currentScore);
      setTurns(res.data.turnsLeft);
      if (res.data.win) {
        toast.success(`Congratulations! Correct number ${res.data.serverNumber}.`, { theme: 'colored' });
      } else {
        toast.error(`Wrong! The correct number is ${res.data.serverNumber}.`, { theme: 'colored' });
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || 'An error occurred!', { theme: 'colored' });
    }
    setLoading(false);
  };
  return (
    <div className="game-container">
      <div className="game-info">
        <span>Turns left: <b>{turns}</b></span>
        <span>Score: <b>{score}</b></span>
      </div>
      <form className="game-form" onSubmit={handleSubmit}>
        <h2>Guess a number from 1 to 5</h2>
        <input type="number" min={1} max={5} value={guess} onChange={e => setGuess(Number(e.target.value))} required className="game-input" />
        <button type="submit" disabled={loading || turns <= 0} className="btn-guess">{loading ? 'Processing...' : 'Guess'}</button>
      </form>
    </div>
  );
}

function BuyTurns() {
  const [turns, setTurns] = useState(0);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    axios.get('/api/game/me', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      setTurns(res.data.turns);
    }).catch(() => {});
  }, []);
  const handleBuy = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await axios.post('/api/game/buy-turns', {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTurns(t => t + 5);
      toast.success(res.data || 'Successfully bought 5 more turns!', { theme: 'colored' });
    } catch (err) {
      toast.error(err?.response?.data?.message || 'An error occurred!', { theme: 'colored' });
    }
    setLoading(false);
  };
  return (
    <div className="buyturns-container">
      <div className="buyturns-info">Current turns: <b>{turns}</b></div>
      <button onClick={handleBuy} disabled={loading} className="btn-buy-turns">{loading ? 'Processing...' : 'Buy 5 more turns'}</button>
    </div>
  );
}

function Profile() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    axios.get('/api/game/me', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      setUser(res.data);
    }).catch(() => {});
  }, []);
  if (!user) return <div className="profile-container">Loading...</div>;
  return (
    <div className="profile-container">
      <h2>Profile</h2>
      <div className="profile-info">
        <div><b>Username:</b> {user.username}</div>
        <div><b>Email:</b> {user.email}</div>
        <div><b>Score:</b> {user.score}</div>
        <div><b>Turns left:</b> {user.turns}</div>
      </div>
    </div>
  );
}

function Leaderboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }
    
    // Mock data for testing
    const mockData = [
      { rank: 1, username: 'Player1', score: 150 },
      { rank: 2, username: 'Player2', score: 120 },
      { rank: 3, username: 'Player3', score: 100 },
      { rank: 4, username: 'Player4', score: 80 },
      { rank: 5, username: 'Player5', score: 60 }
    ];
    
    // Uncomment this to use mock data instead of API
    // setData(mockData);
    // setLoading(false);
    // return;
    
    axios.get('/api/game/leaderboard', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        console.log('Leaderboard data:', res.data);
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Leaderboard error:', err);
        // Fallback to mock data if API fails
        console.log('Using mock data due to API error');
        setData(mockData);
        setLoading(false);
      });
  }, []);
  
  if (loading) return <div className="leaderboard-container"><h2>Leaderboard</h2><p>Loading...</p></div>;
  if (error) return <div className="leaderboard-container"><h2>Leaderboard</h2><p style={{color: 'red'}}>{error}</p></div>;
  
  return (
    <div className="leaderboard-container">
      <h2>Leaderboard</h2>
      {Array.isArray(data) && data.length === 0 ? (
        <p>No leaderboard data available</p>
      ) : (
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(data) && data.map((item, idx) => (
              <tr key={idx}>
                <td>{item.rank ?? idx + 1}</td>
                <td>{item.username}</td>
                <td>{item.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function Layout({ children }) {
  return (
    <div className="container">
      <Header />
      <main>{children}</main>
    </div>
  );
}

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    toast.success('Logged out successfully!', { theme: 'colored' });
    navigate('/login');
  };

  const isLoggedIn = localStorage.getItem('token') && location.pathname !== '/login' && location.pathname !== '/register';

  return (
    <header>
            <h1>Guessing Game</h1>
      {isLoggedIn && (
        <nav>
          <Link to="/game">Play Game</Link>
          <Link to="/buy-turns">Buy Turns</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/leaderboard">Leaderboard</Link>
          <button onClick={handleLogout}>Logout</button>
        </nav>
      )}
    </header>
  );
}

function App() {
  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />
      <Layout>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/game" element={<Game />} />
          <Route path="/buy-turns" element={<BuyTurns />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;