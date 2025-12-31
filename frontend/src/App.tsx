import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import SignToText from './pages/SignToText';
import SpeechToSign from './pages/SpeechToSign';
import LearningMode from './pages/LearningMode';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sign-to-text" element={<SignToText />} />
          <Route path="/speech-to-sign" element={<SpeechToSign />} />
          <Route path="/learning" element={<LearningMode />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
