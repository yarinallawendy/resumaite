export default function FeatureCard({ title, description }) {
  return (
    <div style={{
      border: "1px solid #e2e8f0", borderRadius: "8px",
      padding: "20px", background: "#f8fafc", flex: 1
    }}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
