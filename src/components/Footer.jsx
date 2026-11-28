import { Link } from "react-router-dom";
import { usePosts } from "../api/PostsContext.jsx";
import Newsletter from "./Newsletter.jsx";

export default function Footer() {
  const { posts } = usePosts();
  const cats = [...new Set(posts.map((p) => p.category).filter(Boolean))].slice(0, 4);
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div>
          <div className="logo"><span className="logo-ic">ع</span><b>عدسة</b></div>
          <p className="mut">مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.</p>
        </div>
        <div>
          <h4>استكشف</h4>
          <Link to="/">الرئيسية</Link>
          <Link to="/blog">المدونة</Link>
          <Link to="/about">من نحن</Link>
        </div>
        <div>
          <h4>التصنيفات</h4>
          {cats.map((c) => (
            <Link key={c} to={`/blog?category=${encodeURIComponent(c)}`}>{c}</Link>
          ))}
        </div>
        <div>
          <h4>ابقَ على اطلاع</h4>
          <p className="mut">اشترك للحصول على أحدث المقالات والتحديثات.</p>
          <Newsletter compact />
        </div>
      </div>
      <div className="container foot-bottom mut">
        <span>© 2026 عدسة. جميع الحقوق محفوظة.</span>
        <span>سياسة الخصوصية · شروط الخدمة</span>
      </div>
    </footer>
  );
}
