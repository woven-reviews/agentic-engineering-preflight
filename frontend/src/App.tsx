import { useEffect, useState } from "react"

const API = import.meta.env.VITE_API_URL ?? ""

const PREFLIGHT_KEY = "WOVEN-PREFLIGHT-GREEN"
const RETURN_URL = "https://scenarios.woventeams.com/preflight/passed?key=WOVEN-PREFLIGHT-GREEN"

type Status = "checking" | "ok" | "error"

export function App() {
  const [status, setStatus] = useState<Status>("checking")
  const [detail, setDetail] = useState("")
  const [copied, setCopied] = useState(false)

  const copyKey = () => {
    void navigator.clipboard.writeText(PREFLIGHT_KEY).then(() => setCopied(true))
  }

  useEffect(() => {
    fetch(`${API}/api/v1/utils/db-check/`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((d) => {
        setStatus("ok")
        setDetail(`database: ${d.database}`)
      })
      .catch((e) => {
        setStatus("error")
        setDetail(String(e))
      })
  }, [])

  const color = status === "ok" ? "#16a34a" : status === "error" ? "#dc2626" : "#666"

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "3rem", maxWidth: 640 }}>
      <h1>Environment Preflight</h1>
      <p>
        If you can read this and see a green check below, your machine can build and run the
        full stack — frontend, backend, and database all came up and can talk to each other.
      </p>
      <p style={{ fontSize: "1.5rem", color }}>
        {status === "ok" ? "✅ Stack is up" : status === "error" ? "❌ Stack check failed" : "⏳ Checking…"}
      </p>
      <pre style={{ color }}>{detail}</pre>
      {status === "ok" && (
        <section
          style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid #e5e7eb" }}
        >
          <p style={{ margin: "0 0 0.5rem" }}>Your pre-flight key:</p>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <code
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "1.1rem",
                padding: "0.5rem 0.75rem",
                background: "#f3f4f6",
                border: "1px solid #d1d5db",
                borderRadius: 6,
                userSelect: "all",
              }}
            >
              {PREFLIGHT_KEY}
            </code>
            <button
              type="button"
              onClick={copyKey}
              style={{ padding: "0.5rem 0.75rem", borderRadius: 6, cursor: "pointer" }}
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <p style={{ margin: "1.5rem 0" }}>
            <a
              href={RETURN_URL}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-block",
                padding: "0.75rem 1.25rem",
                background: "#16a34a",
                color: "#fff",
                borderRadius: 6,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Return to Woven to unlock your assessment
            </a>
          </p>
          <p style={{ margin: 0, color: "#666" }}>
            {"If the link doesn't unlock it, paste the key into your Woven Getting Started page."}
          </p>
        </section>
      )}
    </main>
  )
}
