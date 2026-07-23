"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

interface User {
  id: string;
  email: string;
  name: string | null;
  role: "ADMIN" | "TRAINER" | "MEMBER";
  createdAt: string;
}

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      const res = await fetch(`${apiUrl}/users`);
      if (!res.ok) {
        throw new Error(`Error ${res.status}: No se pudo obtener usuarios.`);
      }
      const json = await res.json();
      if (json.success) {
        setUsers(json.data);
      } else {
        throw new Error(json.message || "Error al cargar datos");
      }
    } catch (err: any) {
      console.error("Error fetching users:", err);
      setError(err.message || "Error de conexión con el backend NestJS");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const getRoleBadgeClass = (role: string) => {
    switch (role) {
      case "ADMIN":
        return "bg-purple-100 text-purple-800 border-purple-300";
      case "TRAINER":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "MEMBER":
      default:
        return "bg-emerald-100 text-emerald-800 border-emerald-300";
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Panel Principal - Administración</h2>
          <p className="text-sm text-gray-500 mt-1">
            Usuarios registrados obtenidos desde el Backend NestJS y Supabase PostgreSQL.
          </p>
        </div>
        <Button onClick={fetchUsers} disabled={loading} variant="outline" className="shadow-sm">
          {loading ? "Cargando..." : "🔄 Recargar Datos"}
        </Button>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-center justify-between">
          <span>⚠️ {error}</span>
          <Button variant="outline" size="sm" onClick={fetchUsers} className="text-red-700 border-red-300">
            Reintentar
          </Button>
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center text-gray-500 border border-gray-100">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-500 border-t-transparent mb-3"></div>
          <p className="font-medium">Cargando datos desde NestJS endpoint...</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <span className="font-semibold text-gray-700">Lista de Usuarios ({users.length})</span>
            <span className="text-xs text-gray-400">Endpoint: GET /users</span>
          </div>

          {users.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No hay usuarios en la base de datos. Ejecuta <code className="bg-gray-100 px-2 py-1 rounded text-pink-600 font-mono text-xs">npm run seed</code> en el backend.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                  <tr>
                    <th scope="col" className="px-6 py-3">Nombre</th>
                    <th scope="col" className="px-6 py-3">Email</th>
                    <th scope="col" className="px-6 py-3">Rol</th>
                    <th scope="col" className="px-6 py-3">ID Supabase</th>
                    <th scope="col" className="px-6 py-3">Fecha Registro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {user.name || "Sin nombre"}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{user.email}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getRoleBadgeClass(user.role)}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs font-mono text-gray-400">
                        {user.id}
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-500">
                        {user.createdAt ? new Date(user.createdAt).toLocaleDateString("es-ES", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit"
                        }) : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
