/*
 * VidSummit Creator Dashboard — Clean Minimal Redesign
 * Design: White, professional, Anthropic/Linear-inspired
 * Layout: Simple header with total stats, then clean card grid sorted by subs
 * No categories, no search, no sort controls — just the data
 */

import { useState, useEffect, useMemo } from "react";

interface Creator {
  name: string;
  handle: string;
  channel_url: string;
  final_subs: number;
  final_views: number;
  thumbnail: string;
  yt_title?: string;
}

function formatNumber(n: number): string {
  if (!n || n === 0) return "—";
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1) + "B";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toLocaleString();
}

function CreatorCard({ creator, index }: { creator: Creator; index: number }) {
  const [imgError, setImgError] = useState(false);

  const initials = (creator.yt_title || creator.name)
    .split(" ")
    .slice(0, 2)
    .map((w: string) => w[0])
    .join("")
    .toUpperCase();

  return (
    <a
      href={creator.channel_url}
      target="_blank"
      rel="noopener noreferrer"
      className="creator-card"
      style={{
        textDecoration: "none",
        display: "block",
        animationDelay: `${Math.min(index * 15, 300)}ms`,
      }}
    >
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e8e8e8",
          borderRadius: "12px",
          padding: "20px",
          transition: "border-color 0.15s, box-shadow 0.15s, transform 0.15s",
          cursor: "pointer",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = "#d0d0d0";
          el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.07)";
          el.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = "#e8e8e8";
          el.style.boxShadow = "none";
          el.style.transform = "translateY(0)";
        }}
      >
        {/* Avatar + Name */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {creator.thumbnail && !imgError ? (
            <img
              src={creator.thumbnail}
              alt={creator.name}
              onError={() => setImgError(true)}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                objectFit: "cover",
                flexShrink: 0,
                border: "1px solid #f0f0f0",
              }}
            />
          ) : (
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "#f4f4f4",
                border: "1px solid #e8e8e8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "13px",
                fontWeight: 600,
                color: "#999",
                flexShrink: 0,
                letterSpacing: "0.02em",
              }}
            >
              {initials}
            </div>
          )}
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: "#111",
                lineHeight: 1.3,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {creator.yt_title || creator.name}
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "#999",
                marginTop: "2px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {creator.handle}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px",
            marginTop: "auto",
          }}
        >
          <div
            style={{
              background: "#fafafa",
              borderRadius: "8px",
              padding: "10px 12px",
              border: "1px solid #f0f0f0",
            }}
          >
            <div style={{ fontSize: "10px", color: "#aaa", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "3px" }}>
              Subscribers
            </div>
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#111", letterSpacing: "-0.01em" }}>
              {formatNumber(creator.final_subs)}
            </div>
          </div>
          <div
            style={{
              background: "#fafafa",
              borderRadius: "8px",
              padding: "10px 12px",
              border: "1px solid #f0f0f0",
            }}
          >
            <div style={{ fontSize: "10px", color: "#aaa", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "3px" }}>
              Total Views
            </div>
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#111", letterSpacing: "-0.01em" }}>
              {formatNumber(creator.final_views)}
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}

export default function Home() {
  const [creators, setCreators] = useState<Creator[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/creators.json")
      .then((r) => r.json())
      .then((data: Creator[]) => {
        // Sort by subscribers descending
        const sorted = [...data].sort((a, b) => (b.final_subs || 0) - (a.final_subs || 0));
        setCreators(sorted);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const totalSubs = useMemo(() => creators.reduce((s, c) => s + (c.final_subs || 0), 0), [creators]);
  const totalViews = useMemo(() => creators.reduce((s, c) => s + (c.final_views || 0), 0), [creators]);

  return (
    <div style={{ minHeight: "100vh", background: "#fafafa" }}>

      {/* Header */}
      <header
        style={{
          background: "#ffffff",
          borderBottom: "1px solid #ebebeb",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 1.5rem",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#E8002D">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            <span
              style={{
                fontSize: "15px",
                fontWeight: 600,
                color: "#111",
                letterSpacing: "-0.01em",
              }}
            >
              VidSummit Creators
            </span>
          </div>

          {/* Stats */}
          {!loading && (
            <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
              <div>
                <div
                  style={{
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#111",
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                  }}
                >
                  {formatNumber(totalSubs)}
                </div>
                <div style={{ fontSize: "11px", color: "#aaa", marginTop: "3px", fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                  Total Subscribers
                </div>
              </div>
              <div style={{ width: "1px", height: "32px", background: "#ebebeb" }} />
              <div>
                <div
                  style={{
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#111",
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                  }}
                >
                  {formatNumber(totalViews)}
                </div>
                <div style={{ fontSize: "11px", color: "#aaa", marginTop: "3px", fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                  Total Views
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main content */}
      <main className="container" style={{ paddingTop: "32px", paddingBottom: "64px" }}>
        {loading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "300px",
            }}
          >
            <div
              style={{
                width: "28px",
                height: "28px",
                border: "2px solid #eee",
                borderTopColor: "#E8002D",
                borderRadius: "50%",
                animation: "spin 0.7s linear infinite",
              }}
            />
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
              gap: "12px",
            }}
          >
            {creators.map((creator, i) => (
              <CreatorCard key={creator.handle + i} creator={creator} index={i} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid #ebebeb",
          background: "#fff",
          padding: "20px 0",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "12px", color: "#bbb" }}>
          VidSummit · Data via YouTube Data API
        </div>
      </footer>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
