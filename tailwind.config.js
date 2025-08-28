/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        passa: {
          lilas: "#7c3aed",   // lilás roxo vibrante
          verde: "#16a34a",   // verde folha
          escuro: "#1e1b4b",  // fundo roxo-escuro elegante
          claro: "#f3f4f6",   // cinza claro de fundo
        },
      },
      fontFamily: {
        passa: ["Poppins", "sans-serif"], // tipografia mais moderna
      },
    },
  },
  plugins: [],
}
