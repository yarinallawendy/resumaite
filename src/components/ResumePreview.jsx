export default function ResumePreview({ data }) {
  if (!data) return <p style={{ color: "#94a3b8" }}>Fill the form and click Generate Preview.</p>;
  return (
    <div style={{ border: "1px solid #a855f7", borderRadius: "8px", padding: "24px", background: "#faf5ff" }}>
      <h2 style={{ margin: "0 0 8px" }}>{data.name}</h2>
      <p style={{ color: "#6b7280", margin: "0 0 16px" }}>{data.email}</p>
      <p>{data.summary}</p>
    </div>
  );
}
