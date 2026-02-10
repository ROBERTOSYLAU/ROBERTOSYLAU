# STELLA LUZ — SaaS
**Arquitetura com velocidade e clareza.**

Plataforma premium de produtividade para arquitetos e escritórios:
- Upload de imagens (prints, renders brutos, plantas, referências)
- Geração de imagens fotorrealistas com IA
- Organização por projeto + colaboração
- BYOK (o usuário conecta a própria conta de IA; o consumo é dele)

## Rotas
- `/app` — landing do SaaS
- `/app/login` — login
- `/app/register` — cadastro
- `/app/dashboard` — dashboard
- `/app/projects` — projetos
- `/app/projects/[id]` — visão do projeto
- `/app/connect-ai` — BYOK (conectar IA)
- `/arquitetura` — **em breve** (captação de clientes finais)

## Processo arquitetônico (base do produto)
Ideia/Rascunho → Planta baixa → 3D/Fachada → Render → Aprovação 1 → Design interior → Aprovação 2 → Projeto executivo (arquitetônico + complementares) → Compatibilização

## Rodar local
```bash
npm i
npm run dev
```
