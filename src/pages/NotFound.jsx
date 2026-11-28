import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container center nf">
      <h1>404</h1>
      <h2>الصفحة غير موجودة</h2>
      <p className="mut">الرابط اللي فتحتيه مش موجود أو اتنقل لمكان تاني.</p>
      <Link to="/" className="btn">العودة للرئيسية</Link>
    </section>
  );
}
