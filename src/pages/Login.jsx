import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    console.log("Login com:", { email, password });
    alert("Tentando login... veja no console.log");
  }

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-passa-lilas to-passa-verde">
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-passa-lilas font-passa">
          Passa a Bola ⚽ Login Page
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="block w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-passa-lilas"
            required
          />
          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="block w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-passa-lilas"
            required
          />
          <button
            type="submit"
            className="block w-full bg-passa-verde text-white py-3 rounded-lg font-semibold shadow-md hover:bg-green-700 hover:scale-[1.02] transition"
          >
            Entrar
          </button>
        </form>

        <p className="text-sm text-center mt-4 font-passa">
          Não tem conta?{" "}
          <Link to="/register" className="text-passa-lilas hover:underline">
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  );
}
