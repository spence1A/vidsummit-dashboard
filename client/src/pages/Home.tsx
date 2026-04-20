/*
 * VidSummit Creator Dashboard — Home Page
 * Design: Dark Stage / Broadcast Command Center
 * Colors: #0D0D0D bg, #E8002D red accent, #F0EEE9 text
 * Features: Category filter pills, sort by subs/views/name, search, clickable YouTube links
 */

import { useState, useEffect, useMemo } from "react";

interface Creator {
  name: string;
  handle: string;
  channel_url: string;
  subs_display: string;
  views_display: string;
  subs: number;
  views: number;
  subs_live: number;
  views_live: number;
  final_subs: number;
  final_views: number;
  thumbnail: string;
  category: string;
  api_success: boolean;
  yt_title?: string;
}

type SortKey = "subs" | "views" | "name";
type SortDir = "desc" | "asc";

const CATEGORY_COLORS: Record<string, string> = {
  "Gaming": "#7C3AED",
  "Family & Kids": "#F59E0B",
  "Tech & AI": "#06B6D4",
  "Creator Education": "#E8002D",
  "Business & Finance": "#10B981",
  "Health & Fitness": "#EC4899",
  "DIY & Woodworking": "#92400E",
  "Faith & Spirituality": "#6366F1",
  "Food & Cooking": "#F97316",
  "Travel & Outdoors": "#14B8A6",
  "Entertainment & Comedy": "#FBBF24",
  "Music & Arts": "#A855F7",
  "Education & Learning": "#3B82F6",
  "Automotive & Vehicles": "#6B7280",
  "Lifestyle & Fashion": "#F43F5E",
  "Other": "#4B5563",
};

function formatNumber(n: number): string {
  if (!n || n === 0) return "—";
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1) + "B";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

function StatBar({ value, max }: { value: number; max: number }) {
  const pct = max > 0 ? Math.max(2, (value / max) * 100) : 0;
  return (
    <div className="h-1 w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${pct}%`, background: "#E8002D" }}
      />
    </div>
  );
}

function CreatorCard({
  creator,
  maxSubs,
  maxViews,
  sortKey,
}: {
  creator: Creator;
  maxSubs: number;
  maxViews: number;
  sortKey: SortKey;
}) {
  const catColor = CATEGORY_COLORS[creator.category] || "#4B5563";
  const [imgError, setImgError] = useState(false);

  const initials = creator.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <a
      href={creator.channel_url}
      target="_blank"
      rel="noopener noreferrer"
      className="creator-card block group"
      style={{ textDecoration: "none" }}
    >
      <div
        className="relative flex flex-col h-full rounded-lg overflow-hidden transition-all duration-200"
        style={{
          background: "#161616",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.borderColor = "#E8002D";
          (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px rgba(232,0,45,0.15)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)";
          (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
          (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
        }}
      >
        {/* Red top accent bar */}
        <div className="h-0.5 w-full" style={{ background: catColor }} />

        <div className="p-4 flex flex-col gap-3 flex-1">
          {/* Avatar + Name row */}
          <div className="flex items-center gap-3">
            <div className="relative flex-shrink-0">
              {creator.thumbnail && !imgError ? (
                <img
                  src={creator.thumbnail}
                  alt={creator.name}
                  className="w-10 h-10 rounded-full object-cover"
                  style={{ border: "2px solid rgba(255,255,255,0.1)" }}
                  onError={() => setImgError(true)}
                />
              ) : (
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: catColor + "33",
                    border: `2px solid ${catColor}55`,
                    color: catColor,
                    fontFamily: "'Barlow Condensed', sans-serif",
                  }}
                >
                  {initials}
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div
                className="font-semibold text-sm leading-tight truncate"
                style={{ color: "#F0EEE9", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "15px", letterSpacing: "0.01em" }}
              >
                {creator.name}
              </div>
              <div className="text-xs truncate" style={{ color: "#666", marginTop: "1px" }}>
                {creator.handle}
              </div>
            </div>
          </div>

          {/* Category pill */}
          <div>
            <span
              className="inline-block text-xs px-2 py-0.5 rounded-full font-medium"
              style={{
                background: catColor + "22",
                color: catColor,
                border: `1px solid ${catColor}44`,
                fontFamily: "'Inter', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.03em",
              }}
            >
              {creator.category}
            </span>
          </div>

          {/* Stats */}
          <div className="flex flex-col gap-2 mt-auto">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs" style={{ color: "#888" }}>Subscribers</span>
                <span
                  className="text-sm font-semibold"
                  style={{
                    color: sortKey === "subs" ? "#E8002D" : "#F0EEE9",
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "15px",
                  }}
                >
                  {formatNumber(creator.final_subs)}
                </span>
              </div>
              <StatBar value={creator.final_subs} max={maxSubs} />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs" style={{ color: "#888" }}>Total Views</span>
                <span
                  className="text-sm font-semibold"
                  style={{
                    color: sortKey === "views" ? "#E8002D" : "#F0EEE9",
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "15px",
                  }}
                >
                  {formatNumber(creator.final_views)}
                </span>
              </div>
              <StatBar value={creator.final_views} max={maxViews} />
            </div>
          </div>
        </div>

        {/* YouTube link indicator */}
        <div
          className="px-4 py-2 flex items-center gap-1.5 text-xs transition-colors duration-200"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.05)",
            color: "#555",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ color: "#E8002D", flexShrink: 0 }}>
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
          <span className="group-hover:text-white transition-colors">View Channel</span>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#E8002D" }}>
            <path d="M7 17L17 7M17 7H7M17 7v10"/>
          </svg>
        </div>
      </div>
    </a>
  );
}

