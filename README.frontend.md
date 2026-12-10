# ADAD3 Front-end

Aplicação React + TypeScript + Vite com Tailwind CSS v4 para gestão de alunos, notas e chamadas.

## Executar

Na raiz do repositório:

```bash
npm install
cp .env.example .env
npm run dev
```

Configure `VITE_API_URL` no `.env` se a API não estiver em `http://localhost:3000/api`. O backend precisa estar em execução e permitir a origem local via CORS.

Para validar a versão de produção, execute `npm run build`.
