📄 README.md
# ⚽ Passa a Bola - Login & Cadastro

Este projeto faz parte do **Passa a Bola**, iniciativa para organizar e dar visibilidade ao futebol feminino.  
Aqui temos a **base do sistema de autenticação**, com páginas de **Login** e **Cadastro de Jogadoras**, já estilizadas com **Tailwind CSS 4** e integradas a um tema personalizado (cores lilás e verde, identidade do projeto).

---

## 🚀 Tecnologias utilizadas
- [React](https://react.dev/) + [Vite](https://vitejs.dev/) → Frontend rápido e moderno
- [React Router DOM](https://reactrouter.com/) → Rotas de navegação (Login, Cadastro)
- [Tailwind CSS v4](https://tailwindcss.com/) → Estilização utilitária com tema customizado
- [PostCSS](https://postcss.org/) + [Autoprefixer](https://github.com/postcss/autoprefixer) → processamento do CSS
- Fonte [Poppins](https://fonts.google.com/specimen/Poppins) → tipografia padrão do projeto

---

## 📂 Estrutura do projeto


pagina-login/
┣ 📂 src/
┃ ┣ 📂 pages/
┃ ┃ ┣ Login.jsx # Página de login
┃ ┃ ┣ Register.jsx # Página de cadastro
┃ ┣ App.jsx # Definição das rotas
┃ ┣ main.jsx # Entrada da aplicação
┃ ┣ index.css # Configuração global do Tailwind
┣ tailwind.config.js # Configuração do Tailwind + cores personalizadas
┣ postcss.config.js # Configuração PostCSS
┣ index.html # HTML principal + fonte Poppins


---

## 🎨 Identidade visual
Foram criadas **cores personalizadas** no `tailwind.config.js`:

- `bg-passa-lilas` → Roxo/lilás (#7c3aed)  
- `bg-passa-verde` → Verde (#16a34a)  
- `bg-passa-escuro` → Roxo-escuro (#1e1b4b)  
- `bg-passa-claro` → Cinza claro (#f3f4f6)  
- `font-passa` → Fonte **Poppins**

Exemplo de uso:
```jsx
<button className="bg-passa-verde text-white font-passa">
  Entrar
</button>

🖼️ Telas disponíveis

✅ Login → já centralizado, com card estilizado, botão verde e link para cadastro.
✅ Cadastro de Jogadora → formulário com nome, e-mail, senha, posição, time, data de nascimento e WhatsApp.
✅ Design responsivo (funciona em desktop e celular).

⚠️ Status atual

🔧 Autenticação real ainda não implementada → o login e cadastro são fakes, apenas exibem os dados no console.log.

🎨 Algumas animações e detalhes de estilo ainda estão em desenvolvimento.

💾 Integração com banco de dados/Prisma ainda não está conectada.

🏠 Tela inicial (Home) ainda não existe, por enquanto o app redireciona para /login.

▶️ Como rodar o projeto

Clone o repositório e instale as dependências:

git clone https://github.com/seu-usuario/passa-a-bola.git
cd passa-a-bola
npm install


Rodar o servidor de desenvolvimento:

npm run dev


Acesse:

http://localhost:5173


Se a porta estiver ocupada, o Vite abrirá em outra (ex: 5174).

📌 Próximos passos

 Implementar autenticação real (JWT/NextAuth/Prisma)

 Adicionar tela inicial (Home) com botões de acesso

 Melhorar responsividade em dispositivos menores

 Criar dashboard de jogadoras

📜 Licença

Projeto de estudo / protótipo — uso livre para aprendizado.