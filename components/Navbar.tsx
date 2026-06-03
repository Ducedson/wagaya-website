"use client";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="font-bold text-2xl text-blue-600">
          WAGAYA
        </h1>

        <ul className="hidden md:flex gap-8">
          <li>Início</li>
          <li>Sobre</li>
          <li>Serviços</li>
          <li>Contacto</li>
        </ul>
      </div>
    </nav>
  );
}