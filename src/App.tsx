import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopAppBar from './components/TopAppBar';
import BottomNavBar from './components/BottomNavBar';
import Home from './screens/Home';
import Experience from './screens/Experience';
import Match from './screens/Match';
import Diagnosis from './screens/Diagnosis';
import Resumes from './screens/Resumes';
import Profile from './screens/Profile';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background flex flex-col">
        <TopAppBar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/match" element={<Match />} />
            <Route path="/diagnosis" element={<Diagnosis />} />
            <Route path="/resumes" element={<Resumes />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
        <BottomNavBar />
      </div>
    </Router>
  );
}
