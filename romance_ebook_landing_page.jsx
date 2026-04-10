import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function EbookLandingPage() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPass, setAdminPass] = useState("");

  const [books, setBooks] = useState([
    {
      title: "Thorns of the Forgotten Garden",
      price: "TTD 49",
      desc: "A gothic romance where love blooms in a cursed forest estate.",
      cover: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Moonlit Vows Beneath Ashen Pines",
      price: "TTD 39",
      desc: "Two souls bound by fate, torn by an ancient woodland curse.",
      cover: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "The Whispering Ivy Manor",
      price: "TTD 59",
      desc: "Secrets grow like ivy—beautiful, dangerous, inescapable.",
      cover: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80"
    }
  ]);

  const [form, setForm] = useState({ title: "", price: "", desc: "", cover: "" });

  const loginAdmin = () => {
    if (adminPass === "admin123") {
      setIsAdmin(true);
    } else {
      alert("Wrong password");
    }
  };

  const addBook = () => {
    if (!form.title || !form.price) return;
    setBooks([...books, form]);
    setForm({ title: "", price: "", desc: "", cover: "" });
  };

  const deleteBook = (index) => {
    setBooks(books.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-[#0b1f17] text-[#f5f0e6] font-serif">

      {/* HERO */}
      <section className="relative flex items-center justify-center text-center px-6 py-24 bg-gradient-to-b from-[#0b1f17] via-[#123524] to-[#0b1f17]">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e')] bg-cover bg-center" />

        <motion.div className="relative max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold">Romance Ebooks</h1>
          <p className="mt-4 text-[#d8c7a3]">Elegant stories of love, nature, and darkness.</p>
        </motion.div>
      </section>

      {/* ADMIN LOGIN */}
      {!isAdmin && (
        <section className="px-6 py-10 max-w-md mx-auto">
          <h2 className="text-2xl text-[#b08d57] mb-4">Admin Login</h2>

          <input
            type="password"
            placeholder="Admin password"
            className="w-full p-3 mb-4 bg-[#0f2a1d] border border-[#2a4a36]"
            value={adminPass}
            onChange={(e) => setAdminPass(e.target.value)}
          />

          <Button className="w-full bg-[#b08d57] text-black" onClick={loginAdmin}>
            Login
          </Button>
        </section>
      )}

      {/* ADMIN PANEL */}
      {isAdmin && (
        <section className="px-6 py-10 max-w-3xl mx-auto">
          <h2 className="text-2xl text-[#b08d57] mb-4">Admin Panel</h2>

          <div className="grid gap-3 mb-6">
            <input
              placeholder="Title"
              className="p-2 bg-[#0f2a1d] border border-[#2a4a36]"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <input
              placeholder="Price"
              className="p-2 bg-[#0f2a1d] border border-[#2a4a36]"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
            <input
              placeholder="Description"
              className="p-2 bg-[#0f2a1d] border border-[#2a4a36]"
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
            />
            <input
              placeholder="Cover Image URL"
              className="p-2 bg-[#0f2a1d] border border-[#2a4a36]"
              value={form.cover}
              onChange={(e) => setForm({ ...form, cover: e.target.value })}
            />

            <Button className="bg-[#b08d57] text-black" onClick={addBook}>
              Add Book
            </Button>
          </div>

          <div className="space-y-4">
            {books.map((book, i) => (
              <div key={i} className="p-4 bg-[#123524] border border-[#2a4a36] flex justify-between items-center">
                <div>
                  <p className="font-bold">{book.title}</p>
                  <p className="text-sm text-[#d8c7a3]">{book.price}</p>
                </div>
                <Button className="bg-red-600" onClick={() => deleteBook(i)}>
                  Delete
                </Button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SHOP */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl text-[#b08d57] mb-8 text-center">Romance Ebook Collection</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {books.map((book, i) => (
            <Card key={i} className="border-[#2a4a36] bg-[#123524]">
              <CardContent className="p-5">
                {book.cover && (
                  <img src={book.cover} className="w-full h-48 object-cover rounded-md mb-4" />
                )}
                <h3 className="text-lg font-semibold">{book.title}</h3>
                <p className="text-sm text-[#d8c7a3] mt-2">{book.desc}</p>
                <p className="mt-3 text-[#b08d57] font-bold">{book.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-10 text-center bg-[#08150f] text-[#d8c7a3]">
        <p>© {new Date().getFullYear()} Kam Anderson</p>
        <p className="text-sm mt-2">Contact: k.a.m.industrie@gmail.com</p>
      </footer>

    </div>
  );
}
