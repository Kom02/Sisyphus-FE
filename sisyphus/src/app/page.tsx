"use client";

import { useEffect, useState } from "react";

export default function HomePage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
    fetch(`${apiUrl}/users`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP Error ${res.status}`);
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Error al conectar con el backend");
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "monospace", backgroundColor: "#1e1e1e", color: "#00ff66", minHeight: "100vh" }}>
      <h1 style={{ color: "#ffffff", fontSize: "20px", marginBottom: "10px" }}>
        Datos recibidos desde el Backend (NestJS / Supabase):
      </h1>

      {loading && <p style={{ color: "#yellow" }}>Cargando datos...</p>}

      {error && <p style={{ color: "#ff5555" }}>Error: {error}</p>}

      {!loading && !error && (
        <div>
          <h2 style={{ color: "#888", fontSize: "14px", marginBottom: "5px" }}>Valores sin formato (JSON RAW):</h2>
          <pre style={{ backgroundColor: "#111", padding: "15px", borderRadius: "5px", overflowX: "auto", border: "1px solid #333" }}>
            {JSON.stringify(data, null, 2)}
          </pre>

          <h2 style={{ color: "#888", fontSize: "14px", marginTop: "20px", marginBottom: "5px" }}>Valores como texto plano:</h2>
          <div style={{ backgroundColor: "#111", padding: "15px", borderRadius: "5px", border: "1px solid #333" }}>
            {Array.isArray(data?.data) ? (
              data.data.map((user: any, index: number) => (
                <div key={user.id || index} style={{ marginBottom: "8px" }}>
                  {user.id} | {user.name} | {user.email} | {user.role} | {user.createdAt}
                </div>
              ))
            ) : (
              <div>Sin datos disponibles</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
