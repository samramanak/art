"use client";
import Image from "next/image";

export default function ArtPage() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-black/30 backdrop-blur-md">
        <h1 className="text-2xl font-bold">🎨 Art & Creativity</h1>
        <div className="space-x-6">
          <a href="#home" className="hover:text-yellow-200">Home</a>
          <a href="#gallery" className="hover:text-yellow-200">Gallery</a>
          <a href="#about" className="hover:text-yellow-200">About</a>
          <a href="#contact" className="hover:text-yellow-200">Contact</a>
        </div>
      </nav>

      {/* Home */}
      <section id="home" className="text-center p-16">
        <h2 className="text-5xl font-extrabold mb-6">Unleash Your Creativity</h2>
        <p className="max-w-2xl mx-auto text-lg">Art has no rules — express yourself with colors, shapes, and imagination.</p>
      </section>

      {/* Gallery with 4 Pics */}
      <section id="gallery" className="p-10 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <Image src="/a1.jpg" alt="Art 1" width={400} height={300} className="rounded-xl shadow-lg" />
        <Image src="/a2.jpg" alt="Art 2" width={400} height={300} className="rounded-xl shadow-lg" />
        <Image src="/a3.jpg" alt="Art 3" width={400} height={300} className="rounded-xl shadow-lg" />
        <Image src="/a4.jpg" alt="Art 4" width={400} height={300} className="rounded-xl shadow-lg" />
      </section>

      {/* About */}
      <section id="about" className="p-16 bg-black/40 text-center">
        <h2 className="text-4xl font-bold mb-6">About Art</h2>
        <p className="max-w-3xl mx-auto">
          Art is freedom. It allows us to dream, to innovate, and to connect with others without words.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="p-16 text-center">
        <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
        <p className="mb-6">Want to showcase your artwork? Get in touch now.</p>
        <input type="text" placeholder="Your Email" className="p-3 rounded-md w-64 text-black" />
        <button className="ml-4 px-6 py-3 rounded-lg bg-yellow-400 text-black font-bold hover:bg-yellow-500">
          Submit
        </button>
      </section>
    </main>
  );
}
