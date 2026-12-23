# Contexto do Projeto — Gestor de Demandas de Suporte (Kanban & Lista)

## Objetivo
Aplicação web para gestão diária de demandas de suporte (técnico, administrativo, treinamentos e demais setores), inicialmente para uso individual com arquitetura preparada para expansão para equipe.

## Estrutura de Arquivos
- `index.html`: Estrutura semântica da aplicação, sidebar de setores, painel KPI, quadro Kanban, tabela em Lista e modais (Nova Demanda, Detalhes/Edição, Setor e Equipe).
- `styles.css`: Design system dark mode minimalista, fonte DM Sans, layout Flexbox sem overflow nos modais e estilos responsivos.
- `app.js`: Estado da aplicação, `StorageService` (persistência isolada), templates rápidos por setor, Drag-and-Drop, edição inline e customização sincronizada de cores de status e setores.

## Diretrizes Visuais e de UI
- Idioma da interface: Português (Brasil).
- Tipografia: Google Fonts **DM Sans** (pesos 400, 500, 600 e 700) em toda a aplicação.
- Tema: Dark mode minimalista (`#141416` / `#1c1c1f`), bordas sutis, destaque em azul (`#3b82f6` em hover/foco) e `color-scheme: dark` para controles nativos.
- Modais: Usar layout Flexbox (`max-height`, `min-height: 0`) com cabeçalho e rodapé fixos e rolagem apenas no `.modal-body`, evitando vazamento de inputs e cortes no botão de salvar.
- Campos com indicador de cor (Setor e Status): manter bolinha colorida integrada dentro de `.select-with-dot` (40px de altura) para alinhamento uniforme.

## Estrutura Funcional Obrigatória
- **Espaços/Setores:** Demandas isoladas por setor (padrão: Suporte Geral, Farmácia, Administrativo, Programação) + Visão Geral consolidada. Todos os campos de setor (nome, descrição, cor, ícone e categorias sugeridas) devem permanecer editáveis, com migração segura em caso de exclusão.
- **Visualizações:** Alternância entre Quadro Kanban (com Drag-and-Drop) e Visualização em Lista (com edição inline de status e setor).
- **Cores dos Status:** Personalizáveis na criação, edição e cabeçalho das colunas do Kanban (popover rápido), refletindo em tempo real nas colunas, cards e badges.
- **Persistência:** Manter o acesso a dados isolado na camada `StorageService` (atualmente em `localStorage` com fallback em memória e exportação/importação JSON) para facilitar migração futura para API/banco de dados (ex.: PHP/MySQL, Node.js ou Supabase).
