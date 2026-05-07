import { useState } from "react";

export default function ResumeForm({ onSubmit }) {
  const [form, setForm] = useState({ name: "", email: "", summary: "" });
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (form.summary.length < 10) e.summary = "Summary must be at least 10 characters";
    return e;
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) return setErrors(errs);
    setErrors({});
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange}
        style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }} />
      {errors.name && <span style={{ color: "red" }}>{errors.name}</span>}

      <input name="email" placeholder="Email" value={form.email} onChange={handleChange}
        style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }} />
      {errors.email && <span style={{ color: "red" }}>{errors.email}</span>}

      <textarea name="summary" placeholder="Professional Summary (min 10 chars)" value={form.summary}
        onChange={handleChange} rows={4}
        style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }} />
      {errors.summary && <span style={{ color: "red" }}>{errors.summary}</span>}

      <button type="submit" style={{
        background: "#a855f7", color: "white", padding: "10px",
        border: "none", borderRadius: "4px", cursor: "pointer"
      }}>Generate Preview</button>
    </form>
  );
}
