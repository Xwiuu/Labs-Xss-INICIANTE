// app_secure.js — STORED XSS demo (COM MITIGAÇÃO)
const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: false }));

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

let posts = [];

app.get('/', (req, res) => {
  // escapar no momento de renderizar
  const items = posts.map(p => `<li>${p}</li>`).join('');
  res.send(`
    <h1>Stored XSS demo (SEGURA)</h1>
    <form method="post" action="/post">
      <input name="content" placeholder="conteúdo (ex.: Hello)"/>
      <button>Enviar</button>
    </form>
    <p>Posts:</p>
    <ul>${items}</ul>
  `);
});

app.post('/post', (req, res) => {
  const content = req.body.content || '';
  // salva escapado para evitar injeção
  posts.push(escapeHtml(content));
  res.redirect('/');
});

app.listen(3000, () => console.log('Listening on http://localhost:3000 (SECURE)'));
