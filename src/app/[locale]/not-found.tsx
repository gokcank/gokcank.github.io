import Link from "next/link";

export default function NotFound() {
  return (
    <section
      style={{
        maxWidth: 640,
        margin: "5rem auto",
        padding: "3rem 1.5rem",
        textAlign: "center",
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-card)",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-code)",
          fontSize: "0.9rem",
          color: "var(--accent)",
          margin: "0 0 0.5rem",
          fontWeight: 600,
        }}
      >
        404
      </p>
      <h1 style={{ fontSize: "2rem", margin: "0 0 0.75rem" }}>Page Not Found</h1>
      <p style={{ color: "var(--text-muted)", margin: "0 0 1.5rem" }}>
        The page you are looking for does not exist.
      </p>
      <Link
        href="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
          padding: "0.6rem 1.2rem",
          borderRadius: "var(--radius-btn)",
          background: "var(--accent)",
          color: "var(--accent-on)",
          fontWeight: 600,
          textDecoration: "none",
        }}
      >
        ← Home
      </Link>
    </section>
  );
}
