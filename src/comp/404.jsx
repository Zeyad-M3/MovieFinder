import { useNavigate } from "react-router-dom";
import  notFoundGif from './../assets/404.gif';

function NotFound() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/"); // العودة للصفحة الرئيسية
  };

  return (
    <div className="notfound-container">
      <img src={notFoundGif} alt="404" className="notfound-gif" />
      <h1 className="animated-404">404</h1>
      <h2>Page Not Found</h2>
      <p>Oops! The page you are looking for does not exist.</p>
      <button className="back-home-button" onClick={handleGoHome}>
        Go Back Home
      </button>
    </div>
  );
}

export default NotFound;
