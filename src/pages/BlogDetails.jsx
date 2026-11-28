import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { usePosts } from "../api/PostsContext.jsx";
import { fmtDate, toSections } from "../api/utils.js";
import PostCard from "../components/PostCard.jsx";
import NotFound from "./NotFound.jsx";

export default function BlogDetails() {
  const { slug } = useParams();
  const { posts, loading } = usePosts();
  const [copied, setCopied] = useState(false);

  if (loading) return <p className="center">جاري التحميل...</p>;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;

  const sections = toSections(post.content);
  const url = window.location.href;
  const others = posts.filter((p) => p.slug !== post.slug);
  const related = [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 3);

  const copy = () => {
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <section className="d-hero" style={{ backgroundImage: `linear-gradient(transparent, var(--bg)), url(${post.image})` }}>
        <div className="container">
          <nav className="crumbs">
            <Link to="/">الرئيسية</Link> ‹ <Link to="/blog">المدونة</Link> ‹ <Link to={`/blog?category=${encodeURIComponent(post.category)}`}>{post.category}</Link>
          </nav>
          <div className="meta">
            <span className="tag">{post.category}</span>
            <span>📅 {fmtDate(post.date)}</span>
            <span>⏱ {post.readTime} دقائق للقراءة</span>
          </div>
          <h1>{post.title}</h1>
          <div className="author box-sm">
            <img src={post.author.avatar} alt="" />
            <div><b>{post.author.name}</b><small className="mut">{post.author.role}</small></div>
          </div>
        </div>
      </section>

      <div className="container d-grid">
        <aside className="side">
          {sections.some((s) => s.heading) && (
            <div className="box-sm">
              <h4>محتويات المقال</h4>
              <ol className="toc">
                {sections.map((s, i) => s.heading && <li key={i}><a href={`#sec-${i}`}>{s.heading}</a></li>)}
              </ol>
            </div>
          )}
          <div className="info">
            <div><b>{fmtDate(post.date)}</b><small className="mut">تاريخ النشر</small></div>
            <div><b>{post.readTime} دقائق للقراءة</b><small className="mut">وقت القراءة</small></div>
          </div>
          <div className="box-sm hot">
            <h4>لا تفوّت جديدنا</h4>
            <p className="mut">اشترك للحصول على أحدث المقالات</p>
            <Link to="/" className="btn">اعرف المزيد</Link>
          </div>
        </aside>

        <article className="body">
          {post.excerpt && <blockquote>{post.excerpt}</blockquote>}
          {sections.map((s, i) => (
            <section key={i} id={`sec-${i}`}>
              {s.heading && <h2>📷 {s.heading}</h2>}
              {s.paras.map((t, j) => <p key={j}>{t}</p>)}
            </section>
          ))}

          {post.tags.length > 0 && (
            <div className="box-sm">
              <h4>الوسوم</h4>
              <div className="pills">{post.tags.map((t) => <span key={t} className="tagpill">#{t}</span>)}</div>
            </div>
          )}

          <div className="box-sm">
            <h4>شارك المقال</h4>
            <div className="share">
              <button onClick={copy}>{copied ? "تم النسخ ✓" : "🔗 نسخ الرابط"}</button>
              <a href={`https://wa.me/?text=${encodeURIComponent(post.title + " " + url)}`} target="_blank" rel="noreferrer">واتساب</a>
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">لينكدإن</a>
              <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noreferrer">X</a>
            </div>
          </div>

          <div className="box-sm author-box">
            <img src={post.author.avatar} alt="" />
            <div>
              <small className="hl">كاتب المقال</small>
              <h3>{post.author.name}</h3>
              <small className="mut">{post.author.role}</small>
              <p className="mut">{post.author.bio}</p>
            </div>
          </div>
        </article>
      </div>

      <section className="container sec">
        <div className="sec-head">
          <div><h2>مقالات قد تعجبك</h2><p className="mut">استكشف المزيد من المحتوى المميز</p></div>
          <Link to="/blog" className="btn ghost">عرض الكل</Link>
        </div>
        <div className="grid">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </section>
    </>
  );
}
