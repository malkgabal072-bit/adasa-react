import { Link } from "react-router-dom";
import { fmtDate } from "../api/utils.js";

export default function PostCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="card">
      <div className="card-img">
        <img src={post.image} alt={post.title} loading="lazy" />
        <span className="badge">{post.category}</span>
      </div>
      <div className="card-body">
        <div className="meta mut">
          <span>⏱ {post.readTime} دقائق للقراءة</span>
          <span>{fmtDate(post.date)}</span>
        </div>
        <h3>{post.title}</h3>
        <p className="mut">{post.excerpt}</p>
        <div className="card-foot">
          <div className="author">
            <img src={post.author.avatar} alt="" />
            <div>
              <b>{post.author.name}</b>
              <small className="mut">{post.author.role}</small>
            </div>
          </div>
          <span className="arrow">←</span>
        </div>
      </div>
    </Link>
  );
}
