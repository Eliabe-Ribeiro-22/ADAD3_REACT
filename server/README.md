# ADAD3 Backend

API NestJS e MySQL para alunos, notas e chamadas.

```bash
cp server/.env.example server/.env
mysql -u root -p < database/schema.sql
cd server
npm install
npm run start:dev
```

API: `http://localhost:3000/api`

## Rotas

- `GET|POST /api/alunos`
- `GET /api/alunos?nome=texto`
- `PUT|DELETE /api/alunos/:id`
- `GET|POST /api/notas`
- `GET /api/notas?data=YYYY-MM-DD`
- `PUT|DELETE /api/notas/:id`
- `GET|POST /api/chamadas`
- `GET /api/chamadas?data=YYYY-MM-DD`
- `PUT|DELETE /api/chamadas/:id`
- `GET /api/chamadas/:id/alunos`
- `PUT /api/chamadas/:id/presencas`

Alunos, notas e chamadas são inativados, não removidos. Nenhuma alteração das chamadas modifica `DATA_CHAMADA`. Ao criar uma chamada, alunos ativos da faixa informada são vinculados com status `ausente`.
