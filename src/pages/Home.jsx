import { Link } from "react-router-dom";
import { usePosts } from "../api/PostsContext.jsx";
import { fmtDate, catIcon } from "../api/utils.js";
import PostCard from "../components/PostCard.jsx";
import Newsletter from "../components/Newsletter.jsx";

function Head({ title, sub, to, label }) {
  return (
    <div className="sec-head">
      <div>
        <h2>{title}</h2>
        <p className="mut">{sub}</p>
      </div>
      {to && <Link to={to} className="btn ghost">{label}</Link>}
    </div>
  );
}

export default function Home() {
  const { posts, loading, error } = usePosts();
  if (loading) return <p className="center">جاري التحميل...</p>;
  if (error) return <p className="center">تعذّر تحميل المقالات. تأكدي إن الملف public/posts.json موجود.</p>;

  const cats = [...new Set(posts.map((p) => p.category).filter(Boolean))];
  const authors = new Set(posts.map((p) => p.author.name)).size;
  const featured = (posts.filter((p) => p.featured).length ? posts.filter((p) => p.featured) : posts).slice(0, 3);
  const latest = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);

  return (
    <>
      <section className="hero container">
        <span className="chip">مرحباً بك في عدسة</span>
        <h1>اكتشف فن التصوير الفوتوغرافي</h1>
        <p className="mut">انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
        <div className="row">
          <Link to="/blog" className="btn">استكشف المقالات</Link>
          <Link to="/about" className="btn ghost">اعرف المزيد</Link>
        </div>
        <div className="stats">
          <div><b>{posts.length}+</b><span className="mut">مقالة</span></div>
          <div><b>10+ ألف</b><span className="mut">قارئ</span></div>
          <div><b>{cats.length}</b><span className="mut">تصنيفات</span></div>
          <div><b>{authors}</b><span className="mut">كاتب</span></div>
        </div>
      </section>

      <section className="container sec">
        <Head title="مقالات مختارة" sub="محتوى منتقى لبدء رحلة تعلمك" to="/blog" label="عرض الكل" />
        <div className="stack">
          {featured.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="feat">
              <div className="feat-body">
                <div className="meta mut"><span className="tag">{p.category}</span><span>⏱ {p.readTime} دقائق للقراءة</span></div>
                <h3>{p.title}</h3>
                <p className="mut">{p.excerpt}</p>
                <div className="card-foot">
                  <div className="author">
                    <img src={p.author.avatar} alt="" />
                    <div><b>{p.author.name}</b><small className="mut">{fmtDate(p.date)}</small></div>
                  </div>
                  <span className="arrow-txt">اقرأ المقال ←</span>
                </div>
              </div>
              <img className="feat-img" src={p.image} alt={p.title} loading="lazy" />
            </Link>
          ))}
        </div>
      </section>

      <section className="container sec">
        <Head title="استكشف حسب الموضوع" sub="اعثر على محتوى مصمم حسب اهتماماتك" />
        <div className="cats">
          {cats.map((c) => (
            <Link key={c} to={`/blog?category=${encodeURIComponent(c)}`} className="cat">
              <span className="cat-ic">{catIcon(c)}</span>
              <b>{c}</b>
              <small className="mut">{posts.filter((p) => p.category === c).length} مقالة</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="container sec">
        <Head title="أحدث المقالات" sub="محتوى جديد طازج من المطبعة" to="/blog" label="عرض جميع المقالات" />
        <div className="grid">{latest.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </section>

      <section className="container sec">
        <div className="box center">
          <h2>اشترك في نشرتنا الإخبارية</h2>
          <p className="mut">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني.</p>
          <Newsletter />
        </div>
      </section>
    </>
  );
}
