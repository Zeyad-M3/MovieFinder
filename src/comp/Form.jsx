import SocialMedia from "./social-media.jsx";
import Nav from "./Nav.jsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Form() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate(); // لاستخدام التنقل بين الصفحات

  function handleClick() {
    navigate("/Home"); // الانتقال للصفحة الرئيسية
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (query.trim() !== "") {
      navigate(`/search/${encodeURIComponent(query)}`); // الانتقال لصفحة النتائج
      setQuery(""); // مسح مربع البحث بعد التنقل
    }
  }

  return (
    <div className="form-container">
      {/* Nav ثابت */}
      <Nav />

      {/* مربع البحث الخاص بالصفحة */}
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      <SocialMedia />

      {/* زر "View Full Site" */}
      <div>
        <button onClick={handleClick} className="View-Full-site">
          View Full Site
        </button>
      </div>
    </div>
  );
}

export default Form;
