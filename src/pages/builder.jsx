import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";

export default function Builder() {
  const [resumeData, setResumeData] = useState(null);

  return (
    <>
      <Navbar />
      <div style={{ padding: "40px", maxWidth: "1000px", margin: "0 auto" }}>
        <h1 style={{ marginBottom: "30px" }}>Resume Builder</h1>
        <div style={{ display: "flex", gap: "40px" }}>
          <div style={{ flex: 1 }}>
            <h2>Your Details</h2>
            <ResumeForm onSubmit={setResumeData} />
          </div>
          <div style={{ flex: 1 }}>
            <h2>Live Preview</h2>
            <ResumePreview data={resumeData} />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}