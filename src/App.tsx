import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Highlights from './pages/Highlights';
import History from './pages/History';
import Access from './pages/Access';
import Footer from './components/Footer';
import News from './pages/News';
import Navigation from './components/Header/Navigation';

function Layout() {
  const location = useLocation();
  const isTopPage = location.pathname === '/';

  return (
    <>
      {isTopPage && <Header />}
      {!isTopPage && <Navigation />}
      <Routes>
        <Route path="/news" element={<News />} />
        <Route path="/highlights" element={<Highlights />} />
        <Route path="/history" element={<History />} />
        <Route path="/access" element={<Access />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}
