import './App.css';
import Nav from './comp/Nav.jsx';
import Home from './comp/Home.jsx';
import Footer from './comp/Foot.jsx';
import Form from './comp/Form.jsx';
import SearchResultsPage from "./comp/Search/SearchResultsPage.jsx";
import { Routes, Route } from "react-router-dom";
import NotFound from './comp/404.jsx';
import MovieDetailsPage from './comp/MovieDetailsPage.jsx';

function App() {
  return (
    <div className="App">
      {/* Nav يظهر في كل الصفحات */}
      <Nav />

      {/* محتوى الصفحة تحت Nav */}
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/search/:query" element={<SearchResultsPage />} />
                <Route path="/movie/:id" element={<MovieDetailsPage />} />

          <Route path="*" element={<NotFound />} />

      </Routes >

      {/* Footer يظهر في كل الصفحات */}
      <Footer />
    </div>
  );
}

export default App;
