import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "60px 40px", maxWidth: "700px", margin: "0 auto" }}>
        <h1>About ResumAIte</h1>
        <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: "1.8" }}>
          ResumAIte is a collaborative resume builder designed for university students,
          career changers, and career coaches. Built as a web-native platform, it requires
          no installation and works on any device.
        </p>
        <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: "1.8", marginTop: "16px" }}>
          Our mission is to make professional resume writing accessible, collaborative, and
          AI-assisted — so you can focus on your story, not the formatting.
        </p>
      </div>
      <Footer />
    </>
  );
}