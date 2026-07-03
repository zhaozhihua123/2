import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from '@/components/NavBar';
import Home from '@/pages/Home';
import Category from '@/pages/Category';
import Ai from '@/pages/Ai';
import Detail from '@/pages/Detail';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category" element={<Category />} />
          <Route path="/ai" element={<Ai />} />
          <Route path="/detail/:id" element={<Detail />} />
        </Routes>
        <NavBar />
      </div>
    </Router>
  );
}