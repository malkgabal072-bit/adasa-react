import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-in">
        <Link to="/" className="logo">
          <span className="logo-ic">◎</span>
          <span>
            <b>عدسة</b>
            <small>عالم التصوير الفوتوغرافي</small>
          </span>
        </Link>
        <nav className="pill">
          <NavLink to="/" end>الرئيسية</NavLink>
          <NavLink to="/blog">المدونة</NavLink>
          <NavLink to="/about">من نحن</NavLink>
        </nav>
        <div className="nav-end">
          <Link to="/blog" className="btn">ابدأ القراءة</Link>
        </div>
      </div>
    </header>
  );
}
