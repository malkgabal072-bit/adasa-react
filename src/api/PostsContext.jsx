import { createContext, useContext, useEffect, useState } from "react";
import { normalize } from "./utils.js";

const Ctx = createContext({ posts: [], loading: true, error: false });
export const usePosts = () => useContext(Ctx);

export function PostsProvider({ children }) {
  const [state, setState] = useState({ posts: [], loading: true, error: false });

  useEffect(() => {
    // الـ JSON بنتعامل معاه كأنه Response جاي من الـ Backend
    fetch(`${import.meta.env.BASE_URL}posts.json`)
      .then((r) => {
        if (!r.ok) throw new Error("not found");
        return r.json();
      })
      .then((data) => {
        const list = Array.isArray(data)
          ? data
          : data.posts || data.articles || data.data || Object.values(data).find(Array.isArray) || [];
        setState({ posts: list.map(normalize), loading: false, error: false });
      })
      .catch(() => setState({ posts: [], loading: false, error: true }));
  }, []);

  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}
