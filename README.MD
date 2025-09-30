# XSS Labs — Reflected / DOM / Stored (Node)

Mini-labs para estudar e praticar vulnerabilidades XSS (Cross-Site Scripting) e suas mitigações.
**Apenas para uso em ambiente local / VMs controladas.**

## Conteúdo do repositório
- `reflected.html` — demo de **Reflected XSS** (query string).
- `dom.html` — demo de **DOM-based XSS** (location.hash).
- `app_insecure.js` — **Stored XSS** demo (Node + Express) — intencionalmente vulnerável.
- `app_secure.js` — mesma app com **mitigações** (escape + CSP example).
- `vulneravel.html` — teste rápido local para forçar execução inline (apenas para laboratório).
- `README.md` — este arquivo.

---

## Como rodar (Stored XSS)
1. Instalar dependências:
   ```bash
   npm install


Rodar versão insegura (ver comportamento do ataque):

node app_insecure.js
# abrir http://localhost:3000


Rodar versão segura (ver mitigação):

node app_secure.js
# abrir http://localhost:3000


Para testes rápidos dos HTMLs, basta abrir reflected.html e dom.html no navegador (via Live Server ou file://).