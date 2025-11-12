import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:3000/profile";

const RestAPI = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [form, setForm] = useState({ id: null, name: "", picture: "" });
  const [isEditing, setIsEditing] = useState(false);

  // Ambil data dari JSON Server
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setUsers(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Gagal mengambil data dari server.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Tambah user
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name) return alert("Isi nama terlebih dahulu.");
    try {
      await axios.post(API, {
        name: form.name,
        picture: form.picture || "",
      });
      setForm({ id: null, name: "", picture: "" });
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Gagal tambah user.");
    }
  };

  // Edit user
  const startEdit = (user) => {
    setIsEditing(true);
    setForm({ id: user.id, name: user.name, picture: user.picture || "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setForm({ id: null, name: "", picture: "" });
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    if (!form.name) return alert("Nama harus diisi.");
    try {
      await axios.put(`${API}/${form.id}`, {
        name: form.name,
        picture: form.picture || "",
      });
      setIsEditing(false);
      setForm({ id: null, name: "", picture: "" });
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Gagal mengubah user.");
    }
  };

  // Hapus user
  const handleDelete = async (id) => {
    if (!confirm("Hapus user ini?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      console.error(err);
      alert("Gagal menghapus user.");
    }
  };

  // 🔹 Data CV Otomatis
  const getCV = (name) => {
    const cvData = {
      Fieken: {
        nama: "Fieken Tangkuman",
        umur: 19,
        pendidikan: "Universitas Klabat",
        keahlian: "Desain Figma",
        pengalaman: "Membuat Web Laundry dan Marketplace",
      },
      Bleif: {
        nama: "Bleif Fieken",
        umur: 19,
        pendidikan: "Universitas Klabat",
        keahlian: "Javascript",
        pengalaman: "Membuat Mobile Memakai Android Studio",
      },
      Tangkuman: {
        nama: "Tangkuman Bleif",
        umur: 19,
        pendidikan: "Universitas Klabat",
        keahlian: "AI Chatbot",
        pengalaman: "Membuat Chatbot dengan RAG dan LLM",
      },
    };

    const key = Object.keys(cvData).find((k) =>
      name.toLowerCase().includes(k.toLowerCase())
    );
    return key ? cvData[key] : null;
  };

  if (loading) return <p className="m-4 text-gray-600">Loading...</p>;
  if (error) return <p className="m-4 text-red-600">{error}</p>;

  return (
    <div className="p-4 max-w-6xl mx-auto">
      {/* Form Tambah/Edit */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <h2 className="text-xl font-semibold mb-2">
          {isEditing ? "Edit User" : "Tambah User Baru"}
        </h2>
        <form
          onSubmit={isEditing ? handleEdit : handleCreate}
          className="flex flex-col md:flex-row gap-4 items-start"
        >
          <input
            className="border rounded px-3 py-2 flex-1"
            placeholder="Nama"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="border rounded px-3 py-2 w-full md:w-64"
            placeholder="Nama file gambar di public (contoh: pic1.jpg) atau URL lengkap"
            value={form.picture}
            onChange={(e) => setForm({ ...form, picture: e.target.value })}
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              {isEditing ? "Simpan" : "Tambah"}
            </button>
            {isEditing ? (
              <button
                type="button"
                onClick={cancelEdit}
                className="bg-gray-200 px-4 py-2 rounded"
              >
                Batal
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setForm({ id: null, name: "", picture: "" })}
                className="bg-gray-100 px-4 py-2 rounded"
              >
                Reset
              </button>
            )}
          </div>
        </form>
      </div>

      {/* 🔹 Grid User Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => {
          const cv = getCV(user.name);
          return (
            <div
              key={user.id}
              className="bg-blue-100 rounded-xl p-6 border border-gray-300 flex flex-col items-center text-center shadow-sm"
            >
              <h3 className="text-lg font-semibold mb-4">{user.name}</h3>

              {user.picture ? (
                <img
                  src={
                    user.picture.startsWith("http")
                      ? user.picture
                      : `/${user.picture}`
                  }
                  alt={user.name}
                  className="w-40 h-40 rounded-lg object-cover mb-4 transition-transform duration-200 transform hover:scale-105 hover:shadow-xl"
                />
              ) : (
                <div className="w-40 h-40 rounded-lg bg-gray-200 flex items-center justify-center mb-4">
                  No Image
                </div>
              )}

              {/* Tombol */}
              <div className="flex gap-2 mt-auto mb-3">
                <button
                  onClick={() => startEdit(user)}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                  Hapus
                </button>
              </div>

              {/* 🔹 CV Otomatis muncul */}
              {cv && (
                <div className="bg-white text-left p-4 rounded shadow-inner w-full mt-2">
                  <p><strong>Nama:</strong> {cv.nama}</p>
                  <p><strong>Umur:</strong> {cv.umur}</p>
                  <p><strong>Pendidikan:</strong> {cv.pendidikan}</p>
                  <p><strong>Keahlian:</strong> {cv.keahlian}</p>
                  <p><strong>Pengalaman:</strong> {cv.pengalaman}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RestAPI;
