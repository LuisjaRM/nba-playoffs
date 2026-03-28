import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Predictions from './pages/Predictions';
import Bracket from './pages/Bracket';
import Leaderboard from './pages/Leaderboard';
import Matchup from './pages/Matchup';
import Stats from './pages/Stats';
import Group from './pages/Group';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/predictions" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/predictions" element={<Predictions />} />
        <Route path="/bracket" element={<Bracket />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/matchup/:id" element={<Matchup />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/group" element={<Group />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