const ALL_CATEGORIES = [
  "All",
  "Gaming",
  "Family & Kids",
  "Tech & AI",
  "Creator Education",
  "Business & Finance",
  "Health & Fitness",
  "DIY & Woodworking",
  "Faith & Spirituality",
  "Food & Cooking",
  "Travel & Outdoors",
  "Entertainment & Comedy",
  "Music & Arts",
  "Education & Learning",
  "Automotive & Vehicles",
  "Lifestyle & Fashion",
  "Other",
];

export default function Home() {
  const [creators, setCreators] = useState<Creator[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey>("subs");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  useEffect(() => {
    fetch("/creators.json")
      .then((r) => r.json())
      .then((data: Creator[]) => {
        setCreators(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let list = [...creators];
    if (category !== "All") {
      list = list.filter((c) => c.category === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.handle.toLowerCase().includes(q)
      );
    }
    list.sort((a, b) => {
      let av = 0, bv = 0;
      if (sortKey === "subs") { av = a.final_subs; bv = b.final_subs; }
      else if (sortKey === "views") { av = a.final_views; bv = b.final_views; }
      else { return sortDir === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name); }
      return sortDir === "desc" ? bv - av : av - bv;
    });
    return list;
  }, [creators, category, search, sortKey, sortDir]);

  const maxSubs = useMemo(() => Math.max(...creators.map((c) => c.final_subs || 0)), [creators]);
  const maxViews = useMemo(() => Math.max(...creators.map((c) => c.final_views || 0)), [creators]);

  const totalSubs = useMemo(() => filtered.reduce((s, c) => s + (c.final_subs || 0), 0), [filtered]);
  const totalViews = useMemo(() => filtered.reduce((s, c) => s + (c.final_views || 0), 0), [filtered]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: creators.length };
    for (const c of creators) {
      counts[c.category] = (counts[c.category] || 0) + 1;
    }
    return counts;
  }, [creators]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const SortIcon = ({ k }: { k: SortKey }) => {
    if (sortKey !== k) return <span style={{ color: "#444" }}>↕</span>;
    return <span style={{ color: "#E8002D" }}>{sortDir === "desc" ? "↓" : "↑"}</span>;
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0D0D0D", color: "#F0EEE9" }}>
      {/* Header */}
      <header style={{ background: "#0D0D0D", borderBottom: "1px solid rgba(255,255,255,0.07)", position: "sticky", top: 0, zIndex: 50 }}>
        <div className="container" style={{ maxWidth: "1400px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", gap: "16px", flexWrap: "wrap" }}>
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}>
              <div style={{
                width: "32px", height: "32px", background: "#E8002D", borderRadius: "6px",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "18px", letterSpacing: "0.05em", lineHeight: 1 }}>
                  VID<span style={{ color: "#E8002D" }}>SUMMIT</span>
                </div>
                <div style={{ fontSize: "10px", color: "#666", letterSpacing: "0.1em", textTransform: "uppercase" }}>Creator Dashboard</div>
              </div>
            </div>

            {/* Search */}
            <div style={{ flex: "1", maxWidth: "360px", minWidth: "200px" }}>
              <div style={{ position: "relative" }}>
                <svg
                  width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"
                  style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }}
                >
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search creators..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{
                    width: "100%",
                    background: "#1a1a1a",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    padding: "8px 12px 8px 36px",
                    color: "#F0EEE9",
                    fontSize: "13px",
                    outline: "none",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#E8002D")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                />
              </div>
            </div>

            {/* Stats summary */}
            <div style={{ display: "flex", gap: "20px", flexShrink: 0 }}>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "18px", color: "#E8002D" }}>
                  {filtered.length}
                </div>
                <div style={{ fontSize: "10px", color: "#666", textTransform: "uppercase", letterSpacing: "0.08em" }}>Creators</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "18px", color: "#E8002D" }}>
                  {formatNumber(totalSubs)}
                </div>
                <div style={{ fontSize: "10px", color: "#666", textTransform: "uppercase", letterSpacing: "0.08em" }}>Total Subs</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "18px", color: "#E8002D" }}>
                  {formatNumber(totalViews)}
                </div>
                <div style={{ fontSize: "10px", color: "#666", textTransform: "uppercase", letterSpacing: "0.08em" }}>Total Views</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Category filter bar */}
      <div style={{ background: "#111", borderBottom: "1px solid rgba(255,255,255,0.05)", position: "sticky", top: "69px", zIndex: 40, overflowX: "auto" }}>
        <div className="container" style={{ maxWidth: "1400px" }}>
          <div style={{ display: "flex", gap: "6px", padding: "10px 0", flexWrap: "nowrap", minWidth: "max-content" }}>
            {ALL_CATEGORIES.filter(cat => (categoryCounts[cat] || 0) > 0 || cat === "All").map((cat) => {
              const isActive = category === cat;
              const color = cat === "All" ? "#E8002D" : (CATEGORY_COLORS[cat] || "#4B5563");
              const count = categoryCounts[cat] || 0;
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: 500,
                    fontFamily: "'Inter', sans-serif",
                    border: isActive ? `1px solid ${color}` : "1px solid rgba(255,255,255,0.08)",
                    background: isActive ? color + "22" : "transparent",
                    color: isActive ? color : "#888",
                    cursor: "pointer",
                    transition: "all 0.15s",
                    whiteSpace: "nowrap",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = color + "88";
                      (e.currentTarget as HTMLButtonElement).style.color = color;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.08)";
                      (e.currentTarget as HTMLButtonElement).style.color = "#888";
                    }
                  }}
                >
                  {cat}
                  <span style={{
                    background: isActive ? color + "33" : "rgba(255,255,255,0.08)",
                    color: isActive ? color : "#666",
                    borderRadius: "10px",
                    padding: "1px 6px",
                    fontSize: "10px",
                    fontWeight: 600,
                  }}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sort bar */}
      <div style={{ background: "#0D0D0D", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        <div className="container" style={{ maxWidth: "1400px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 0" }}>
            <span style={{ fontSize: "11px", color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", marginRight: "4px" }}>Sort by:</span>
            {(["subs", "views", "name"] as SortKey[]).map((k) => (
              <button
                key={k}
                onClick={() => handleSort(k)}
                style={{
                  padding: "4px 12px",
                  borderRadius: "6px",
                  fontSize: "12px",
                  fontWeight: 500,
                  border: sortKey === k ? "1px solid rgba(232,0,45,0.4)" : "1px solid rgba(255,255,255,0.07)",
                  background: sortKey === k ? "rgba(232,0,45,0.1)" : "transparent",
                  color: sortKey === k ? "#E8002D" : "#666",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  transition: "all 0.15s",
                }}
              >
                {k === "subs" ? "Subscribers" : k === "views" ? "Total Views" : "Name"}
                {" "}<SortIcon k={k} />
              </button>
            ))}
            <span style={{ marginLeft: "auto", fontSize: "11px", color: "#444" }}>
              {filtered.length} of {creators.length} creators
            </span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="container" style={{ maxWidth: "1400px", paddingTop: "24px", paddingBottom: "48px" }}>
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "300px" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{
                width: "40px", height: "40px", border: "3px solid rgba(232,0,45,0.3)",
                borderTopColor: "#E8002D", borderRadius: "50%", margin: "0 auto 16px",
                animation: "spin 0.8s linear infinite"
              }} />
              <div style={{ color: "#666", fontSize: "13px" }}>Loading creators...</div>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#555" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "20px", marginBottom: "8px" }}>No creators found</div>
            <div style={{ fontSize: "13px" }}>Try adjusting your search or category filter</div>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "14px",
          }}>
            {filtered.map((creator, i) => (
              <div key={creator.handle + i} style={{ animationDelay: `${Math.min(i * 20, 400)}ms` }}>
                <CreatorCard
                  creator={creator}
                  maxSubs={maxSubs}
                  maxViews={maxViews}
                  sortKey={sortKey}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "20px 0", textAlign: "center" }}>
        <div style={{ fontSize: "11px", color: "#444" }}>
          VidSummit Creator Dashboard · Data sourced from YouTube Data API · {creators.length} creators
        </div>
      </footer>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        input::placeholder { color: #555; }
      `}</style>
    </div>
  );
}
