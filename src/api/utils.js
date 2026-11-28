// بيحوّل أي شكل للبوست لشكل ثابت نشتغل عليه، عشان لو أسماء الحقول في الـ JSON اختلفت شوية الموقع ميبوظش
const pick = (o, keys, d) => {
  for (const k of keys) if (o && o[k] != null && o[k] !== "") return o[k];
  return d;
};

export function normalize(raw, i) {
  const a = pick(raw, ["author", "writer"], {});
  const author = typeof a === "string" ? { name: a } : a;
  const cat = pick(raw, ["category", "categoryName"], "");
  const tags = pick(raw, ["tags"], []);
  return {
    id: pick(raw, ["id"], i),
    slug: String(pick(raw, ["slug"], pick(raw, ["id"], i))),
    title: pick(raw, ["title"], ""),
    excerpt: pick(raw, ["excerpt", "description", "summary"], ""),
    image: pick(raw, ["image", "coverImage", "cover", "thumbnail", "featuredImage"], ""),
    category: typeof cat === "object" ? cat.name || cat.title || "" : cat,
    readTime: pick(raw, ["readTime", "readingTime", "read_time"], 5),
    date: pick(raw, ["date", "publishedAt", "createdAt", "published_at"], ""),
    featured: !!pick(raw, ["featured", "isFeatured"], false),
    tags: Array.isArray(tags) ? tags : String(tags).split(","),
    author: {
      name: author.name || "",
      role: author.role || author.title || "",
      avatar: author.avatar || author.image || author.photo || "",
      bio: author.bio || "",
    },
    content: pick(raw, ["content", "body", "sections"], []),
  };
}

export function fmtDate(d) {
  const x = new Date(d);
  return isNaN(x)
    ? d
    : x.toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });
}

// المحتوى ممكن يجي نص أو مصفوفة أقسام، بنوحّده لـ [{heading, paras}]
export function toSections(c) {
  if (!c) return [];
  if (typeof c === "string") return [{ heading: "", paras: c.split(/\n+/).filter(Boolean) }];
  if (!Array.isArray(c)) c = [c];
  return c.map((s) => {
    if (typeof s === "string") return { heading: "", paras: [s] };
    const body = s.text ?? s.content ?? s.body ?? s.paragraph ?? s.paragraphs ?? "";
    return {
      heading: s.heading || s.title || s.subtitle || "",
      paras: (Array.isArray(body) ? body : String(body).split(/\n+/)).filter(Boolean),
    };
  });
}

const ICONS = { "إضاءة": "☀️", "بورتريه": "👤", "مناظر طبيعية": "🏔️", "تقنيات": "🎛️", "معدات": "📷" };
export const catIcon = (c) => ICONS[c] || "📷";
