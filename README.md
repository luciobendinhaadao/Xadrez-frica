# Xadrez África ♟️

Rede social para enxadristas africanos, começando por Angola. A plataforma aproxima jogadores, clubes e organizadores, permitindo partilhar partidas, posições e torneios.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase (Postgres, Auth e Storage)
- chess.js + react-chessboard
- Português, inglês e francês

## Desenvolvimento
```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Configure `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` com as credenciais do projeto Supabase.

## Estado
MVP inicial: estrutura de navegação, páginas de entrada, feed, perfil, torneios e componentes de xadrez. A autenticação e as operações sociais devem ser ligadas ao Supabase antes de produção.
