import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FeatureCard from "../components/FeatureCard";

export default function Home() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "60px 40px", maxWidth: "900px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "2.5rem", color: "#0f172a" }}>Collaborative AI Resume Builder</h1>
        <p style={{ fontSize: "1.2rem", color: "#475569", marginBottom: "40px" }}>
          Build resumes with teammates, mentors, and AI suggestions — all in real time.
        </p>
        <div style={{ display: "flex", gap: "20px" }}>
          <FeatureCard title="🤖 AI Suggestions" description="Get smart bullet point rewrites and keyword tips instantly." />
          <FeatureCard title="👁️ Live Preview" description="See your resume update as you type — no refresh needed." />
          <FeatureCard title="📄 Export PDF" description="Download ATS-friendly resumes in one click." />
        </div>
      </div>
      <Footer />
    </>
  );
}