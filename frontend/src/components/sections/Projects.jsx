import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { ArrowUpRight, Github, Star, GitFork, ExternalLink, Loader2 } from "lucide-react";
import { filters, classifyRepo } from "@/lib/data";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    axios.get(`${API}/github/repos`)
      .then((r) => { if (mounted) setRepos(r.data.repos || []); })
      .catch((e) => { if (mounted) setErr(e?.response?.data?.detail || "Could not load repositories"); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  const filtered = useMemo(() => {
    if (filter === "All") return repos;
    return repos.filter((r) => classifyRepo(r) === filter);
  }, [repos, filter]);

  return (
    <section id="projects" data-testid="projects-section" className="py-24 lg:py-32 border-t border-soft surface-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <div className="section-overline mb-3">— 05 / Projects</div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Live from <span className="brand-text italic font-light">GitHub.</span>
            </h2>
            <p className="mt-4 text-secondary-x max-w-xl leading-relaxed">
              Projects include full stack development work showcasing practical implementation
              of modern technologies and application development concepts.
            </p>
          </div>
          <a
            href="https://github.com/Manju03-MBR"
            target="_blank"
            rel="noreferrer"
            data-testid="projects-github-link"
            className="btn-secondary"
          >
            <Github size={16} /> @Manju03-MBR
          </a>
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-8" data-testid="project-filters">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              data-testid={`filter-${f.toLowerCase().replace(/\s+/g, "-")}`}
              className={`px-4 py-2 text-sm font-medium border transition-all ${
                filter === f
                  ? "bg-[var(--brand)] text-white border-[var(--brand)]"
                  : "border-soft text-secondary-x hover:border-current hover:text-[var(--text-primary)]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading && (
          <div className="grid place-items-center py-16 text-secondary-x" data-testid="projects-loading">
            <Loader2 className="animate-spin" size={28} />
            <span className="mt-3 font-mono-x text-xs uppercase tracking-widest">Fetching repositories…</span>
          </div>
        )}

        {err && !loading && (
          <div data-testid="projects-error" className="card-flat p-8 text-center">
            <p className="text-secondary-x">{err}</p>
            <a href="https://github.com/Manju03-MBR" target="_blank" rel="noreferrer" className="btn-primary mt-5 inline-flex">
              Open GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        )}

        {!loading && !err && (
          <>
            {filtered.length === 0 ? (
              <div className="card-flat p-10 text-center text-secondary-x" data-testid="projects-empty">
                No projects match "{filter}" right now. Try another filter.
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((r, i) => {
                  const category = classifyRepo(r);
                  return (
                    <motion.a
                      key={r.id}
                      href={r.html_url}
                      target="_blank"
                      rel="noreferrer"
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (i % 6) * 0.05 }}
                      data-testid={`project-card-${i}`}
                      className="card-flat p-6 group flex flex-col"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <span className="tag-chip">{category}</span>
                        <ArrowUpRight size={20} className="text-secondary-x group-hover:brand-text group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                      </div>
                      <h3 className="text-lg font-semibold leading-snug group-hover:brand-text transition-colors">
                        {r.name}
                      </h3>
                      <p className="mt-2 text-sm text-secondary-x leading-relaxed line-clamp-3 flex-grow">
                        {r.description || "A project from my GitHub showcasing practical implementation."}
                      </p>
                      <div className="mt-5 pt-4 border-t border-soft flex items-center justify-between font-mono-x text-xs text-secondary-x">
                        <div className="flex items-center gap-3">
                          {r.language && <span className="brand-text">{r.language}</span>}
                          <span className="inline-flex items-center gap-1"><Star size={12} />{r.stargazers_count}</span>
                          <span className="inline-flex items-center gap-1"><GitFork size={12} />{r.forks_count}</span>
                        </div>
                        {r.homepage && (
                          <a href={r.homepage} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1 hover:brand-text">
                            Demo <ExternalLink size={11} />
                          </a>
                        )}
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
