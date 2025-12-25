import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";
import { IoHomeOutline } from "react-icons/io5";
import { MdOutlinePeopleOutline } from "react-icons/md";
import { LuPhoneCall } from "react-icons/lu";
import Search from "./Search.jsx";

function Nav() {
  const location = useLocation(); // لمعرفة الصفحة الحالية

  // الصفحات التي نريد ظهور مربع البحث فيها
  const showSearchPages = ["/Home", "/TopImdb", "/about", "/contact"];
  const showSearch =
    showSearchPages.includes(location.pathname) ||
    location.pathname.startsWith("/search/") ||
    location.pathname.startsWith("/movie/");

  return (
    <div className="nav-container">
      {/* اللوجو */}
      <Logo />

      {/* مربع البحث يظهر فقط في الصفحات المحددة */}
      {showSearch && <Search />}

      {/* روابط التنقل */}
      <ul className="nav-links">
        <li>
          <Link to="/">
            <IoHomeOutline className="home-icon" />
            Home
          </Link>
        </li>
        <li>
          <Link to="/about">
            <MdOutlinePeopleOutline className="about-icon" />
            About
          </Link>
        </li>
        <li>
          <Link to="/contact">
            <LuPhoneCall className="contact-icon" />
            Contact
          </Link>
        </li>
        <li>
          <Link to="/TopImdb">Top IMDB</Link>
        </li>
      </ul>
    </div>
  );
}

export default Nav;
