import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { usePosts } from "../api/PostsContext.jsx";
import PostCard from "../components/PostCard.jsx";
import Pagination from "../components/Pagination.jsx";

const PER_PAGE = 6;

export default function Blog() {
  const { posts, loading, error } = usePosts();
  const [sp, setSp] = useSearchParams();
  const [view, setView] = useState("grid"); // grid | list

  // الفلتر والبحث والصفحة محفوظين في الـ URL
  const q = sp.get("q") || "";
  const cat = sp.get("category") || "all";
  const page = Math.max(1, Number(sp.get("page")) || 1);

  const update = (patch) => {
    const n = new URLSearchParams(sp);
    Object.entries(patch).forEach(([k, v]) => {
      if (!v || v === "all" || (k === "page" && v === 1)) n.delete(k);
      else n.set(k, v);
    });
    setSp(n, { replace: true });
  };

  const cats = useMemo(() => [...new Set(posts.map((p) => p.category).filter(Boolean))], [posts]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return posts.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!s || [p.title, p.excerpt, p.category, ...p.tags].join(" ").toLowerCase().includes(s))
    );
  }, [posts, q, cat]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const goPage = (n) => {
    update({ page: n });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) return <p className="center">جاري التحميل...</p>;
  if (error) return <p className="center">تعذّر تحميل المقالات. تأكدي إن الملف public/posts.json موجود.</p>;

  return (
    <>
      <section className="hero container small">
        <span className="chip">مدونتنا</span>
        <h1>استكشف مقالاتنا</h1>
        <p className="mut">اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
      </section>

      <div className="container toolbar">
        <input
          className="search"
          type="search"
          placeholder="ابحث في المقالات..."
          value={q}
          onChange={(e) => update({ q: e.target.value, page: 1 })}
        />
        <div className="pills">
          <button className={cat === "all" ? "on" : ""} onClick={() => update({ category: "all", page: 1 })}>جميع المقالات</button>
          {cats.map((c) => (
            <button key={c} className={cat === c ? "on" : ""} onClick={() => update({ category: c, page: 1 })}>{c}</button>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="results">
          <span className="mut">عرض <b>{filtered.length}</b> مقالات</span>
          <div className="toggle">
            <button className={view === "grid" ? "on" : ""} onClick={() => setView("grid")} aria-label="شبكة">▦</button>
            <button className={view === "list" ? "on" : ""} onClick={() => setView("list")} aria-label="قائمة">☰</button>
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="center">لا توجد مقالات مطابقة لبحثك. جرّبي كلمة أخرى أو تصنيف مختلف.</p>
        ) : (
          <div className={`grid ${view}`}>{visible.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        )}

        <Pagination current={current} total={totalPages} onChange={goPage} />
      </div>
    </>
  );
}
