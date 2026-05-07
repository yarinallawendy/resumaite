import Link from "next/link";
import { useRouter } from "next/router";

export default function Navbar() {
  const router = useRouter();

  const linkStyle = (path) => ({
    color: router.pathname === path ? "#a855f7" : "white",
    textDecoration: "none",
    fontWeight: router.pathname === path ? "bold" : "normal",
    fontSize: "0.95rem",
    letterSpacing: "0.05em",
  });

  return (
    <nav style={{
      background: "#0f172a", color: "white", padding: "18px 40px",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      borderBottom: "1px solid #1e293b"
    }}>
      <Link href="/" style={{ textDecoration: "none" }}>
        <h1 style={{ color: "#a855f7", margin: 0, fontSize: "1.4rem", letterSpacing: "-0.02em" }}>
          Resum<span style={{ color: "white" }}>AI</span>te
        </h1>
      </Link>
      <div style={{ display: "flex", gap: "32px" }}>
        <Link href="/" style={linkStyle("/")}>Home</Link>
        <Link href="/builder" style={linkStyle("/builder")}>Builder</Link>
        <Link href="/about" style={linkStyle("/about")}>About</Link>
      </div>
    </nav>
  );
}