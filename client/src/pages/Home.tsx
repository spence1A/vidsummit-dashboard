/*
 * VidSummit Creator Dashboard — Elegant Redesign
 * Design: Premium white, editorial feel — large cards, real logo, centered hero stats
 * Header: VidSummit logo (real) + "Creator Directory" subtitle
 * Hero: Total Subscribers + Total Views, large and centered
 * Cards: Large, prominent avatar, channel name, handle, sub count, view count
 * Sorted by subscribers descending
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

function formatNumberFull(n: number): string {
  if (!n || n === 0) return "—";
  if (n >= 1_000_000_000_000) return (n / 1_000_000_000_000).toFixed(2) + "T";
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(2) + "B";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toLocaleString();
}

function CreatorCard({ creator, index }: { creator: Creator; index: number }) {
  const [imgError, setImgError] = useState(false);
  const displayName = creator.yt_title || creator.name;

  const initials = displayName
    .split(" ")
    .slice(0, 2)
    .map((w: string) => w[0] || "")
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
        animationDelay: `${Math.min(index * 12, 400)}ms`,
      }}
    >
      <div
        className="card-inner"
        style={{
          background: "#ffffff",
          border: "1px solid #e5e5e5",
          borderRadius: "16px",
          padding: "28px 24px 24px",
          transition: "border-color 0.2s, box-shadow 0.2s, transform 0.2s",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          position: "relative",
          overflow: "hidden",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = "#c8c8c8";
          el.style.boxShadow = "0 8px 32px rgba(0,0,0,0.08)";
          el.style.transform = "translateY(-3px)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = "#e5e5e5";
          el.style.boxShadow = "none";
          el.style.transform = "translateY(0)";
        }}
      >
        {/* Subtle top accent line */}
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: "3px",
          background: "linear-gradient(90deg, #E8002D 0%, #ff4d6d 100%)",
          borderRadius: "16px 16px 0 0",
          opacity: 0,
          transition: "opacity 0.2s",
        }} className="card-accent" />

        {/* Avatar + Identity */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {creator.thumbnail && !imgError ? (
            <img
              src={creator.thumbnail}
              alt={displayName}
              onError={() => setImgError(true)}
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                objectFit: "cover",
                flexShrink: 0,
                border: "2px solid #f0f0f0",
              }}
            />
          ) : (
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: "#f5f5f5",
                border: "2px solid #ebebeb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                fontWeight: 600,
                color: "#bbb",
                flexShrink: 0,
                letterSpacing: "0.02em",
              }}
            >
              {initials}
            </div>
          )}
          <div style={{ minWidth: 0, flex: 1 }}>
            <div
              style={{
                fontSize: "15px",
                fontWeight: 600,
                color: "#0f0f0f",
                lineHeight: 1.35,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                letterSpacing: "-0.01em",
              }}
            >
              {displayName}
            </div>
            <div
              style={{
                fontSize: "12.5px",
                color: "#aaa",
                marginTop: "3px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                fontWeight: 400,
              }}
            >
              {creator.handle}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "#f0f0f0" }} />

        {/* Stats */}
        <div style={{ display: "flex", gap: "12px", marginTop: "auto" }}>
          <div style={{ flex: 1 }}>
            <div style={{
              fontSize: "10px",
              fontWeight: 600,
              color: "#c0c0c0",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "6px",
            }}>
              Subscribers
            </div>
            <div style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#0f0f0f",
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}>
              {formatNumber(creator.final_subs)}
            </div>
          </div>
          <div style={{ width: "1px", background: "#f0f0f0", flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{
              fontSize: "10px",
              fontWeight: 600,
              color: "#c0c0c0",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "6px",
            }}>
              Total Views
            </div>
            <div style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#0f0f0f",
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}>
              {formatNumber(creator.final_views)}
            </div>
          </div>
        </div>

        {/* Visit channel tag */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "11.5px",
          fontWeight: 500,
          color: "#E8002D",
          marginTop: "-4px",
        }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="#E8002D">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
          View Channel
        </div>
      </div>

      <style>{`
        .card-inner:hover .card-accent {
          opacity: 1 !important;
        }
      `}</style>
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
        const sorted = [...data].sort((a, b) => (b.final_subs || 0) - (a.final_subs || 0));
        setCreators(sorted);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const totalSubs = useMemo(() => creators.reduce((s, c) => s + (c.final_subs || 0), 0), [creators]);
  const totalViews = useMemo(() => creators.reduce((s, c) => s + (c.final_views || 0), 0), [creators]);

  return (
    <div style={{ minHeight: "100vh", background: "#f7f7f7" }}>

      {/* Top nav bar — logo only */}
      <nav style={{
        background: "#ffffff",
        borderBottom: "1px solid #ebebeb",
        padding: "0 2rem",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <img
          src="/vidsummit-logo.png"
          alt="VidSummit"
          style={{ height: "36px", objectFit: "contain" }}
        />
      </nav>

      {/* Hero stats section */}
      <div style={{
        background: "#ffffff",
        borderBottom: "1px solid #ebebeb",
        padding: "48px 2rem 52px",
        textAlign: "center",
      }}>
        <div style={{
          fontSize: "13px",
          fontWeight: 600,
          color: "#E8002D",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: "12px",
        }}>
          Creator Directory
        </div>
        <h1 style={{
          fontSize: "clamp(28px, 4vw, 42px)",
          fontWeight: 700,
          color: "#0f0f0f",
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          margin: "0 0 40px",
        }}>
          VidSummit Creators
        </h1>

        {!loading && (
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0",
            background: "#fafafa",
            border: "1px solid #e8e8e8",
            borderRadius: "20px",
            overflow: "hidden",
          }}>
            <div style={{ padding: "20px 48px" }}>
              <div style={{
                fontSize: "clamp(32px, 5vw, 52px)",
                fontWeight: 800,
                color: "#0f0f0f",
                letterSpacing: "-0.04em",
                lineHeight: 1,
              }}>
                {formatNumberFull(totalSubs)}
              </div>
              <div style={{
                  fontSize: "11px",
                fontWeight: 600,
                color: "#aaa",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginTop: "8px",
              }}>
              YouTube Subscribers
            </div>
            </div>
            <div style={{ width: "1px", background: "#e8e8e8", alignSelf: "stretch" }} />
            <div style={{ padding: "20px 48px" }}>
              <div style={{
                fontSize: "clamp(32px, 5vw, 52px)",
                fontWeight: 800,
                color: "#0f0f0f",
                letterSpacing: "-0.04em",
                lineHeight: 1,
              }}>
                {formatNumberFull(totalViews)}
              </div>
              <div style={{
                fontSize: "11px",
                fontWeight: 600,
                color: "#aaa",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginTop: "8px",
              }}>
              YouTube Views
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Creator grid */}
      <main style={{
        maxWidth: "1320px",
        margin: "0 auto",
        padding: "40px 2rem 80px",
      }}>
        {loading ? (
          <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "300px",
          }}>
            <div style={{
              width: "32px",
              height: "32px",
              border: "2.5px solid #eee",
              borderTopColor: "#E8002D",
              borderRadius: "50%",
              animation: "spin 0.7s linear infinite",
            }} />
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "16px",
          }}>
            {creators.map((creator, i) => (
              <CreatorCard key={creator.handle + i} creator={creator} index={i} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid #ebebeb",
        background: "#fff",
        padding: "24px 2rem",
        textAlign: "center",
      }}>
        <img
          src="/vidsummit-logo.png"
          alt="VidSummit"
          style={{ height: "24px", objectFit: "contain", opacity: 0.4 }}
        />
        <div style={{ fontSize: "11px", color: "#ccc", marginTop: "8px" }}>
          Data via YouTube Data API
        </div>
      </footer>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
