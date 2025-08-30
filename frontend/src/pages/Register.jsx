import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    birthdate: "",
    position: "",
    team: "",
    phone: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleRegister(e) {
    e.preventDefault();
    console.log("Cadastro:", form);
    alert("Cadastro fake... veja no console.log");
  }

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-passa-lilas to-passa-verde">
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-passa-verde font-passa">
          Cadastro de Jogadora ⚽
        </h2>

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Nome completo"
            value={form.name}
            onChange={handleChange}
            required
            className="block w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-passa-verde"
          />
          <input
            type="email"
            name="email"
            placeholder="E-mail"
            value={form.email}
            onChange={handleChange}
            required
            className="block w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-passa-verde"
          />
          <input
            type="password"
            name="password"
            placeholder="Senha"
            value={form.password}
            onChange={handleChange}
            required
            className="block w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-passa-verde"
          />
          <input
            type="date"
            name="birthdate"
            value={form.birthdate}
            onChange={handleChange}
            className="block w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-passa-verde"
          />
          <select
            name="position"
            value={form.position}
            onChange={handleChange}
            className="block w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-passa-verde"
          >
            <option value="">Selecione a posição</option>
            <option value="goleira">Goleira</option>
            <option value="zagueira">Zagueira</option>
            <option value="meio-campo">Meio-Campo</option>
            <option value="atacante">Atacante</option>
          </select>
          <input
            type="text"
            name="team"
            placeholder="Time atual"
            value={form.team}
            onChange={handleChange}
            className="block w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-passa-verde"
          />
          <input
            type="text"
            name="phone"
            placeholder="WhatsApp (opcional)"
            value={form.phone}
            onChange={handleChange}
            className="block w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-passa-verde"
          />
          <button
            type="submit"
            className="block w-full bg-passa-lilas text-white py-3 rounded-lg font-semibold shadow-md hover:bg-purple-800 hover:scale-[1.02] transition"
          >
            Cadastrar
          </button>
        </form>

        <p className="text-sm text-center mt-4 font-passa">
          Já tem conta?{" "}
          <Link to="/login" className="text-passa-lilas hover:underline">
            Fazer login
          </Link>
        </p>
      </div>
    </div>
  );
}
