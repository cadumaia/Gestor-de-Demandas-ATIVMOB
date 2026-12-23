# Gestor de Demandas de Suporte — Kanban & Lista

Aplicação web modular em HTML, CSS e JavaScript puro para controle diário de demandas de suporte organizadas por setores (**Suporte Geral**, **Farmácia**, **Administrativo** e **Programação**), pronta para uso individual e preparada para expansão para equipe.

## Estrutura do Pacote

```text
gestor-suporte-kanban/
├── index.html                          # Interface principal e modais
├── styles.css                          # Tema escuro (DM Sans) e layout responsivo
├── app.js                              # Lógica, Drag-and-Drop e StorageService
├── README.md                           # Este guia rápido
└── .agents/
    └── rules/
        └── contexto-kanban.md          # Regra de workspace para o Antigravity IDE
```

## Como Abrir no Antigravity IDE

1. Extraia a pasta `gestor-suporte-kanban` em um diretório local (ex.: `C:\Projetos\gestor-suporte-kanban`).
2. Abra o **Antigravity IDE** e selecione **Open Folder** apontando para a pasta extraída (ou crie o projeto pelo Antigravity App via **Add Folder → Open IDE**).
3. A regra em `.agents/rules/contexto-kanban.md` já será reconhecida automaticamente no workspace para orientar o agente do IDE.
4. Para testar localmente no navegador:
   - Abra `index.html` diretamente no navegador, **ou**
   - No terminal integrado do Antigravity IDE, execute um servidor local simples:
     ```bash
     npx serve .
     # ou com Python:
     python -m http.server 5500
     ```

## Principais Funcionalidades

- **Espaços por Setor:** Navegação lateral entre setores com contadores dinâmicos, **Visão Geral (Todos)** e edição completa de nome, descrição, cor, ícone e categorias sugeridas.
- **Kanban + Lista:** Arraste e solte cards entre colunas no Kanban ou edite **Setor** e **Status** diretamente na tabela em Lista.
- **Cores dos Status Personalizáveis:** Altere cores na criação, na edição ou clicando diretamente na bolinha colorida no cabeçalho de qualquer coluna do Kanban.
- **Painel Foco do Dia:** 5 indicadores clicáveis que filtram o quadro/lista instantaneamente.
- **Atalhos de Teclado:** `/` para buscar, `N` para nova demanda e `Esc` para fechar modais.
- **Backup e Expansão:** Exporte/importe seus dados em JSON e gerencie novos membros da equipe pelo botão **Equipe**. Para conectar a um backend (PHP/MySQL ou Supabase), substitua apenas os métodos dentro de `StorageService` em `app.js`.
