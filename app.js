/* =========================================================
   ATIVMOB - Gestor de Demandas de Suporte — Aplicação Principal
   Arquitetura preparada para migração futura para Backend
   ========================================================= */

(() => {
  'use strict';

  // ---------------------------------------------------------
  // Constantes e Catálogos Padrão
  // ---------------------------------------------------------
  const COLOR_PALETTE = [
    '#71717A', '#3B82F6', '#06B6D4', '#10B981', '#84CC16',
    '#F59E0B', '#F97316', '#EF4444', '#EC4899', '#8B5CF6'
  ];

  const STATUS_DEFS = [
    { id: 'triagem',            label: 'Entrada / Triagem',      defaultColor: '#71717A' },
    { id: 'atendimento',        label: 'Em Atendimento',         defaultColor: '#3B82F6' },
    { id: 'agendado',           label: 'Agendado / Treinamento', defaultColor: '#06B6D4' },
    { id: 'aguardando_cliente', label: 'Aguardando Cliente',     defaultColor: '#F59E0B' },
    { id: 'aguardando_interno', label: 'Aguardando Interno',     defaultColor: '#8B5CF6' },
    { id: 'concluido',          label: 'Concluído',              defaultColor: '#10B981' }
  ];

  const SECTOR_ICONS = {
    headset:   '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
    pill:      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 20.5 19 12a4.95 4.95 0 1 0-7-7L3.5 13.5a4.95 4.95 0 1 0 7 7Z"/><line x1="8.5" y1="8.5" x2="15.5" y2="15.5"/></svg>',
    briefcase: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    code:      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    truck:     '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
    database:  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    shield:    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    layers:    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    users:     '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    wrench:    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'
  };

  const SECTOR_TABS = {
    suporte_geral: [
      { id: 'rotinas',         label: 'Rotinas',          mode: 'demands' },
      { id: 'documentacao',    label: 'Documentação',     mode: 'docs' },
      { id: 'treinamentos',    label: 'Treinamentos',     mode: 'demands' },
      { id: 'demandasricarte', label: 'Demandas Ricarte', mode: 'demands' }
    ]
  };

  const DEFAULT_DOC_GROUPS = [
    {
      id: 'grp_tarifarios',
      name: 'Tarifários',
      description: 'Tabelas de preços, fretes e condições comerciais.',
      color: '#3B82F6'
    },
    {
      id: 'grp_psd',
      name: 'Documentos PSD',
      description: 'Manuais, procedimentos e arquivos PSD.',
      color: '#8B5CF6'
    }
  ];

  const DEFAULT_SECTORS = [
    {
      id: 'suporte_geral',
      name: 'Suporte Geral',
      description: 'Atendimentos técnicos da plataforma, rotinas, documentação e treinamentos.',
      color: '#3B82F6',
      icon: 'headset',
      types: ['Técnico', 'Treinamento', 'Demandas Ricarte', 'Dúvida', 'Orientação'],
      templates: [
        {
          label: 'Suporte Técnico',
          type: 'Técnico',
          tabId: 'rotinas',
          status: 'triagem',
          description: 'Contato do cliente:\nMódulo / Tela afetada:\nCenário / Erro relatado:\nSolução aplicada:',
          checklist: ['Reproduzir o erro na plataforma', 'Identificar causa (operação, cadastro ou bug)', 'Aplicar correção ou escalar', 'Confirmar funcionamento com o cliente']
        },
        {
          label: 'Treinamento',
          type: 'Treinamento',
          tabId: 'treinamentos',
          status: 'agendado',
          description: 'Participantes e perfis:\nEscopo / Módulos a abordar:\nLink da reunião:\nObservações pós-sessão:',
          checklist: ['Confirmar data, hora e participantes', 'Enviar convite e link', 'Testar ambiente e acessos', 'Realizar treinamento', 'Enviar material/gravação']
        },
        {
          label: 'Demandas Ricarte',
          type: 'Demandas Ricarte',
          tabId: 'demandasricarte',
          status: 'triagem',
          description: 'Solicitante / Contexto:\nDescrição da demanda:\nPrioridade / Prazo combinado:\nObservações:',
          checklist: ['Alinhar escopo da demanda', 'Executar ação necessária', 'Validar entrega com Ricarte']
        }
      ]
    }
  ];

  // ---------------------------------------------------------
  // Helpers de Data e ID
  // ---------------------------------------------------------
  function nowISO() {
    return new Date().toISOString();
  }

  function offsetHoursLocalInput(hours) {
    const d = new Date(Date.now() + hours * 3600 * 1000);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  // Formatter reutilizado: toLocaleString(options) cria um Intl.DateTimeFormat novo a cada chamada (caro).
  const DATE_TIME_BR_FMT = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });

  function formatDateTimeBR(value) {
    if (!value) return 'Sem prazo';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return DATE_TIME_BR_FMT.format(d);
  }

  function getDueState(dueDate, status) {
    if (!dueDate) return 'none';
    if (isDoneStatus(status)) return 'done';
    const now = Date.now();
    const target = new Date(dueDate).getTime();
    if (Number.isNaN(target)) return 'none';
    if (target < now) return 'overdue';
    if (target - now <= 24 * 3600 * 1000) return 'soon';
    return 'ok';
  }

  function getInitials(name) {
    if (!name) return '?';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function generateSeedData() {
    const statusColors = {};
    STATUS_DEFS.forEach((s) => { statusColors[s.id] = s.defaultColor; });

    const demands = [];
    const _unusedSeedDemands = [
      {
        id: 'DEM-101',
        sectorId: 'suporte_geral',
        tabId: 'rotinas',
        client: 'Leco Motos',
        title: 'Ajuste nas áreas de mapa para entrega expressa',
        type: 'Técnico',
        channel: 'WhatsApp',
        status: 'atendimento',
        priority: 'Alta',
        assignee: 'Você',
        dueDate: offsetHoursLocalInput(4),
        description: 'Contato do cliente: Marcos\nMódulo: Áreas de Mapa\nCenário: Polígono do bairro Centro não está capturando novos pedidos automaticamente.',
        checklist: [
          { text: 'Revisar coordenadas do polígono', done: true },
          { text: 'Testar simulação de endereço', done: false },
          { text: 'Confirmar com o cliente', done: false }
        ],
        logs: [
          { time: nowISO(), text: 'Demanda registrada via WhatsApp e iniciada análise das áreas.' }
        ],
        createdAt: nowISO()
      },
      {
        id: 'DEM-102',
        sectorId: 'suporte_geral',
        tabId: 'treinamentos',
        client: 'Distribuidora Horizonte',
        title: 'Treinamento inicial do painel de acompanhamento',
        type: 'Treinamento',
        channel: 'E-mail',
        status: 'agendado',
        priority: 'Normal',
        assignee: 'Você',
        dueDate: offsetHoursLocalInput(20),
        description: 'Participantes: Equipe de expedição (4 pessoas)\nPauta: Criação de rotas, acompanhamento em tempo real e relatórios.',
        checklist: [
          { text: 'Confirmar participantes e horário', done: true },
          { text: 'Enviar link da reunião', done: true },
          { text: 'Conduzir sessão de treinamento', done: false }
        ],
        logs: [
          { time: nowISO(), text: 'Treinamento agendado e link enviado por e-mail.' }
        ],
        createdAt: nowISO()
      },
      {
        id: 'DEM-103',
        sectorId: 'suporte_geral',
        tabId: 'rotinas',
        client: 'TransNorte Log',
        title: 'Erro ao exportar relatório mensal em CSV',
        type: 'Técnico',
        channel: 'Plataforma',
        status: 'aguardando_cliente',
        priority: 'Normal',
        assignee: 'Você',
        dueDate: offsetHoursLocalInput(-3),
        description: 'Solicitado ao cliente o filtro exato de datas utilizado para reproduzir a divergência de acentuação.',
        checklist: [
          { text: 'Solicitar print dos filtros', done: true },
          { text: 'Validar codificação ISO-8859-1', done: false }
        ],
        logs: [
          { time: nowISO(), text: 'Aguardando retorno do cliente com período exato do relatório.' }
        ],
        createdAt: nowISO()
      }
    ];

    return {
      version: 2,
      activeSectorId: 'suporte_geral',
      activeSectorTab: 'rotinas',
      activeView: 'kanban',
      viewsByScope: {},
      sectors: JSON.parse(JSON.stringify(DEFAULT_SECTORS)),
      statusColors,
      removedStatuses: [],
      customStatuses: [],
      statusLabels: {},
      team: ['Você'],
      demands,
      docGroups: DEFAULT_DOC_GROUPS.map((g) => ({ ...g, createdAt: nowISO() })),
      docItems: [],
      nextSeq: 111
    };
  }

  // ---------------------------------------------------------
  // StorageService (Camada isolada de persistência)
  // Para migrar para API (PHP/MySQL, Node ou Supabase),
  // substitua apenas load() e save() abaixo.
  // ---------------------------------------------------------
  const StorageService = (() => {
    const KEY = 'suporteflow_kanban_state_v2';
    let memoryFallback = null;

    function load() {
      try {
        const raw = window.localStorage.getItem(KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.sectors) && Array.isArray(parsed.demands)) {
            return normalizeState(parsed);
          }
        }
      } catch (_err) {
        if (memoryFallback) return normalizeState(memoryFallback);
      }
      const seed = generateSeedData();
      save(seed);
      return seed;
    }

    function save(data) {
      memoryFallback = data;
      try {
        const json = JSON.stringify(data);
        window.localStorage.setItem(KEY, json);
        return json.length;
      } catch (_err) {
        // Armazenamento cheio ou bloqueado: dados ficam apenas em memória (quem chama decide como avisar)
        return -1;
      }
    }

    function normalizeState(s) {
      const seed = generateSeedData();
      const statusColors = { ...seed.statusColors, ...(s.statusColors || {}) };
      const removedSectorIds = new Set(['farmacia', 'administrativo', 'programacao']);
      const removedSeedDemands = new Set(['DEM-101', 'DEM-102', 'DEM-103', 'DEM-104', 'DEM-105', 'DEM-106', 'DEM-107', 'DEM-108', 'DEM-109', 'DEM-110']);
      const filteredSectors = (s.sectors || []).filter((sec) => !removedSectorIds.has(sec.id));
      const sectors = filteredSectors.length ? filteredSectors : seed.sectors;
      const team = (s.team && s.team.length) ? s.team : ['Você'];
      const customStatuses = (Array.isArray(s.customStatuses) ? s.customStatuses : [])
        .filter((c) => c && c.id && c.label)
        .map((c) => ({ id: String(c.id), label: String(c.label), defaultColor: c.defaultColor || '#3B82F6', isDone: !!c.isDone, custom: true }));
      const activeSectorId = (s.activeSectorId === 'all' || sectors.some((sec) => sec.id === s.activeSectorId))
        ? s.activeSectorId
        : sectors[0].id;
      const demands = (Array.isArray(s.demands) ? s.demands : [])
        .filter((d) => !removedSeedDemands.has(d.id))
        .map((d) => (removedSectorIds.has(d.sectorId) ? { ...d, sectorId: sectors[0].id } : d));
      const activeSectorTab = (SECTOR_TABS.suporte_geral.some((t) => t.id === s.activeSectorTab)) ? s.activeSectorTab : 'rotinas';
      const fallbackView = ['list', 'calendar'].includes(s.activeView) ? s.activeView : 'kanban';
      const viewsByScope = {};
      if (s.viewsByScope && typeof s.viewsByScope === 'object') {
        Object.keys(s.viewsByScope).forEach((k) => {
          if (['kanban', 'list', 'calendar'].includes(s.viewsByScope[k])) {
            viewsByScope[k] = s.viewsByScope[k];
          }
        });
      } else if (fallbackView !== 'kanban') {
        const tabs = SECTOR_TABS[activeSectorId] || [];
        const initScope = activeSectorId === 'all'
          ? 'all'
          : (tabs.length ? `${activeSectorId}:${tabs.some((t) => t.id === activeSectorTab) ? activeSectorTab : tabs[0].id}` : activeSectorId);
        viewsByScope[initScope] = fallbackView;
      }
      return {
        version: 2,
        activeSectorId,
        activeSectorTab,
        activeView: fallbackView,
        viewsByScope,
        sectors,
        statusColors,
        customStatuses,
        statusLabels: (s.statusLabels && typeof s.statusLabels === 'object') ? s.statusLabels : {},        removedStatuses: (Array.isArray(s.removedStatuses) ? s.removedStatuses : []).filter((id) => STATUS_DEFS.some((st) => st.id === id)),
        team,
        demands,
        docGroups: Array.isArray(s.docGroups) ? s.docGroups : DEFAULT_DOC_GROUPS.map((g) => ({ ...g, createdAt: nowISO() })),
        docItems: Array.isArray(s.docItems) ? s.docItems : [],
        lastBackupAt: typeof s.lastBackupAt === 'string' ? s.lastBackupAt : '',
        notifyEnabled: Boolean(s.notifyEnabled),
        nextSeq: Number(s.nextSeq) || (demands.length + 101)
      };
    }

    return { load, save, normalizeState };
  })();

  // ---------------------------------------------------------
  // Armazenamento de Arquivos Binários (IndexedDB + fallback em memória)
  // ---------------------------------------------------------
  const DocFileStore = (() => {
    const DB_NAME = 'suporteflow_doc_files_v1';
    const STORE = 'files';
    const mem = new Map();
    let dbPromise = null;

    function openDB() {
      if (dbPromise) return dbPromise;
      dbPromise = new Promise((resolve) => {
        if (!window.indexedDB) { resolve(null); return; }
        try {
          const req = window.indexedDB.open(DB_NAME, 1);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
        } catch (_e) {
          resolve(null);
        }
      });
      return dbPromise;
    }

    async function put(id, blob) {
      mem.set(id, blob);
      const db = await openDB();
      if (!db) return;
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).put(blob, id);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        } catch (_e) { resolve(); }
      });
    }

    async function get(id) {
      if (mem.has(id)) return mem.get(id);
      const db = await openDB();
      if (!db) return null;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE, 'readonly');
          const req = tx.objectStore(STORE).get(id);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => resolve(null);
        } catch (_e) { resolve(null); }
      });
    }

    async function remove(id) {
      mem.delete(id);
      const db = await openDB();
      if (!db) return;
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).delete(id);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        } catch (_e) { resolve(); }
      });
    }

    return { put, get, remove };
  })();

  // ---------------------------------------------------------
  // Estado em Memória e Filtros Temporários
  // ---------------------------------------------------------
  let state = StorageService.load();

  const uiState = {
    kpiFilter: null, // 'active' | 'urgent' | 'due' | 'scheduled' | 'waiting' | null
    search: '',
    type: 'all',
    priority: 'all',
    assignee: 'all',
    tag: 'all',
    detailSnapshot: '',
    editingDemandId: null,
    editingSectorId: null,
    tempSectorTypes: [],
    tempSectorIcon: 'headset',
    tempSectorColor: '#3B82F6',
    pendingChecklist: [],
    popoverStatusId: null,
    draggedDemandId: null,
    calMode: 'week', // 'week' | 'month'
    showArchived: false,
    expandedSectors: new Set(SECTOR_TABS[state.activeSectorId] ? [state.activeSectorId] : []),
    docsSearch: '',
    docsKindFilter: 'all',
    editingDocGroupId: null,
    tempDocGroupColor: '#3B82F6',
    docItemMode: 'file', // 'file' | 'link'
    columnSort: (() => { try { return JSON.parse(localStorage.getItem('kanbanColumnSort')) || {}; } catch (e) { return {}; } })(), // statusId -> 'due' | 'priority'
    calAnchor: new Date()
  };

  // ---------------------------------------------------------
  // Referências DOM
  // ---------------------------------------------------------
  const $ = (id) => document.getElementById(id);

  const els = {
    appShell: $('appShell'),
    sidebarBackdrop: $('sidebarBackdrop'),
    btnToggleSidebar: $('btnToggleSidebar'),
    btnMobileMenu: $('btnMobileMenu'),
    navAllSectors: $('navAllSectors'),
    countAllSectors: $('countAllSectors'),
    sectorList: $('sectorList'),
    btnNewSector: $('btnNewSector'),
    btnOpenTeam: $('btnOpenTeam'),
    teamCountBadge: $('teamCountBadge'),
    btnExportJson: $('btnExportJson'),
    btnImportJson: $('btnImportJson'),
    importFileInput: $('importFileInput'),

    headerSectorDot: $('headerSectorDot'),
    headerSectorTitle: $('headerSectorTitle'),
    headerSectorDesc: $('headerSectorDesc'),
    btnEditCurrentSector: $('btnEditCurrentSector'),
    topbarDemandControls: $('topbarDemandControls'),
    kpiStrip: $('kpiStrip'),
    filtersBar: $('filtersBar'),
    btnViewKanban: $('btnViewKanban'),
    btnViewList: $('btnViewList'),
    btnToggleArchive: $('btnToggleArchive'),
    btnArchiveDemand: $('btnArchiveDemand'),
    btnViewCalendar: $('btnViewCalendar'),
    calendarView: $('calendarView'),
    calGrid: $('calGrid'),
    calTitle: $('calTitle'),
    calUndated: $('calUndated'),
    btnCalPrev: $('btnCalPrev'),
    btnCalNext: $('btnCalNext'),
    btnCalToday: $('btnCalToday'),
    btnCalWeek: $('btnCalWeek'),
    btnCalMonth: $('btnCalMonth'),
    btnNewDemand: $('btnNewDemand'),

    kpiActive: $('kpiActive'),
    kpiUrgent: $('kpiUrgent'),
    kpiDue: $('kpiDue'),
    kpiScheduled: $('kpiScheduled'),
    kpiWaiting: $('kpiWaiting'),

    filterSearch: $('filterSearch'),
    filterType: $('filterType'),
    filterPriority: $('filterPriority'),
    filterAssignee: $('filterAssignee'),
    btnClearFilters: $('btnClearFilters'),
    filterTag: $('filterTag'),
    btnExportCsv: $('btnExportCsv'),
    tagSuggestions: $('tagSuggestions'),
    btnToggleNotify: $('btnToggleNotify'),
    notifyBtnLabel: $('notifyBtnLabel'),
    btnOpenShortcuts: $('btnOpenShortcuts'),
    modalShortcuts: $('modalShortcuts'),
    newRecurrence: $('newRecurrence'),
    newTags: $('newTags'),
    editRecurrence: $('editRecurrence'),
    editTags: $('editTags'),
    btnDuplicateDemand: $('btnDuplicateDemand'),

    kanbanBoard: $('kanbanBoard'),
    listView: $('listView'),
    listTableBody: $('listTableBody'),
    listEmptyState: $('listEmptyState'),

    // Documentação (Anexos & Links)
    docsView: $('docsView'),
    docsSearch: $('docsSearch'),
    docsKindFilter: $('docsKindFilter'),
    btnNewDocGroup: $('btnNewDocGroup'),
    btnNewDocItem: $('btnNewDocItem'),
    docsGroupsGrid: $('docsGroupsGrid'),
    docsEmptyState: $('docsEmptyState'),
    modalDocGroup: $('modalDocGroup'),
    modalDocGroupTitle: $('modalDocGroupTitle'),
    formDocGroup: $('formDocGroup'),
    docGroupName: $('docGroupName'),
    docGroupDesc: $('docGroupDesc'),
    docGroupColorSwatches: $('docGroupColorSwatches'),
    btnSaveDocGroup: $('btnSaveDocGroup'),
    modalDocItem: $('modalDocItem'),
    formDocItem: $('formDocItem'),
    docItemGroup: $('docItemGroup'),
    btnQuickNewDocGroup: $('btnQuickNewDocGroup'),
    btnDocKindFile: $('btnDocKindFile'),
    btnDocKindLink: $('btnDocKindLink'),
    docFileInputGroup: $('docFileInputGroup'),
    docItemFile: $('docItemFile'),
    docLinkInputGroup: $('docLinkInputGroup'),
    docItemUrl: $('docItemUrl'),
    docItemName: $('docItemName'),
    docItemNameHint: $('docItemNameHint'),
    docItemNotes: $('docItemNotes'),

    columnColorPopover: $('columnColorPopover'),
    popoverStatusName: $('popoverStatusName'),
    btnClosePopover: $('btnClosePopover'),
    popoverSwatches: $('popoverSwatches'),
    popoverColorPicker: $('popoverColorPicker'),
    popoverHexCode: $('popoverHexCode'),
    btnPopoverResetColor: $('btnPopoverResetColor'),

    // Modal Nova Demanda
    modalNewDemand: $('modalNewDemand'),
    formNewDemand: $('formNewDemand'),
    newTemplatesLabel: $('newTemplatesLabel'),
    newTemplatesGrid: $('newTemplatesGrid'),
    newSector: $('newSector'),
    newSectorDot: $('newSectorDot'),
    btnEditSectorFromNew: $('btnEditSectorFromNew'),
    newType: $('newType'),
    newTypeChips: $('newTypeChips'),
    newTabGroup: $('newTabGroup'),
    newTab: $('newTab'),
    newClient: $('newClient'),
    newChannel: $('newChannel'),
    newTitle: $('newTitle'),
    newStatus: $('newStatus'),
    newStatusDot: $('newStatusDot'),
    newPriority: $('newPriority'),
    newStatusPreview: $('newStatusPreview'),
    newStatusSwatches: $('newStatusSwatches'),
    newStatusColorPicker: $('newStatusColorPicker'),
    newStatusHex: $('newStatusHex'),
    btnNewStatusResetColor: $('btnNewStatusResetColor'),
    newAssignee: $('newAssignee'),
    newDueDate: $('newDueDate'),
    newDescription: $('newDescription'),

    // Modal Detalhes/Edição
    modalDetailDemand: $('modalDetailDemand'),
    formEditDemand: $('formEditDemand'),
    detailIdBadge: $('detailIdBadge'),
    editSector: $('editSector'),
    editSectorDot: $('editSectorDot'),
    btnEditSectorFromDetail: $('btnEditSectorFromDetail'),
    editType: $('editType'),
    editTypeChips: $('editTypeChips'),
    editTabGroup: $('editTabGroup'),
    editTab: $('editTab'),
    editClient: $('editClient'),
    editChannel: $('editChannel'),
    editTitle: $('editTitle'),
    editStatus: $('editStatus'),
    editStatusDot: $('editStatusDot'),
    editPriority: $('editPriority'),
    editStatusPreview: $('editStatusPreview'),
    editStatusSwatches: $('editStatusSwatches'),
    editStatusColorPicker: $('editStatusColorPicker'),
    editStatusHex: $('editStatusHex'),
    btnEditStatusResetColor: $('btnEditStatusResetColor'),
    editAssignee: $('editAssignee'),
    editDueDate: $('editDueDate'),
    editDescription: $('editDescription'),
    checklistProgressText: $('checklistProgressText'),
    checklistProgressBar: $('checklistProgressBar'),
    detailChecklist: $('detailChecklist'),
    newChecklistInput: $('newChecklistInput'),
    btnAddChecklistItem: $('btnAddChecklistItem'),
    detailCreatedAt: $('detailCreatedAt'),
    newLogInput: $('newLogInput'),
    btnAddLogItem: $('btnAddLogItem'),
    detailLogs: $('detailLogs'),
    btnDeleteDemand: $('btnDeleteDemand'),

    // Modal Setor
    modalSector: $('modalSector'),
    modalSectorTitle: $('modalSectorTitle'),
    formSector: $('formSector'),
    sectorNameInput: $('sectorNameInput'),
    sectorDescInput: $('sectorDescInput'),
    sectorColorSwatches: $('sectorColorSwatches'),
    sectorColorPicker: $('sectorColorPicker'),
    sectorColorHex: $('sectorColorHex'),
    sectorIconGrid: $('sectorIconGrid'),
    sectorTypesChips: $('sectorTypesChips'),
    sectorNewTypeInput: $('sectorNewTypeInput'),
    btnAddSectorType: $('btnAddSectorType'),
    sectorDeleteZone: $('sectorDeleteZone'),
    sectorMigrateSelect: $('sectorMigrateSelect'),
    btnDeleteSector: $('btnDeleteSector'),
    btnSaveSector: $('btnSaveSector'),

    // Modal Equipe
    modalTeam: $('modalTeam'),
    newMemberInput: $('newMemberInput'),
    btnAddMember: $('btnAddMember'),
    teamList: $('teamList'),

    toastContainer: $('toastContainer')
  };

  // ---------------------------------------------------------
  // Utilitários de Estado
  // ---------------------------------------------------------
  // Gravação no localStorage com debounce (JSON.stringify do estado inteiro é síncrono e caro).
  let persistTimer = null;
  function persist() {
    if (persistTimer) clearTimeout(persistTimer);
    persistTimer = setTimeout(flushPersist, 200);
  }

  function flushPersist() {
    if (persistTimer) {
      clearTimeout(persistTimer);
      persistTimer = null;
    }
    const size = StorageService.save(state);
    const now = Date.now();
    if (size < 0) {
      if (now - lastStorageWarnAt > 60000) {
        lastStorageWarnAt = now;
        showToast('Não foi possível salvar no navegador (armazenamento cheio ou bloqueado). Exporte um backup agora.', {
          variant: 'danger', duration: 9000, actionLabel: 'Exportar', onAction: exportBackup
        });
      }
    } else if (size > STORAGE_WARN_BYTES && !storageSizeWarned) {
      storageSizeWarned = true;
      showToast(`Armazenamento local quase cheio (${(size / 1048576).toFixed(1)} MB de ~5 MB). Arquive demandas antigas e exporte um backup.`, {
        variant: 'warning', duration: 9000, actionLabel: 'Exportar', onAction: exportBackup
      });
    }
  }

  const STORAGE_WARN_BYTES = 4 * 1024 * 1024;
  let lastStorageWarnAt = 0;
  let storageSizeWarned = false;

  window.addEventListener('pagehide', flushPersist);
  window.addEventListener('beforeunload', flushPersist);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushPersist();
  });

  // Re-render do quadro adiado/agrupado: usado quando o quadro está atrás de um modal.
  let renderTimer = null;
  function scheduleRenderAll(delay = 150) {
    if (renderTimer) clearTimeout(renderTimer);
    renderTimer = setTimeout(() => {
      renderTimer = null;
      renderAll();
    }, delay);
  }

  function getEditingDemand() {
    return state.demands.find((item) => item.id === uiState.editingDemandId);
  }

  function getSector(id) {
    return state.sectors.find((s) => s.id === id) || state.sectors[0];
  }

  function getSectorTabs(sectorId) {
    return SECTOR_TABS[sectorId] || [];
  }

  function getDemandSectorTabs(sectorId) {
    return getSectorTabs(sectorId).filter((t) => t.mode !== 'docs');
  }

  function getActiveSectorTab(sectorId = state.activeSectorId) {
    const tabs = getSectorTabs(sectorId);
    if (!tabs.length) return '';
    return tabs.some((t) => t.id === state.activeSectorTab) ? state.activeSectorTab : tabs[0].id;
  }

  function getCurrentViewScopeKey() {
    if (state.activeSectorId === 'all') return 'all';
    const tabId = getActiveSectorTab(state.activeSectorId);
    return tabId ? `${state.activeSectorId}:${tabId}` : state.activeSectorId;
  }

  function getActiveView() {
    const v = state.viewsByScope && state.viewsByScope[getCurrentViewScopeKey()];
    return ['kanban', 'list', 'calendar'].includes(v) ? v : 'kanban';
  }

  function setActiveView(view) {
    const valid = ['list', 'calendar'].includes(view) ? view : 'kanban';
    if (!state.viewsByScope || typeof state.viewsByScope !== 'object') state.viewsByScope = {};
    state.viewsByScope[getCurrentViewScopeKey()] = valid;
    state.activeView = valid;
  }

  function isDocsTabActive() {
    if (state.activeSectorId === 'all') return false;
    const activeTabId = getActiveSectorTab(state.activeSectorId);
    const tab = getSectorTabs(state.activeSectorId).find((t) => t.id === activeTabId);
    return Boolean(tab && tab.mode === 'docs');
  }

  function getDemandTabId(demand) {
    const tabs = getDemandSectorTabs(demand.sectorId);
    if (!tabs.length) return '';
    if (demand.tabId && tabs.some((t) => t.id === demand.tabId)) return demand.tabId;
    const typeLower = (demand.type || '').toLowerCase();
    if (typeLower.includes('treinamento')) return 'treinamentos';
    if (typeLower.includes('ricarte')) return 'demandasricarte';
    return tabs[0].id;
  }

  function getTabLabel(sectorId, tabId) {
    const tab = getSectorTabs(sectorId).find((t) => t.id === tabId);
    return tab ? tab.label : '';
  }

  function getAllStatuses() {
    const labels = (state && state.statusLabels) || {};
    return [...STATUS_DEFS.map((s) => (labels[s.id] ? { ...s, label: labels[s.id] } : s)), ...((state && state.customStatuses) || [])];
  }

  function isDoneStatus(id) {
    if (id === 'concluido') return true;
    const c = ((state && state.customStatuses) || []).find((s) => s.id === id);
    return !!(c && c.isDone);
  }

  function getStatusDef(id) {
    return getAllStatuses().find((s) => s.id === id) || STATUS_DEFS[0];
  }

  function getActiveStatuses() {
    const removed = state.removedStatuses || [];
    return getAllStatuses().filter((s) => !removed.includes(s.id));
  }

  function removeStatusColumn(statusId) {
    const active = getActiveStatuses();
    if (active.length <= 1) { showToast('Mantenha ao menos uma coluna.'); return; }
    const def = getStatusDef(statusId);
    const isCustom = (state.customStatuses || []).some((s) => s.id === statusId);
    const target = active.find((s) => s.id !== statusId);
    const affected = state.demands.filter((d) => d.status === statusId);
    const msg = affected.length
      ? `Remover a coluna "${def.label}"? As ${affected.length} demanda(s) dela serão movidas para "${target.label}".`
      : `Remover a coluna "${def.label}"?`;
    if (!window.confirm(msg)) return;
    affected.forEach((d) => { d.status = target.id; });
    if (isCustom) {
      state.customStatuses = state.customStatuses.filter((s) => s.id !== statusId);
      delete state.statusColors[statusId];
    } else {
      state.removedStatuses = [...(state.removedStatuses || []), statusId];
    }
    persist();
    renderAll();
    showToast(`Coluna "${def.label}" removida`);
  }

  let tempColumnColor = COLOR_PALETTE[0];

  function renderNewColumnSwatches() {
    const box = $('newColumnSwatches');
    box.innerHTML = COLOR_PALETTE.map((c) => `<button type="button" class="color-swatch${c.toUpperCase() === tempColumnColor.toUpperCase() ? ' selected' : ''}" style="background:${c}" data-new-col-color="${c}" title="${c}"></button>`).join('');
    $('newColumnColorPicker').value = tempColumnColor;
  }

  let editingColumnId = null;

  function setColumnModalMode(editing, def) {
    $('modalNewColumnTitle').textContent = editing ? 'Editar Coluna' : 'Nova Coluna';
    $('btnSaveNewColumn').textContent = editing ? 'Salvar alterações' : 'Criar coluna';
    const isCustom = !!(def && def.custom);
    $('newColumnIsDone').closest('label').style.display = (!editing || isCustom) ? 'flex' : 'none';
  }

  function openNewColumnModal() {
    editingColumnId = null;
    setColumnModalMode(false);
    $('newColumnName').value = '';
    $('newColumnIsDone').checked = false;
    tempColumnColor = COLOR_PALETTE[0];
    renderNewColumnSwatches();
    $('modalNewColumn').classList.remove('hidden');
    $('newColumnName').focus();
  }

  function openEditColumnModal(statusId) {
    const def = getStatusDef(statusId);
    editingColumnId = statusId;
    $('newColumnName').value = def.label;
    $('newColumnIsDone').checked = isDoneStatus(statusId);
    tempColumnColor = getStatusColor(statusId);
    setColumnModalMode(true, def);
    renderNewColumnSwatches();
    $('modalNewColumn').classList.remove('hidden');
    $('newColumnName').focus();
  }

  function saveNewColumn() {
    const name = $('newColumnName').value.trim();
    if (!name) { showToast('Informe o nome da coluna'); return; }
    if (editingColumnId) {
      const id = editingColumnId;
      const custom = (state.customStatuses || []).find((s) => s.id === id);
      if (custom) {
        custom.label = name;
        custom.isDone = $('newColumnIsDone').checked;
        custom.defaultColor = tempColumnColor;
      } else {
        state.statusLabels = { ...(state.statusLabels || {}), [id]: name };
      }
      state.statusColors[id] = tempColumnColor;
      editingColumnId = null;
      persist();
      closeModal('modalNewColumn');
      renderAll();
      showToast('Coluna atualizada');
      return;
    }
    saveNewColumnCreate(name);
  }

  function saveNewColumnCreate(name) {
    const id = `custom_${Date.now().toString(36)}`;
    state.customStatuses = [...(state.customStatuses || []), {
      id, label: name, defaultColor: tempColumnColor, isDone: $('newColumnIsDone').checked, custom: true
    }];
    state.statusColors[id] = tempColumnColor;
    persist();
    closeModal('modalNewColumn');
    renderAll();
    showToast(`Coluna "${name}" criada`);
  }

  document.addEventListener('click', (e) => {
    const sw = e.target.closest('[data-new-col-color]');
    if (sw) { tempColumnColor = sw.dataset.newColColor; renderNewColumnSwatches(); return; }
    if (e.target.closest('#btnOpenNewColumn')) openNewColumnModal();
    if (e.target.closest('#btnSaveNewColumn')) saveNewColumn();
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'newColumnColorPicker') { tempColumnColor = e.target.value.toUpperCase(); renderNewColumnSwatches(); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.id === 'newColumnName') { e.preventDefault(); saveNewColumn(); }
  });

  function restoreStatusColumns() {
    state.removedStatuses = [];
    persist();
    renderAll();
    showToast('Colunas restauradas');
  }

  function getStatusColor(id) {
    return state.statusColors[id] || getStatusDef(id).defaultColor;
  }

  function showToast(message, opts = {}) {
    const { actionLabel, onAction, onExpire, variant } = opts;
    const duration = opts.duration || (actionLabel ? 6000 : 2800);
    const toast = document.createElement('div');
    toast.className = `toast${variant ? ` toast-${variant}` : ''}${actionLabel ? ' toast-with-action' : ''}`;
    const text = document.createElement('span');
    text.textContent = message;
    toast.appendChild(text);

    let timer = null;
    if (actionLabel && onAction) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-action';
      btn.textContent = actionLabel;
      btn.addEventListener('click', () => {
        clearTimeout(timer);
        toast.remove();
        onAction();
      });
      toast.appendChild(btn);
    }
    els.toastContainer.appendChild(toast);
    timer = setTimeout(() => {
      toast.remove();
      if (onExpire) onExpire();
    }, duration);
  }

  // ---------------------------------------------------------
  // Etiquetas (tags) e Recorrência
  // ---------------------------------------------------------
  const RECURRENCE_LABELS = {
    daily: 'Diária',
    weekdays: 'Dias úteis',
    weekly: 'Semanal',
    biweekly: 'Quinzenal',
    monthly: 'Mensal'
  };

  function parseTags(str) {
    return Array.from(new Set(String(str || '').split(',').map((t) => t.trim()).filter(Boolean))).slice(0, 12);
  }

  function tagColor(tag) {
    let h = 0;
    for (const ch of tag.toLowerCase()) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const palette = COLOR_PALETTE.slice(1);
    return palette[h % palette.length];
  }

  function tagBadgeHTML(tag) {
    const c = tagColor(tag);
    return `<span class="badge badge-tag" style="background:${c}22;color:${c};border-color:${c}55">#${escapeHTML(tag)}</span>`;
  }

  function getAllTags() {
    const set = new Set();
    state.demands.forEach((d) => (d.tags || []).forEach((t) => set.add(t)));
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }

  function toLocalInputValue(d) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function addRecurrenceStep(date, rule) {
    const d = new Date(date.getTime());
    switch (rule) {
      case 'daily': d.setDate(d.getDate() + 1); break;
      case 'weekdays':
        do { d.setDate(d.getDate() + 1); } while (d.getDay() === 0 || d.getDay() === 6);
        break;
      case 'weekly': d.setDate(d.getDate() + 7); break;
      case 'biweekly': d.setDate(d.getDate() + 14); break;
      case 'monthly': {
        const day = d.getDate();
        d.setDate(1);
        d.setMonth(d.getMonth() + 1);
        const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
        d.setDate(Math.min(day, lastDay));
        break;
      }
      default: return null;
    }
    return d;
  }

  // Ao concluir uma demanda recorrente, cria a próxima ocorrência (uma única vez por demanda).
  function spawnNextRecurrence(demand) {
    if (!demand.recurrence || !RECURRENCE_LABELS[demand.recurrence] || demand.recurrenceSpawned) return null;

    let nextDue = '';
    if (demand.dueDate) {
      const base = new Date(demand.dueDate);
      if (!Number.isNaN(base.getTime())) {
        let next = addRecurrenceStep(base, demand.recurrence);
        let guard = 0;
        while (next && next.getTime() < Date.now() && guard++ < 500) next = addRecurrenceStep(next, demand.recurrence);
        if (next) nextDue = toLocalInputValue(next);
      }
    }

    const openStatuses = getActiveStatuses().filter((s) => !isDoneStatus(s.id));
    const startStatus = openStatuses.some((s) => s.id === 'triagem') ? 'triagem' : (openStatuses[0] ? openStatuses[0].id : 'triagem');
    const label = RECURRENCE_LABELS[demand.recurrence];
    const clone = {
      ...JSON.parse(JSON.stringify(demand)),
      id: `DEM-${state.nextSeq++}`,
      status: startStatus,
      dueDate: nextDue,
      archived: false,
      archivedAt: '',
      recurrenceSpawned: false,
      recurrenceOf: demand.recurrenceOf || demand.id,
      checklist: (demand.checklist || []).map((c) => ({ text: c.text, done: false })),
      logs: [{ time: nowISO(), text: `Gerada automaticamente pela recorrência (${label}) a partir de ${demand.id}.` }],
      createdAt: nowISO()
    };

    demand.recurrenceSpawned = true;
    demand.logs = demand.logs || [];
    demand.logs.unshift({
      time: nowISO(),
      text: `Próxima ocorrência criada: ${clone.id}${nextDue ? ` (prazo ${formatDateTimeBR(nextDue)})` : ''}.`
    });
    state.demands.unshift(clone);
    return clone;
  }

  function duplicateDemand(d) {
    const copy = JSON.parse(JSON.stringify(d));
    copy.id = `DEM-${state.nextSeq++}`;
    copy.title = `${d.title} (cópia)`;
    copy.archived = false;
    copy.archivedAt = '';
    copy.recurrenceSpawned = false;
    delete copy.recurrenceOf;
    copy.checklist = (d.checklist || []).map((c) => ({ text: c.text, done: false }));
    copy.logs = [{ time: nowISO(), text: `Demanda duplicada a partir de ${d.id}.` }];
    copy.createdAt = nowISO();
    state.demands.unshift(copy);
    persist();
    renderAll();
    openDetailModal(copy.id);
    showToast(`Cópia ${copy.id} criada`);
  }

  function getScopedDemands(includeArchived = false) {
    const base = includeArchived ? state.demands : state.demands.filter((d) => !d.archived);
    if (state.activeSectorId === 'all') return base;
    const inSector = base.filter((d) => d.sectorId === state.activeSectorId);
    const activeTab = getActiveSectorTab(state.activeSectorId);
    if (!activeTab) return inSector;
    return inSector.filter((d) => getDemandTabId(d) === activeTab);
  }

  function getArchivedCount() {
    return state.demands.filter((d) => d.archived).length;
  }

  function lastActivityTime(d) {
    const t = new Date((d.logs && d.logs[0] && d.logs[0].time) || d.createdAt).getTime();
    return Number.isNaN(t) ? 0 : t;
  }

  function archiveCompleted() {
    const input = window.prompt('Arquivar demandas concluídas sem atividade há mais de quantos dias?\n(0 = todas as concluídas)', '7');
    if (input === null) return;
    const days = Number(input.replace(',', '.'));
    if (!Number.isFinite(days) || days < 0) { showToast('Valor inválido'); return; }
    const limit = Date.now() - days * 24 * 3600 * 1000;
    const targets = getScopedDemands().filter((d) => isDoneStatus(d.status) && lastActivityTime(d) <= limit);
    if (!targets.length) { showToast('Nenhuma demanda concluída para arquivar'); return; }
    targets.forEach((d) => {
      d.archived = true;
      d.archivedAt = nowISO();
      d.logs = d.logs || [];
      d.logs.unshift({ time: nowISO(), text: 'Demanda arquivada.' });
    });
    persist();
    renderAll();
    showToast(`${targets.length} demanda(s) arquivada(s)`);
  }

  function setArchived(demand, archived) {
    demand.archived = archived;
    demand.archivedAt = archived ? nowISO() : '';
    demand.logs = demand.logs || [];
    demand.logs.unshift({ time: nowISO(), text: archived ? 'Demanda arquivada.' : 'Demanda restaurada do arquivo.' });
    persist();
    renderAll();
  }

  function getFilteredDemands() {
    const q = uiState.search.trim().toLowerCase();
    // Histórico pesquisável: buscas incluem arquivadas; o modo Arquivo mostra somente elas.
    const source = getScopedDemands(Boolean(q) || uiState.showArchived)
      .filter((d) => (uiState.showArchived ? d.archived : true));
    return source.filter((d) => {
      if (uiState.type !== 'all' && d.type !== uiState.type) return false;
      if (uiState.priority !== 'all' && d.priority !== uiState.priority) return false;
      if (uiState.assignee !== 'all' && d.assignee !== uiState.assignee) return false;
      if (uiState.tag !== 'all' && !(d.tags || []).includes(uiState.tag)) return false;

      if (uiState.kpiFilter === 'active' && isDoneStatus(d.status)) return false;
      if (uiState.kpiFilter === 'urgent' && (isDoneStatus(d.status) || !['Urgente', 'Alta'].includes(d.priority))) return false;
      if (uiState.kpiFilter === 'due') {
        const dueState = getDueState(d.dueDate, d.status);
        if (dueState !== 'overdue' && dueState !== 'soon') return false;
      }
      if (uiState.kpiFilter === 'scheduled' && d.status !== 'agendado') return false;
      if (uiState.kpiFilter === 'waiting' && !['aguardando_cliente', 'aguardando_interno'].includes(d.status)) return false;

      if (q) {
        const sector = getSector(d.sectorId);
        const haystack = [
          d.id, d.client, d.title, d.type, d.description, d.channel, d.assignee, sector ? sector.name : '', (d.tags || []).join(' ')
        ].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  // ---------------------------------------------------------
  // Renderização Geral
  // ---------------------------------------------------------
  function renderAll() {
    if (renderTimer) {
      clearTimeout(renderTimer);
      renderTimer = null;
    }
    renderSidebar();
    renderHeader();
    const docsMode = isDocsTabActive();
    els.topbarDemandControls.classList.toggle('hidden', docsMode);
    els.kpiStrip.classList.toggle('hidden', docsMode);
    els.filtersBar.classList.toggle('hidden', docsMode);

    if (docsMode) {
      els.kanbanBoard.classList.add('hidden');
      els.listView.classList.add('hidden');
      els.calendarView.classList.add('hidden');
      els.docsView.classList.remove('hidden');
      renderDocsView();
      return;
    }

    els.docsView.classList.add('hidden');
    renderKPIs();
    renderFilterOptions();
    renderViewToggle();
    const currentView = getActiveView();
    if (currentView === 'kanban') {
      renderKanban();
    } else if (currentView === 'calendar') {
      renderCalendar();
    } else {
      renderList();
    }
  }

  function renderSidebar() {
    const activeAllCount = state.demands.filter((d) => !d.archived && !isDoneStatus(d.status)).length;
    els.countAllSectors.textContent = activeAllCount;
    els.navAllSectors.classList.toggle('active', state.activeSectorId === 'all');
    els.teamCountBadge.textContent = state.team.length;

    els.sectorList.innerHTML = '';
    state.sectors.forEach((sec) => {
      const tabs = getSectorTabs(sec.id);
      const hasTabs = tabs.length > 0;
      const isExpanded = hasTabs && uiState.expandedSectors.has(sec.id);
      const isSectorActive = state.activeSectorId === sec.id;
      const count = state.demands.filter((d) => !d.archived && d.sectorId === sec.id && !isDoneStatus(d.status)).length;

      const group = document.createElement('div');
      group.className = 'sector-nav-group';

      const row = document.createElement('div');
      row.className = 'sector-nav-row';

      const btn = document.createElement('button');
      btn.type = 'button';
      const btnClasses = ['sector-nav-item'];
      if (!hasTabs && isSectorActive) btnClasses.push('active');
      if (hasTabs && isSectorActive) btnClasses.push('has-active-child');
      if (isExpanded) btnClasses.push('expanded');
      btn.className = btnClasses.join(' ');
      if (hasTabs) btn.setAttribute('aria-expanded', String(isExpanded));

      btn.innerHTML = `
        <span class="sector-nav-left">
          <span class="sector-icon-wrap" style="background:${sec.color}22;color:${sec.color}">
            ${SECTOR_ICONS[sec.icon] || SECTOR_ICONS.layers}
          </span>
          <span class="sector-nav-name">${escapeHTML(sec.name)}</span>
        </span>
        <span class="sector-nav-right">
          <span class="sector-count">${count}</span>
          ${hasTabs ? '<span class="sector-chevron" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg></span>' : ''}
        </span>
      `;
      btn.addEventListener('click', () => {
        if (hasTabs) {
          if (els.appShell.classList.contains('sidebar-collapsed')) {
            els.appShell.classList.remove('sidebar-collapsed');
            uiState.expandedSectors.add(sec.id);
          } else if (uiState.expandedSectors.has(sec.id)) {
            uiState.expandedSectors.delete(sec.id);
          } else {
            uiState.expandedSectors.add(sec.id);
          }
          renderSidebar();
          return;
        }
        state.activeSectorId = sec.id;
        uiState.type = 'all';
        persist();
        closeMobileSidebar();
        renderAll();
      });

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'sector-edit-btn';
      editBtn.title = `Editar setor ${sec.name}`;
      editBtn.setAttribute('aria-label', `Editar setor ${sec.name}`);
      editBtn.innerHTML = `
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      `;
      editBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openSectorModal(sec.id);
      });

      row.appendChild(btn);
      row.appendChild(editBtn);
      group.appendChild(row);

      if (hasTabs && isExpanded) {
        const subWrap = document.createElement('div');
        subWrap.className = 'sector-subtabs';
        const activeTab = getActiveSectorTab(sec.id);

        const tabCounts = {};
        tabs.forEach((t) => { tabCounts[t.id] = t.mode === 'docs' ? (state.docItems || []).length : 0; });
        state.demands.forEach((d) => {
          if (!d.archived && d.sectorId === sec.id && !isDoneStatus(d.status)) {
            const tid = getDemandTabId(d);
            if (tabCounts[tid] !== undefined) tabCounts[tid]++;
          }
        });

        tabs.forEach((t) => {
          const isTabActive = isSectorActive && activeTab === t.id;
          const subBtn = document.createElement('button');
          subBtn.type = 'button';
          subBtn.className = `sector-subtab-item${isTabActive ? ' active' : ''}`;
          subBtn.innerHTML = `
            <span>${escapeHTML(t.label)}</span>
            <span class="sector-subtab-count">${tabCounts[t.id]}</span>
          `;
          subBtn.addEventListener('click', () => {
            state.activeSectorId = sec.id;
            state.activeSectorTab = t.id;
            uiState.type = 'all';
            uiState.expandedSectors.add(sec.id);
            persist();
            closeMobileSidebar();
            renderAll();
          });
          subWrap.appendChild(subBtn);
        });

        group.appendChild(subWrap);
      }

      els.sectorList.appendChild(group);
    });
  }

  function renderHeader() {
    if (state.activeSectorId === 'all') {
      els.headerSectorDot.style.background = '#A1A1AA';
      els.headerSectorTitle.textContent = 'Visão Geral (Todos os Setores)';
      els.headerSectorDesc.textContent = 'Acompanhamento consolidado de todas as demandas ativas da operação.';
      els.btnEditCurrentSector.classList.add('hidden');
    } else {
      const sec = getSector(state.activeSectorId);
      const activeTab = getActiveSectorTab(sec.id);
      const tabLabel = activeTab ? getTabLabel(sec.id, activeTab) : '';
      els.headerSectorDot.style.background = sec.color;
      els.headerSectorTitle.textContent = tabLabel ? `${sec.name} · ${tabLabel}` : sec.name;
      els.headerSectorDesc.textContent = isDocsTabActive()
        ? 'Anexos de documentos (PDFs, planilhas, imagens, DOCX e links) organizados por grupos.'
        : (sec.description || 'Espaço dedicado às demandas deste setor.');
      els.btnEditCurrentSector.classList.remove('hidden');
    }
  }

  function renderKPIs() {
    const scoped = getScopedDemands();
    const active = scoped.filter((d) => !isDoneStatus(d.status)).length;
    const urgent = scoped.filter((d) => !isDoneStatus(d.status) && ['Urgente', 'Alta'].includes(d.priority)).length;
    const due = scoped.filter((d) => {
      const ds = getDueState(d.dueDate, d.status);
      return ds === 'overdue' || ds === 'soon';
    }).length;
    const scheduled = scoped.filter((d) => d.status === 'agendado').length;
    const waiting = scoped.filter((d) => ['aguardando_cliente', 'aguardando_interno'].includes(d.status)).length;

    els.kpiActive.textContent = active;
    els.kpiUrgent.textContent = urgent;
    els.kpiDue.textContent = due;
    els.kpiScheduled.textContent = scheduled;
    els.kpiWaiting.textContent = waiting;

    document.querySelectorAll('.kpi-card').forEach((card) => {
      card.classList.toggle('active', uiState.kpiFilter === card.dataset.kpi);
    });
  }

  function renderFilterOptions() {
    const scoped = getScopedDemands();
    const typeSet = new Set();
    if (state.activeSectorId !== 'all') {
      const sec = getSector(state.activeSectorId);
      (sec.types || []).forEach((t) => typeSet.add(t));
    } else {
      state.sectors.forEach((sec) => (sec.types || []).forEach((t) => typeSet.add(t)));
    }
    scoped.forEach((d) => { if (d.type) typeSet.add(d.type); });

    const prevType = uiState.type;
    els.filterType.innerHTML = '<option value="all">Todos os tipos</option>';
    Array.from(typeSet).sort().forEach((t) => {
      const opt = document.createElement('option');
      opt.value = t;
      opt.textContent = t;
      els.filterType.appendChild(opt);
    });
    els.filterType.value = typeSet.has(prevType) ? prevType : 'all';
    uiState.type = els.filterType.value;

    const prevAssignee = uiState.assignee;
    els.filterAssignee.innerHTML = '<option value="all">Todos responsáveis</option>';
    state.team.forEach((member) => {
      const opt = document.createElement('option');
      opt.value = member;
      opt.textContent = member;
      els.filterAssignee.appendChild(opt);
    });
    els.filterAssignee.value = state.team.includes(prevAssignee) ? prevAssignee : 'all';
    uiState.assignee = els.filterAssignee.value;

    const tagSet = new Set();
    scoped.forEach((d) => (d.tags || []).forEach((t) => tagSet.add(t)));
    const prevTag = uiState.tag;
    els.filterTag.innerHTML = '<option value="all">Todas etiquetas</option>' + Array.from(tagSet)
      .sort((a, b) => a.localeCompare(b, 'pt-BR'))
      .map((t) => `<option value="${escapeHTML(t)}">#${escapeHTML(t)}</option>`)
      .join('');
    els.filterTag.value = tagSet.has(prevTag) ? prevTag : 'all';
    uiState.tag = els.filterTag.value;
    els.filterTag.classList.toggle('hidden', tagSet.size === 0);
    els.tagSuggestions.innerHTML = getAllTags().map((t) => `<option value="${escapeHTML(t)}"></option>`).join('');

    const hasFilters = Boolean(
      uiState.search.trim() ||
      uiState.type !== 'all' ||
      uiState.priority !== 'all' ||
      uiState.assignee !== 'all' ||
      uiState.tag !== 'all' ||
      uiState.kpiFilter
    );
    els.btnClearFilters.classList.toggle('hidden', !hasFilters);
    els.btnToggleArchive.classList.toggle('active', uiState.showArchived);
    els.btnToggleArchive.textContent = `${uiState.showArchived ? 'Voltar ao quadro' : 'Arquivo'} (${getArchivedCount()})`;
  }

  function renderViewToggle() {
    const v = getActiveView();
    [['kanban', els.btnViewKanban, els.kanbanBoard],
     ['list', els.btnViewList, els.listView],
     ['calendar', els.btnViewCalendar, els.calendarView]].forEach(([key, btn, panel]) => {
      btn.classList.toggle('active', v === key);
      btn.setAttribute('aria-selected', String(v === key));
      panel.classList.toggle('hidden', v !== key);
    });
  }

  // ---------------------------------------------------------
  // Renderização do Calendário (Semana / Mês)
  // ---------------------------------------------------------
  function dayKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  function startOfWeek(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    d.setDate(d.getDate() - d.getDay()); // domingo
    return d;
  }

  function renderCalendar() {
    const filtered = getFilteredDemands();
    const byDay = {};
    const undated = [];
    filtered.forEach((d) => {
      const t = d.dueDate ? new Date(d.dueDate) : null;
      if (!t || Number.isNaN(t.getTime())) { undated.push(d); return; }
      (byDay[dayKey(t)] = byDay[dayKey(t)] || []).push(d);
    });
    Object.values(byDay).forEach((arr) => arr.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)));

    const isWeek = uiState.calMode === 'week';
    els.btnCalWeek.classList.toggle('active', isWeek);
    els.btnCalMonth.classList.toggle('active', !isWeek);

    const anchor = uiState.calAnchor;
    let start;
    let days;
    if (isWeek) {
      start = startOfWeek(anchor);
      days = 7;
      const end = new Date(start); end.setDate(end.getDate() + 6);
      const f = (x) => x.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
      els.calTitle.textContent = `${f(start)} – ${f(end)} de ${end.getFullYear()}`;
    } else {
      const first = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
      start = startOfWeek(first);
      const last = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0);
      days = Math.ceil((last.getDate() + first.getDay()) / 7) * 7;
      const title = first.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
      els.calTitle.textContent = title.charAt(0).toUpperCase() + title.slice(1);
    }

    const todayKey = dayKey(new Date());
    const weekdays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    els.calGrid.className = `cal-grid ${isWeek ? 'cal-week' : 'cal-month'}`;
    els.calGrid.innerHTML = weekdays.map((w) => `<div class="cal-weekday">${w}</div>`).join('');

    for (let i = 0; i < days; i++) {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      const key = dayKey(day);
      const items = byDay[key] || [];
      const outside = !isWeek && day.getMonth() !== anchor.getMonth();
      const cell = document.createElement('div');
      cell.className = `cal-day${key === todayKey ? ' cal-today' : ''}${outside ? ' cal-outside' : ''}`;

      const maxItems = isWeek ? items.length : 3;
      const eventsHTML = items.slice(0, maxItems).map((d) => {
        const color = getStatusColor(d.status);
        const time = new Date(d.dueDate).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        const st = getDueState(d.dueDate, d.status);
        const cls = st === 'overdue' ? ' cal-event-overdue' : st === 'done' ? ' cal-event-done' : '';
        return `<button type="button" class="cal-event${cls}" style="border-left-color:${color}" data-open-detail="${d.id}" title="${escapeHTML(d.client)} · ${escapeHTML(d.type)}">
          <span class="cal-event-time">${time}</span>
          <span class="cal-event-title">${escapeHTML(d.title)}</span>
          <span class="cal-event-meta">${escapeHTML(d.client)} · ${escapeHTML(d.type)}</span>
        </button>`;
      }).join('');
      const more = items.length > maxItems
        ? `<button type="button" class="cal-more" data-cal-day="${key}">+${items.length - maxItems} mais</button>` : '';

      cell.innerHTML = `<div class="cal-day-head"><span class="cal-day-num">${day.getDate()}</span></div>${eventsHTML}${more}`;
      els.calGrid.appendChild(cell);
    }

    els.calGrid.querySelectorAll('[data-open-detail]').forEach((btn) => {
      btn.addEventListener('click', () => openDetailModal(btn.dataset.openDetail));
    });
    els.calGrid.querySelectorAll('[data-cal-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [y, m, d] = btn.dataset.calDay.split('-').map(Number);
        uiState.calAnchor = new Date(y, m - 1, d);
        uiState.calMode = 'week';
        renderCalendar();
      });
    });

    if (undated.length) {
      els.calUndated.classList.remove('hidden');
      els.calUndated.innerHTML = `<strong>Sem prazo (${undated.length}):</strong> ` + undated.map((d) =>
        `<button type="button" class="cal-undated-chip" data-open-detail="${d.id}">${escapeHTML(d.title)}</button>`).join('');
      els.calUndated.querySelectorAll('[data-open-detail]').forEach((btn) => {
        btn.addEventListener('click', () => openDetailModal(btn.dataset.openDetail));
      });
    } else {
      els.calUndated.classList.add('hidden');
    }
  }

  function shiftCalendar(dir) {
    const a = new Date(uiState.calAnchor);
    if (uiState.calMode === 'week') a.setDate(a.getDate() + 7 * dir);
    else { a.setDate(1); a.setMonth(a.getMonth() + dir); }
    uiState.calAnchor = a;
    renderCalendar();
  }

  // ---------------------------------------------------------
  // Renderização do Quadro Kanban (com Drag-and-Drop)
  // ---------------------------------------------------------
  function sortDemands(list, mode) {
    if (!mode) return list;
    const prio = { Urgente: 0, Alta: 1, Normal: 2, Baixa: 3 };
    const dueTs = (d) => {
      const t = d.dueDate ? new Date(d.dueDate).getTime() : NaN;
      return Number.isNaN(t) ? Infinity : t;
    };
    const byDue = (a, b) => {
      const x = dueTs(a), y = dueTs(b);
      return x === y ? 0 : x < y ? -1 : 1;
    };
    const byPrio = (a, b) => (prio[a.priority] ?? 2) - (prio[b.priority] ?? 2);
    return [...list].sort(mode === 'due' ? (a, b) => byDue(a, b) || byPrio(a, b) : (a, b) => byPrio(a, b) || byDue(a, b));
  }

  function applyKanbanLayout() {
    const widths = { narrow: '240px', normal: '292px', wide: '360px' };
    let w = 'normal', dens = 'comfortable';
    try { w = localStorage.getItem('kanbanColWidth') || w; dens = localStorage.getItem('kanbanDensity') || dens; } catch (_e) {}
    if (!widths[w]) w = 'normal';
    els.kanbanBoard.style.setProperty('--col-width', widths[w]);
    els.kanbanBoard.dataset.colWidth = w;
    els.kanbanBoard.dataset.density = dens;
    document.querySelectorAll('[data-col-width]').forEach((b) => b.classList.toggle('active', b.dataset.colWidth === w));
    document.querySelectorAll('[data-card-density]').forEach((b) => b.classList.toggle('active', b.dataset.cardDensity === dens));
  }

  document.addEventListener('click', (e) => {
    const wb = e.target.closest('[data-col-width]');
    const db = e.target.closest('[data-card-density]');
    if (!wb && !db) return;
    try {
      if (wb) localStorage.setItem('kanbanColWidth', wb.dataset.colWidth);
      if (db) localStorage.setItem('kanbanDensity', db.dataset.cardDensity);
    } catch (_e) {}
    applyKanbanLayout();
  });

  function renderKanban() {
    const filtered = getFilteredDemands();
    els.kanbanBoard.innerHTML = '';
    applyKanbanLayout();

    getActiveStatuses().forEach((statusDef) => {
      const color = getStatusColor(statusDef.id);
      const colDemands = sortDemands(filtered.filter((d) => d.status === statusDef.id), uiState.columnSort[statusDef.id]);
      const sortMode = uiState.columnSort[statusDef.id] || '';
      const sortLabel = sortMode === 'due' ? 'Prazo' : sortMode === 'priority' ? 'Prioridade' : '';

      const col = document.createElement('div');
      col.className = 'kanban-col';
      col.dataset.status = statusDef.id;
      col.style.setProperty('--col-color', color);

      col.innerHTML = `
        <div class="kanban-col-header">
          <div class="kanban-col-title-wrap">
            <button type="button" class="col-color-trigger" data-status-color="${statusDef.id}" title="Alterar cor de ${escapeHTML(statusDef.label)}" aria-label="Alterar cor de ${escapeHTML(statusDef.label)}"></button>
            <span class="kanban-col-title">${escapeHTML(statusDef.label)}</span>
            <span class="kanban-col-count">${colDemands.length}</span>
          </div>
          <div class="kanban-col-actions">
            ${isDoneStatus(statusDef.id) && !uiState.showArchived ? '<button type="button" class="col-sort-btn col-act" data-archive-completed title="Arquivar concluídas antigas (sem apagar)">🗄 Arquivar</button>' : ''}
            <button type="button" class="col-sort-btn col-act${sortMode ? ' active' : ''}" data-sort-col="${statusDef.id}" title="Ordenar: ${sortLabel ? 'por ' + sortLabel.toLowerCase() + ' (clique para alternar)' : 'manual (clique para ordenar por prazo)'}">⇅ ${sortLabel ? sortLabel : 'Ordenar'}</button>
            <span class="col-spacer"></span>
            <button type="button" class="col-act" data-edit-col="${statusDef.id}" title="Editar coluna ${escapeHTML(statusDef.label)}">✎ Editar</button>
            <button type="button" class="col-act col-act-danger" data-remove-col="${statusDef.id}" title="Remover coluna ${escapeHTML(statusDef.label)}" aria-label="Remover coluna ${escapeHTML(statusDef.label)}">&times; Remover</button>
            <button type="button" class="col-act col-act-primary" data-quick-add="${statusDef.id}" title="Nova demanda em ${escapeHTML(statusDef.label)}">+ Nova</button>
          </div>
        </div>
        <div class="kanban-col-body"></div>
      `;

      // Popover de cor na coluna
      col.querySelector('.col-color-trigger').addEventListener('click', (e) => {
        e.stopPropagation();
        openColumnColorPopover(statusDef.id, e.currentTarget);
      });

      const archiveBtn = col.querySelector('[data-archive-completed]');
      if (archiveBtn) archiveBtn.addEventListener('click', archiveCompleted);

      // Ordenação automática: manual → prazo → prioridade → manual
      col.querySelector('[data-sort-col]').addEventListener('click', () => {
        const next = { '': 'due', due: 'priority', priority: '' }[uiState.columnSort[statusDef.id] || ''];
        if (next) uiState.columnSort[statusDef.id] = next; else delete uiState.columnSort[statusDef.id];
        localStorage.setItem('kanbanColumnSort', JSON.stringify(uiState.columnSort));
        renderKanban();
      });

      col.querySelector('[data-edit-col]').addEventListener('click', () => openEditColumnModal(statusDef.id));
      col.querySelector('[data-remove-col]').addEventListener('click', () => removeStatusColumn(statusDef.id));

      // Botão + rápido na coluna
      col.querySelector('[data-quick-add]').addEventListener('click', () => {
        openNewDemandModal(statusDef.id);
      });

      // Drag-and-Drop na coluna
      col.addEventListener('dragover', (e) => {
        e.preventDefault();
        col.classList.add('drag-over');
      });
      col.addEventListener('dragleave', (e) => {
        if (!col.contains(e.relatedTarget)) {
          col.classList.remove('drag-over');
        }
      });
      col.addEventListener('drop', (e) => {
        e.preventDefault();
        col.classList.remove('drag-over');
        const demandId = e.dataTransfer.getData('text/plain') || uiState.draggedDemandId;
        if (demandId) {
          updateDemandStatus(demandId, statusDef.id);
        }
      });

      const body = col.querySelector('.kanban-col-body');
      if (colDemands.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'kanban-empty';
        empty.textContent = 'Arraste ou crie uma demanda aqui';
        body.appendChild(empty);
      } else {
        colDemands.forEach((d) => {
          body.appendChild(createDemandCard(d, color));
        });
      }

      els.kanbanBoard.appendChild(col);
    });

    if ((state.removedStatuses || []).length) {
      const restore = document.createElement('button');
      restore.type = 'button';
      restore.className = 'btn-ghost-xs';
      restore.style.cssText = 'align-self:flex-start;flex:0 0 auto;margin:8px;white-space:nowrap';
      restore.textContent = `Restaurar colunas removidas (${state.removedStatuses.length})`;
      restore.addEventListener('click', restoreStatusColumns);
      els.kanbanBoard.appendChild(restore);
    }
  }

  function createDemandCard(d, statusColor) {
    const sector = getSector(d.sectorId);
    const card = document.createElement('article');
    card.className = 'demand-card';
    card.draggable = true;
    card.dataset.id = d.id;
    card.style.setProperty('--card-status-color', statusColor);

    const dueState = getDueState(d.dueDate, d.status);
    const dueClass = dueState === 'overdue' ? 'due-overdue' : dueState === 'soon' ? 'due-soon' : dueState === 'done' ? 'due-done' : 'due-ok';

    const totalChecks = (d.checklist || []).length;
    const doneChecks = (d.checklist || []).filter((c) => c.done).length;

    const showSectorBadge = state.activeSectorId === 'all';
    const tagsHTML = (d.tags || []).map(tagBadgeHTML).join('');
    const recurLabel = d.recurrence && RECURRENCE_LABELS[d.recurrence];
    const recurHTML = recurLabel ? `<span class="badge badge-recur" title="Recorrência: ${recurLabel}">↻ ${recurLabel}</span>` : '';
    const idleDays = (!isDoneStatus(d.status) && !d.archived) ? Math.floor((Date.now() - lastActivityTime(d)) / 86400000) : 0;
    const idleHTML = idleDays >= 3 ? `<span class="idle-tag" title="Sem atualização há ${idleDays} dias">⏸ ${idleDays}d</span>` : '';

    card.innerHTML = `
      <div class="card-badges">
        ${showSectorBadge ? `<span class="badge badge-sector"><span class="badge-sector-dot" style="background:${sector.color}"></span>${escapeHTML(sector.name)}</span>` : ''}
        <span class="badge badge-type">${escapeHTML(d.type)}</span>
        <span class="badge badge-prio-${escapeHTML(d.priority)}">${escapeHTML(d.priority)}</span>
        ${recurHTML}
        ${tagsHTML}
      </div>
      <div class="card-client">${escapeHTML(d.client)}</div>
      <div class="card-title">${escapeHTML(d.title)}</div>
      <div class="card-meta">
        <div class="card-meta-left">
          ${d.archived ? '<span class="badge badge-type">Arquivada</span>' : ''}
      ${d.dueDate ? `<span class="due-tag ${dueClass}">${formatDateTimeBR(d.dueDate)}</span>` : ''}
          ${totalChecks > 0 ? `<span title="Checklist">☑ ${doneChecks}/${totalChecks}</span>` : ''}
          ${idleHTML}
        </div>
        <span class="avatar-pill" title="Responsável: ${escapeHTML(d.assignee)}">${escapeHTML(getInitials(d.assignee))}</span>
      </div>
    `;

    card.addEventListener('click', () => openDetailModal(d.id));
    card.addEventListener('dragstart', (e) => {
      uiState.draggedDemandId = d.id;
      card.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', d.id);
    });
    card.addEventListener('dragend', () => {
      uiState.draggedDemandId = null;
      card.classList.remove('dragging');
      document.querySelectorAll('.kanban-col.drag-over').forEach((c) => c.classList.remove('drag-over'));
    });

    return card;
  }

  // ---------------------------------------------------------
  // Renderização da Visualização em Lista (Edição Inline)
  // ---------------------------------------------------------
  function renderList() {
    const filtered = getFilteredDemands();
    els.listTableBody.innerHTML = '';

    if (filtered.length === 0) {
      els.listEmptyState.classList.remove('hidden');
      return;
    }
    els.listEmptyState.classList.add('hidden');

    filtered.forEach((d) => {
      const sector = getSector(d.sectorId);
      const statusColor = getStatusColor(d.status);
      const dueState = getDueState(d.dueDate, d.status);
      const dueClass = dueState === 'overdue' ? 'due-overdue' : dueState === 'soon' ? 'due-soon' : dueState === 'done' ? 'due-done' : 'due-ok';

      const tr = document.createElement('tr');

      const sectorOptions = state.sectors
        .map((s) => `<option value="${s.id}" ${s.id === d.sectorId ? 'selected' : ''}>${escapeHTML(s.name)}</option>`)
        .join('');

      const statusOptions = getAllStatuses().filter((st) => st.id === d.status || getActiveStatuses().some((a) => a.id === st.id))
        .map((st) => `<option value="${st.id}" ${st.id === d.status ? 'selected' : ''}>${escapeHTML(st.label)}</option>`)
        .join('');

      tr.innerHTML = `
        <td>
          <div class="inline-sector-wrap">
            <span class="field-dot" style="background:${sector.color}"></span>
            <select data-inline-sector="${d.id}" aria-label="Alterar setor">${sectorOptions}</select>
          </div>
        </td>
        <td>
          <div class="table-client">${escapeHTML(d.client)} · ${escapeHTML(d.channel)}</div>
          <button type="button" class="table-title-btn" data-open-detail="${d.id}">${escapeHTML(d.title)}</button>
        </td>
        <td><span class="badge badge-type">${escapeHTML(d.type)}</span></td>
        <td><span class="badge badge-prio-${escapeHTML(d.priority)}">${escapeHTML(d.priority)}</span></td>
        <td>
          <div class="inline-status-wrap" style="border-color:${statusColor}66">
            <span class="field-dot" style="background:${statusColor}"></span>
            <select data-inline-status="${d.id}" aria-label="Alterar status">${statusOptions}</select>
          </div>
        </td>
        <td>${d.dueDate ? `<span class="due-tag ${dueClass}">${formatDateTimeBR(d.dueDate)}</span>` : '<span class="muted-xs">Sem prazo</span>'}</td>
        <td><span class="avatar-pill" title="${escapeHTML(d.assignee)}">${escapeHTML(getInitials(d.assignee))}</span></td>
        <td class="td-actions">
          <button type="button" class="btn-ghost-xs" data-open-detail="${d.id}">Abrir</button>
        </td>
      `;

      tr.querySelector(`[data-inline-sector="${d.id}"]`).addEventListener('change', (e) => {
        updateDemandSector(d.id, e.target.value);
      });

      tr.querySelector(`[data-inline-status="${d.id}"]`).addEventListener('change', (e) => {
        updateDemandStatus(d.id, e.target.value);
      });

      tr.querySelectorAll(`[data-open-detail="${d.id}"]`).forEach((btn) => {
        btn.addEventListener('click', () => openDetailModal(d.id));
      });

      els.listTableBody.appendChild(tr);
    });
  }

  // ---------------------------------------------------------
  // Ações de Negócio (Status, Setor e Cores Sincronizadas)
  // ---------------------------------------------------------
  function updateDemandStatus(demandId, newStatus) {
    const demand = state.demands.find((d) => d.id === demandId);
    if (!demand || demand.status === newStatus) return;
    const oldLabel = getStatusDef(demand.status).label;
    const newLabel = getStatusDef(newStatus).label;
    const wasDone = isDoneStatus(demand.status);
    demand.status = newStatus;
    demand.logs = demand.logs || [];
    demand.logs.unshift({
      time: nowISO(),
      text: `Status alterado de "${oldLabel}" para "${newLabel}".`
    });
    const next = (!wasDone && isDoneStatus(newStatus)) ? spawnNextRecurrence(demand) : null;
    persist();
    renderAll();
    showToast(next ? `Movido para ${newLabel} · próxima ocorrência ${next.id} criada` : `Movido para ${newLabel}`);
  }

  function updateDemandSector(demandId, newSectorId) {
    const demand = state.demands.find((d) => d.id === demandId);
    if (!demand || demand.sectorId === newSectorId) return;
    const oldSector = getSector(demand.sectorId);
    const newSector = getSector(newSectorId);
    demand.sectorId = newSectorId;
    if (getSectorTabs(newSectorId).length) {
      demand.tabId = getDemandTabId(demand);
    } else {
      delete demand.tabId;
    }
    demand.logs = demand.logs || [];
    demand.logs.unshift({
      time: nowISO(),
      text: `Demanda transferida do setor "${oldSector.name}" para "${newSector.name}".`
    });
    persist();
    renderAll();
    showToast(`Transferido para ${newSector.name}`);
  }

  function setStatusColor(statusId, hexColor) {
    const clean = normalizeHex(hexColor) || getStatusDef(statusId).defaultColor;
    if (state.statusColors[statusId] === clean) return;
    state.statusColors[statusId] = clean;
    persist();
    // O color picker dispara 'input' dezenas de vezes por segundo: atualiza o widget já e o quadro de forma agrupada.
    syncAllStatusColorWidgets();
    scheduleRenderAll(80);
  }

  function resetStatusColor(statusId) {
    setStatusColor(statusId, getStatusDef(statusId).defaultColor);
    showToast('Cor padrão restaurada');
  }

  function normalizeHex(val) {
    if (!val) return null;
    const v = val.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(v)) return v.toUpperCase();
    return null;
  }

  // ---------------------------------------------------------
  // Sincronização dos Seletores de Cor do Status
  // ---------------------------------------------------------
  function renderStatusColorWidget(config) {
    const { statusId, dotEl, previewEl, swatchesEl, pickerEl, hexEl } = config;
    const def = getStatusDef(statusId);
    const color = getStatusColor(statusId);

    if (dotEl) dotEl.style.background = color;
    if (previewEl) {
      previewEl.style.borderColor = `${color}80`;
      previewEl.style.background = `${color}1A`;
      previewEl.querySelector('.pill-dot').style.background = color;
      previewEl.querySelector('.pill-text').textContent = def.label;
    }
    if (pickerEl) pickerEl.value = color.toLowerCase();
    if (hexEl) hexEl.textContent = color.toUpperCase();

    if (swatchesEl) {
      // Cria os swatches uma única vez; depois só alterna a classe 'selected'.
      swatchesEl.dataset.statusId = statusId;
      if (!swatchesEl.dataset.built) {
        swatchesEl.innerHTML = COLOR_PALETTE
          .map((c) => `<button type="button" class="color-swatch" style="background:${c}" title="${c}" data-color="${c}"></button>`)
          .join('');
        swatchesEl.addEventListener('click', (e) => {
          const btn = e.target.closest('.color-swatch');
          if (btn) setStatusColor(swatchesEl.dataset.statusId, btn.dataset.color);
        });
        swatchesEl.dataset.built = '1';
      }
      const upper = color.toUpperCase();
      swatchesEl.querySelectorAll('.color-swatch').forEach((btn) => {
        btn.classList.toggle('selected', btn.dataset.color.toUpperCase() === upper);
      });
    }
  }

  function syncAllStatusColorWidgets() {
    if (!els.modalNewDemand.classList.contains('hidden')) {
      renderStatusColorWidget({
        statusId: els.newStatus.value,
        dotEl: els.newStatusDot,
        previewEl: els.newStatusPreview,
        swatchesEl: els.newStatusSwatches,
        pickerEl: els.newStatusColorPicker,
        hexEl: els.newStatusHex
      });
    }
    if (!els.modalDetailDemand.classList.contains('hidden')) {
      renderStatusColorWidget({
        statusId: els.editStatus.value,
        dotEl: els.editStatusDot,
        previewEl: els.editStatusPreview,
        swatchesEl: els.editStatusSwatches,
        pickerEl: els.editStatusColorPicker,
        hexEl: els.editStatusHex
      });
    }
    if (!els.columnColorPopover.classList.contains('hidden') && uiState.popoverStatusId) {
      renderPopoverColors(uiState.popoverStatusId);
    }
  }

  // Popover de Cor na Coluna Kanban
  function openColumnColorPopover(statusId, anchorEl) {
    uiState.popoverStatusId = statusId;
    renderPopoverColors(statusId);
    els.columnColorPopover.classList.remove('hidden');

    const rect = anchorEl.getBoundingClientRect();
    const popW = 264;
    let left = rect.left;
    if (left + popW > window.innerWidth - 12) {
      left = window.innerWidth - popW - 12;
    }
    let top = rect.bottom + 8;
    if (top + 150 > window.innerHeight - 12) {
      top = rect.top - 150;
    }
    els.columnColorPopover.style.left = `${Math.max(12, left)}px`;
    els.columnColorPopover.style.top = `${Math.max(12, top)}px`;
  }

  function renderPopoverColors(statusId) {
    const def = getStatusDef(statusId);
    const color = getStatusColor(statusId);
    els.popoverStatusName.textContent = def.label;
    els.popoverColorPicker.value = color.toLowerCase();
    els.popoverHexCode.textContent = color.toUpperCase();
    els.popoverSwatches.innerHTML = '';
    COLOR_PALETTE.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `color-swatch${c.toUpperCase() === color.toUpperCase() ? ' selected' : ''}`;
      b.style.background = c;
      b.addEventListener('click', () => setStatusColor(statusId, c));
      els.popoverSwatches.appendChild(b);
    });
  }

  function closeColumnColorPopover() {
    uiState.popoverStatusId = null;
    els.columnColorPopover.classList.add('hidden');
  }

  // ---------------------------------------------------------
  // Helpers de Selectores nos Modais
  // ---------------------------------------------------------
  // Só recria as <option> quando a lista realmente mudou.
  function setSelectOptions(selectEl, options) {
    const key = options.map((o) => `${o.value}\u0002${o.label}`).join('\u0001');
    if (selectEl.dataset.optKey === key) return;
    selectEl.innerHTML = options
      .map((o) => `<option value="${escapeHTML(o.value)}">${escapeHTML(o.label)}</option>`)
      .join('');
    selectEl.dataset.optKey = key;
  }

  function populateSectorSelect(selectEl, dotEl, selectedId) {
    setSelectOptions(selectEl, state.sectors.map((s) => ({ value: s.id, label: s.name })));
    const chosen = state.sectors.some((s) => s.id === selectedId) ? selectedId : state.sectors[0].id;
    selectEl.value = chosen;
    if (dotEl) dotEl.style.background = getSector(chosen).color;
  }

  function populateStatusSelect(selectEl, selectedStatus) {
    setSelectOptions(selectEl, getActiveStatuses().map((st) => ({ value: st.id, label: st.label })));
    selectEl.value = selectedStatus || getActiveStatuses()[0].id;
  }

  function populateAssigneeSelect(selectEl, selectedMember) {
    setSelectOptions(selectEl, state.team.map((m) => ({ value: m, label: m })));
    selectEl.value = state.team.includes(selectedMember) ? selectedMember : state.team[0];
  }

  function populateTabSelect(groupEl, selectEl, sectorId, selectedTabId) {
    const tabs = getDemandSectorTabs(sectorId);
    if (!tabs.length) {
      groupEl.classList.add('hidden');
      return;
    }
    setSelectOptions(selectEl, tabs.map((t) => ({ value: t.id, label: t.label })));
    selectEl.value = tabs.some((t) => t.id === selectedTabId) ? selectedTabId : tabs[0].id;
    groupEl.classList.remove('hidden');
  }

  // Recria os chips apenas quando o setor/tipos mudam; ao digitar, só alterna a classe 'active'.
  function renderTypeChips(containerEl, inputEl, sectorId) {
    const sector = getSector(sectorId);
    const types = sector.types || [];
    const key = `${sector.id}|${types.join('\u0001')}`;
    if (containerEl.dataset.key !== key) {
      containerEl.innerHTML = types
        .map((t) => `<button type="button" class="chip-btn" data-type="${escapeHTML(t)}">${escapeHTML(t)}</button>`)
        .join('');
      containerEl.dataset.key = key;
      if (!containerEl.dataset.bound) {
        containerEl.addEventListener('click', (e) => {
          const chip = e.target.closest('.chip-btn');
          if (!chip) return;
          inputEl.value = chip.dataset.type;
          syncTypeChipsActive(containerEl, inputEl);
        });
        containerEl.dataset.bound = '1';
      }
    }
    syncTypeChipsActive(containerEl, inputEl);
  }

  function syncTypeChipsActive(containerEl, inputEl) {
    const current = inputEl.value.trim().toLowerCase();
    containerEl.querySelectorAll('.chip-btn').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.type.toLowerCase() === current);
    });
  }

  function renderNewModalTemplates(sectorId) {
    const sector = getSector(sectorId);
    els.newTemplatesLabel.textContent = `MODELOS RÁPIDOS · ${sector.name.toUpperCase()}`;
    els.newTemplatesGrid.innerHTML = '';

    const templates = (sector.templates && sector.templates.length)
      ? sector.templates
      : (sector.types || ['Atendimento']).slice(0, 3).map((t) => ({
          label: t,
          type: t,
          status: 'triagem',
          description: `Setor: ${sector.name}\nContato:\nDetalhes da solicitação:`,
          checklist: ['Analisar solicitação', 'Executar atendimento', 'Validar conclusão']
        }));

    templates.forEach((tpl) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'template-btn';
      btn.textContent = tpl.label;
      btn.addEventListener('click', () => {
        els.newTemplatesGrid.querySelectorAll('.template-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        els.newType.value = tpl.type;
        if (tpl.tabId && getSectorTabs(els.newSector.value).some((t) => t.id === tpl.tabId)) {
          els.newTab.value = tpl.tabId;
        }
        els.newStatus.value = tpl.status || 'triagem';
        els.newDescription.value = tpl.description || '';
        uiState.pendingChecklist = (tpl.checklist || []).map((text) => ({ text, done: false }));
        renderTypeChips(els.newTypeChips, els.newType, els.newSector.value);
        syncAllStatusColorWidgets();
      });
      els.newTemplatesGrid.appendChild(btn);
    });
  }

  // ---------------------------------------------------------
  // Modal
  // ---------------------------------------------------------
  function openNewDemandModal(initialStatus = 'triagem') {
    closeColumnColorPopover();
    els.formNewDemand.reset();
    uiState.pendingChecklist = [];

    const defaultSectorId = state.activeSectorId === 'all' ? state.sectors[0].id : state.activeSectorId;
    populateSectorSelect(els.newSector, els.newSectorDot, defaultSectorId);
    populateTabSelect(els.newTabGroup, els.newTab, defaultSectorId, getActiveSectorTab(defaultSectorId));
    populateStatusSelect(els.newStatus, initialStatus);
    populateAssigneeSelect(els.newAssignee, state.team[0]);

    const sec = getSector(defaultSectorId);
    els.newType.value = (sec.types && sec.types[0]) ? sec.types[0] : 'Geral';
    renderTypeChips(els.newTypeChips, els.newType, defaultSectorId);
    renderNewModalTemplates(defaultSectorId);

    els.modalNewDemand.classList.remove('hidden');
    syncAllStatusColorWidgets();
    setTimeout(() => els.newClient.focus(), 40);
  }

  function handleCreateDemand(e) {
    e.preventDefault();
    const sectorId = els.newSector.value;
    const type = els.newType.value.trim() || 'Geral';
    const client = els.newClient.value.trim();
    const title = els.newTitle.value.trim();
    if (!client || !title) return;

    const hasTabs = getDemandSectorTabs(sectorId).length > 0;
    const tabId = hasTabs ? (els.newTab.value || getDemandSectorTabs(sectorId)[0].id) : '';

    const newDemand = {
      id: `DEM-${state.nextSeq++}`,
      sectorId,
      ...(tabId ? { tabId } : {}),
      client,
      title,
      type,
      channel: els.newChannel.value,
      status: els.newStatus.value,
      priority: els.newPriority.value,
      assignee: els.newAssignee.value,
      dueDate: els.newDueDate.value || '',
      description: els.newDescription.value.trim(),
      recurrence: els.newRecurrence.value || '',
      tags: parseTags(els.newTags.value),
      checklist: uiState.pendingChecklist.length ? uiState.pendingChecklist : [],
      logs: [
        { time: nowISO(), text: `Demanda criada no setor "${getSector(sectorId).name}"${tabId ? ` (Aba: ${getTabLabel(sectorId, tabId)})` : ''}.` }
      ],
      createdAt: nowISO()
    };

    state.demands.unshift(newDemand);
    persist();
    closeModal('modalNewDemand');
    renderAll();
    showToast(`Demanda ${newDemand.id} criada!`);
  }

  // ---------------------------------------------------------
  // Modal: Detalhes e Edição da Demanda
  // ---------------------------------------------------------
  function openDetailModal(demandId) {
    closeColumnColorPopover();
    const d = state.demands.find((item) => item.id === demandId);
    if (!d) return;

    uiState.editingDemandId = demandId;
    els.detailIdBadge.textContent = d.id;
    populateSectorSelect(els.editSector, els.editSectorDot, d.sectorId);
    populateTabSelect(els.editTabGroup, els.editTab, d.sectorId, getDemandTabId(d));
    populateStatusSelect(els.editStatus, d.status);
    populateAssigneeSelect(els.editAssignee, d.assignee);

    els.editType.value = d.type;
    els.editClient.value = d.client;
    els.editChannel.value = d.channel || 'WhatsApp';
    els.editTitle.value = d.title;
    els.editPriority.value = d.priority || 'Normal';
    els.editDueDate.value = d.dueDate || '';
    els.editDescription.value = d.description || '';
    els.editRecurrence.value = d.recurrence || '';
    els.editTags.value = (d.tags || []).join(', ');
    els.detailCreatedAt.textContent = `Criada em ${formatDateTimeBR(d.createdAt)}`;
    els.btnArchiveDemand.textContent = d.archived ? 'Restaurar do arquivo' : 'Arquivar';
    els.btnArchiveDemand.classList.toggle('hidden', !d.archived && !isDoneStatus(d.status));

    renderTypeChips(els.editTypeChips, els.editType, d.sectorId);
    renderDetailChecklist(d);
    renderDetailLogs(d);

    els.modalDetailDemand.classList.remove('hidden');
    syncAllStatusColorWidgets();
    uiState.detailSnapshot = getDetailFormSnapshot();
  }

  // Controle de alterações não salvas no modal de detalhes
  function getDetailFormSnapshot() {
    return JSON.stringify([
      els.editSector.value, els.editTab.value, els.editType.value, els.editClient.value,
      els.editChannel.value, els.editTitle.value, els.editStatus.value, els.editPriority.value,
      els.editAssignee.value, els.editDueDate.value, els.editDescription.value,
      els.editRecurrence.value, els.editTags.value
    ]);
  }

  function isDetailDirty() {
    return !els.modalDetailDemand.classList.contains('hidden') &&
      Boolean(uiState.detailSnapshot) &&
      getDetailFormSnapshot() !== uiState.detailSnapshot;
  }

  function requestCloseModal(id) {
    if (id === 'modalDetailDemand' && isDetailDirty() &&
      !window.confirm('Há alterações não salvas nesta demanda. Deseja descartá-las?')) {
      return false;
    }
    closeModal(id);
    return true;
  }

  function updateChecklistProgress(demand) {
    const items = demand.checklist || [];
    const done = items.filter((i) => i.done).length;
    const pct = items.length ? Math.round((done / items.length) * 100) : 0;
    els.checklistProgressText.textContent = `${done}/${items.length}`;
    els.checklistProgressBar.style.width = `${pct}%`;
  }

  // Renderização em uma única escrita no DOM; eventos tratados por delegação (ver bindEvents).
  function renderDetailChecklist(demand) {
    const items = demand.checklist || [];
    updateChecklistProgress(demand);
    els.detailChecklist.innerHTML = items.map((item, idx) => `
      <li class="checklist-item${item.done ? ' done' : ''}" data-idx="${idx}">
        <label>
          <input type="checkbox" ${item.done ? 'checked' : ''} />
          <span>${escapeHTML(item.text)}</span>
        </label>
        <button type="button" class="icon-btn-xs" data-remove-check aria-label="Remover item">&times;</button>
      </li>`).join('');
  }

  function renderDetailLogs(demand) {
    const logs = demand.logs || [];
    if (!logs.length) {
      els.detailLogs.innerHTML = '<li class="muted-xs">Sem registros ainda.</li>';
      return;
    }
    els.detailLogs.innerHTML = logs.map((entry) => `
      <li class="log-entry">
        <div class="log-entry-time">${formatDateTimeBR(entry.time)}</div>
        <div>${escapeHTML(entry.text)}</div>
      </li>`).join('');
  }

  function handleSaveDemand(e) {
    e.preventDefault();
    const d = state.demands.find((item) => item.id === uiState.editingDemandId);
    if (!d) return;

    const newSectorId = els.editSector.value;
    const newStatus = els.editStatus.value;
    const wasDone = isDoneStatus(d.status);
    const newHasTabs = getDemandSectorTabs(newSectorId).length > 0;
    const oldTabId = getDemandTabId(d);
    const newTabId = newHasTabs ? (els.editTab.value || getDemandSectorTabs(newSectorId)[0].id) : '';

    if (d.sectorId !== newSectorId) {
      d.logs.unshift({
        time: nowISO(),
        text: `Setor alterado de "${getSector(d.sectorId).name}" para "${getSector(newSectorId).name}".`
      });
    } else if (newHasTabs && oldTabId !== newTabId) {
      d.logs.unshift({
        time: nowISO(),
        text: `Aba alterada de "${getTabLabel(newSectorId, oldTabId)}" para "${getTabLabel(newSectorId, newTabId)}".`
      });
    }
    if (d.status !== newStatus) {
      d.logs.unshift({
        time: nowISO(),
        text: `Status alterado de "${getStatusDef(d.status).label}" para "${getStatusDef(newStatus).label}".`
      });
    }

    d.sectorId = newSectorId;
    if (newHasTabs) {
      d.tabId = newTabId;
    } else {
      delete d.tabId;
    }
    d.type = els.editType.value.trim() || 'Geral';
    d.client = els.editClient.value.trim();
    d.channel = els.editChannel.value;
    d.title = els.editTitle.value.trim();
    d.status = newStatus;
    d.priority = els.editPriority.value;
    d.assignee = els.editAssignee.value;
    d.dueDate = els.editDueDate.value || '';
    d.description = els.editDescription.value.trim();
    if ((d.recurrence || '') !== els.editRecurrence.value) d.recurrenceSpawned = false;
    d.recurrence = els.editRecurrence.value || '';
    d.tags = parseTags(els.editTags.value);
    const next = (!wasDone && isDoneStatus(newStatus)) ? spawnNextRecurrence(d) : null;

    persist();
    uiState.detailSnapshot = '';
    closeModal('modalDetailDemand');
    renderAll();
    showToast(next ? `Alterações salvas · próxima ocorrência ${next.id} criada` : 'Alterações salvas');
  }

  // ---------------------------------------------------------
  // Modal: Criar / Editar Setor
  // ---------------------------------------------------------
  function openSectorModal(sectorId = null) {
    closeColumnColorPopover();
    uiState.editingSectorId = sectorId;

    if (sectorId) {
      const sec = getSector(sectorId);
      els.modalSectorTitle.textContent = `Editar Setor · ${sec.name}`;
      els.btnSaveSector.textContent = 'Salvar Setor';
      els.sectorNameInput.value = sec.name;
      els.sectorDescInput.value = sec.description || '';
      uiState.tempSectorColor = sec.color || '#3B82F6';
      uiState.tempSectorIcon = sec.icon || 'layers';
      uiState.tempSectorTypes = [...(sec.types || [])];

      if (state.sectors.length > 1) {
        els.sectorDeleteZone.classList.remove('hidden');
        els.sectorMigrateSelect.innerHTML = '';
        state.sectors
          .filter((s) => s.id !== sectorId)
          .forEach((other) => {
            const opt = document.createElement('option');
            opt.value = other.id;
            opt.textContent = other.name;
            els.sectorMigrateSelect.appendChild(opt);
          });
      } else {
        els.sectorDeleteZone.classList.add('hidden');
      }
    } else {
      els.modalSectorTitle.textContent = 'Novo Espaço / Setor';
      els.btnSaveSector.textContent = 'Criar Setor';
      els.sectorNameInput.value = '';
      els.sectorDescInput.value = '';
      uiState.tempSectorColor = '#3B82F6';
      uiState.tempSectorIcon = 'layers';
      uiState.tempSectorTypes = ['Geral', 'Urgência'];
      els.sectorDeleteZone.classList.add('hidden');
    }

    renderSectorColorControls();
    renderSectorIconGrid();
    renderSectorTypesChips();
    els.modalSector.classList.remove('hidden');
    setTimeout(() => els.sectorNameInput.focus(), 40);
  }

  function renderSectorColorControls() {
    els.sectorColorPicker.value = uiState.tempSectorColor.toLowerCase();
    els.sectorColorHex.textContent = uiState.tempSectorColor.toUpperCase();
    els.sectorColorSwatches.innerHTML = '';
    COLOR_PALETTE.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `color-swatch${c.toUpperCase() === uiState.tempSectorColor.toUpperCase() ? ' selected' : ''}`;
      b.style.background = c;
      b.addEventListener('click', () => {
        uiState.tempSectorColor = c;
        renderSectorColorControls();
      });
      els.sectorColorSwatches.appendChild(b);
    });
  }

  function renderSectorIconGrid() {
    els.sectorIconGrid.innerHTML = '';
    Object.entries(SECTOR_ICONS).forEach(([key, svg]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `icon-choice-btn${uiState.tempSectorIcon === key ? ' selected' : ''}`;
      btn.innerHTML = svg;
      btn.title = key;
      btn.addEventListener('click', () => {
        uiState.tempSectorIcon = key;
        renderSectorIconGrid();
      });
      els.sectorIconGrid.appendChild(btn);
    });
  }

  function renderSectorTypesChips() {
    els.sectorTypesChips.innerHTML = '';
    uiState.tempSectorTypes.forEach((t, idx) => {
      const span = document.createElement('span');
      span.className = 'editable-chip';
      span.innerHTML = `${escapeHTML(t)} <button type="button" aria-label="Remover ${escapeHTML(t)}">&times;</button>`;
      span.querySelector('button').addEventListener('click', () => {
        uiState.tempSectorTypes.splice(idx, 1);
        renderSectorTypesChips();
      });
      els.sectorTypesChips.appendChild(span);
    });
  }

  function handleSaveSector(e) {
    e.preventDefault();
    const name = els.sectorNameInput.value.trim();
    if (!name) return;
    const description = els.sectorDescInput.value.trim();
    const types = uiState.tempSectorTypes.length ? [...uiState.tempSectorTypes] : ['Geral'];

    if (uiState.editingSectorId) {
      const sec = getSector(uiState.editingSectorId);
      sec.name = name;
      sec.description = description;
      sec.color = uiState.tempSectorColor;
      sec.icon = uiState.tempSectorIcon;
      sec.types = types;
      showToast(`Setor "${name}" atualizado`);
    } else {
      const id = 'sec_' + Date.now().toString(36);
      state.sectors.push({
        id,
        name,
        description,
        color: uiState.tempSectorColor,
        icon: uiState.tempSectorIcon,
        types,
        templates: []
      });
      state.activeSectorId = id;
      showToast(`Setor "${name}" criado`);
    }

    persist();
    closeModal('modalSector');
    renderAll();

    // Atualiza selects caso outro modal esteja aberto por baixo
    if (!els.modalNewDemand.classList.contains('hidden')) {
      populateSectorSelect(els.newSector, els.newSectorDot, els.newSector.value);
      renderTypeChips(els.newTypeChips, els.newType, els.newSector.value);
      renderNewModalTemplates(els.newSector.value);
    }
    if (!els.modalDetailDemand.classList.contains('hidden')) {
      populateSectorSelect(els.editSector, els.editSectorDot, els.editSector.value);
      renderTypeChips(els.editTypeChips, els.editType, els.editSector.value);
    }
  }

  function handleDeleteSector() {
    if (!uiState.editingSectorId || state.sectors.length <= 1) return;
    const targetSectorId = els.sectorMigrateSelect.value;
    const deletingSector = getSector(uiState.editingSectorId);
    const targetSector = getSector(targetSectorId);

    state.demands.forEach((d) => {
      if (d.sectorId === uiState.editingSectorId) {
        d.sectorId = targetSectorId;
        d.logs = d.logs || [];
        d.logs.unshift({
          time: nowISO(),
          text: `Migrada automaticamente do setor excluído "${deletingSector.name}" para "${targetSector.name}".`
        });
      }
    });

    state.sectors = state.sectors.filter((s) => s.id !== uiState.editingSectorId);
    if (state.activeSectorId === uiState.editingSectorId) {
      state.activeSectorId = targetSectorId;
    }

    persist();
    closeModal('modalSector');
    renderAll();
    showToast(`Setor excluído e demandas migradas para ${targetSector.name}`);
  }

  // ---------------------------------------------------------
  // Repositório de Documentação (Grupos + Anexos & Links)
  // ---------------------------------------------------------
  function classifyDocItem(item) {
    if (item.kind === 'link') return { cat: 'link', badge: 'LINK', previewable: true };
    const ext = (item.ext || '').toLowerCase();
    const mime = (item.mimeType || '').toLowerCase();
    if (ext === 'pdf' || mime.includes('pdf')) return { cat: 'pdf', badge: 'PDF', previewable: true };
    if (['xls', 'xlsx', 'csv', 'ods'].includes(ext) || mime.includes('sheet') || mime.includes('excel')) {
      return { cat: 'sheet', badge: ext ? ext.toUpperCase() : 'XLS', previewable: false };
    }
    if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp'].includes(ext) || mime.startsWith('image/')) {
      return { cat: 'image', badge: ext ? ext.toUpperCase() : 'IMG', previewable: true };
    }
    if (['doc', 'docx', 'odt', 'rtf'].includes(ext) || mime.includes('word')) {
      return { cat: 'docx', badge: ext ? ext.toUpperCase() : 'DOCX', previewable: false };
    }
    return { cat: 'other', badge: ext ? ext.toUpperCase().slice(0, 5) : 'ARQ', previewable: false };
  }

  function formatFileSize(bytes) {
    if (!bytes || !Number.isFinite(bytes)) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function renderDocsView() {
    const groups = state.docGroups || [];
    const items = state.docItems || [];
    const q = uiState.docsSearch.trim().toLowerCase();
    const kindFilter = uiState.docsKindFilter;

    els.docsGroupsGrid.innerHTML = '';
    if (!groups.length) {
      els.docsEmptyState.classList.remove('hidden');
      return;
    }

    let renderedGroups = 0;
    groups.forEach((grp) => {
      const groupItems = items.filter((it) => {
        if (it.groupId !== grp.id) return false;
        const info = classifyDocItem(it);
        if (kindFilter !== 'all' && info.cat !== kindFilter) return false;
        if (q) {
          const hay = [grp.name, grp.description, it.name, it.fileName, it.url, it.notes, info.badge].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const groupMatchesSearch = !q || [grp.name, grp.description].join(' ').toLowerCase().includes(q);
      if ((q || kindFilter !== 'all') && groupItems.length === 0 && !groupMatchesSearch) return;

      renderedGroups++;
      const card = document.createElement('section');
      card.className = 'doc-group-card';
      card.dataset.groupId = grp.id;

      card.innerHTML = `
        <div class="doc-group-header">
          <div class="doc-group-title-block">
            <div class="doc-group-title-row">
              <span class="doc-group-dot" style="background:${grp.color || '#3B82F6'}"></span>
              <h3 class="doc-group-name">${escapeHTML(grp.name)}</h3>
              <span class="sector-subtab-count">${groupItems.length}</span>
            </div>
            ${grp.description ? `<p class="doc-group-desc">${escapeHTML(grp.description)}</p>` : ''}
          </div>
          <div class="doc-group-actions">
            <button type="button" class="btn-ghost-xs" data-doc-attach="${grp.id}" title="Anexar documento ou link neste grupo">+ Anexar</button>
            <button type="button" class="btn-ghost-xs" data-doc-edit-group="${grp.id}" title="Editar grupo">Editar</button>
            <button type="button" class="icon-btn-xs" data-doc-del-group="${grp.id}" title="Excluir grupo" aria-label="Excluir grupo">&times;</button>
          </div>
        </div>
        <div class="doc-group-body">
          ${groupItems.length === 0
            ? '<div class="doc-group-empty">Arraste arquivos aqui ou clique em "+ Anexar" para adicionar PDFs, planilhas, imagens, DOCX ou links.</div>'
            : groupItems.map((it) => {
                const info = classifyDocItem(it);
                const meta = it.kind === 'link'
                  ? escapeHTML(it.url)
                  : `${escapeHTML(it.fileName || '')}${it.size ? ' · ' + formatFileSize(it.size) : ''} · ${formatDateTimeBR(it.createdAt)}`;
                return `
                  <div class="doc-item-row" data-doc-id="${it.id}">
                    <div class="doc-item-main">
                      <span class="doc-type-badge ${info.cat}">${escapeHTML(info.badge)}</span>
                      <div class="doc-item-info">
                        <div class="doc-item-name" title="${escapeHTML(it.name)}">${escapeHTML(it.name)}</div>
                        <div class="doc-item-meta" title="${meta}">${meta}</div>
                        ${it.notes ? `<div class="doc-item-notes" title="${escapeHTML(it.notes)}">${escapeHTML(it.notes)}</div>` : ''}
                      </div>
                    </div>
                    <div class="doc-item-actions">
                      ${info.previewable ? `<button type="button" class="btn-ghost-xs" data-doc-open="${it.id}">Abrir</button>` : ''}
                      ${it.kind === 'file' ? `<button type="button" class="btn-ghost-xs" data-doc-download="${it.id}">Baixar</button>` : ''}
                      <button type="button" class="icon-btn-xs" data-doc-del-item="${it.id}" title="Remover anexo" aria-label="Remover anexo">&times;</button>
                    </div>
                  </div>`;
              }).join('')}
        </div>
      `;

      // Drag-and-drop de arquivos direto no card do grupo
      card.addEventListener('dragover', (e) => {
        if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) {
          e.preventDefault();
          card.classList.add('drag-over');
        }
      });
      card.addEventListener('dragleave', (e) => {
        if (!card.contains(e.relatedTarget)) card.classList.remove('drag-over');
      });
      card.addEventListener('drop', async (e) => {
        if (!e.dataTransfer || !e.dataTransfer.files || !e.dataTransfer.files.length) return;
        e.preventDefault();
        card.classList.remove('drag-over');
        await attachFilesToGroup(grp.id, Array.from(e.dataTransfer.files));
      });

      els.docsGroupsGrid.appendChild(card);
    });

    els.docsEmptyState.classList.toggle('hidden', renderedGroups > 0);
  }

  async function attachFilesToGroup(groupId, files, customName = '', notes = '') {
    if (!files.length) return;
    for (const file of files) {
      const id = `DOC-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const parts = file.name.split('.');
      const ext = parts.length > 1 ? parts.pop().toLowerCase() : '';
      const displayName = (files.length === 1 && customName) ? customName : file.name.replace(/\.[^.]+$/, '') || file.name;
      await DocFileStore.put(id, file);
      state.docItems.unshift({
        id,
        groupId,
        name: displayName,
        kind: 'file',
        fileName: file.name,
        mimeType: file.type || '',
        size: file.size || 0,
        ext,
        notes,
        createdAt: nowISO()
      });
    }
    persist();
    renderAll();
    showToast(files.length === 1 ? 'Documento anexado!' : `${files.length} documentos anexados!`);
  }

  function renderDocGroupColorSwatches() {
    els.docGroupColorSwatches.innerHTML = COLOR_PALETTE.map((c) => `
      <button type="button" class="color-swatch${c.toUpperCase() === uiState.tempDocGroupColor.toUpperCase() ? ' selected' : ''}" style="background:${c}" data-doc-grp-color="${c}" title="${c}"></button>
    `).join('');
  }

  function openDocGroupModal(groupId = null) {
    uiState.editingDocGroupId = groupId;
    if (groupId) {
      const grp = (state.docGroups || []).find((g) => g.id === groupId);
      if (!grp) return;
      els.modalDocGroupTitle.textContent = 'Editar Grupo de Documentos';
      els.docGroupName.value = grp.name;
      els.docGroupDesc.value = grp.description || '';
      uiState.tempDocGroupColor = grp.color || '#3B82F6';
    } else {
      els.modalDocGroupTitle.textContent = 'Novo Grupo de Documentos';
      els.formDocGroup.reset();
      uiState.tempDocGroupColor = '#3B82F6';
    }
    renderDocGroupColorSwatches();
    els.modalDocGroup.classList.remove('hidden');
    setTimeout(() => els.docGroupName.focus(), 40);
  }

  function handleSaveDocGroup(e) {
    e.preventDefault();
    const name = els.docGroupName.value.trim();
    if (!name) return;
    const description = els.docGroupDesc.value.trim();
    const color = uiState.tempDocGroupColor || '#3B82F6';

    if (uiState.editingDocGroupId) {
      const grp = state.docGroups.find((g) => g.id === uiState.editingDocGroupId);
      if (grp) {
        grp.name = name;
        grp.description = description;
        grp.color = color;
      }
      showToast('Grupo atualizado!');
    } else {
      const newGrp = {
        id: `grp_${Date.now().toString(36)}`,
        name,
        description,
        color,
        createdAt: nowISO()
      };
      state.docGroups.push(newGrp);
      showToast(`Grupo "${name}" criado!`);
      if (!els.modalDocItem.classList.contains('hidden')) {
        setSelectOptions(els.docItemGroup, state.docGroups.map((g) => ({ value: g.id, label: g.name })));
        els.docItemGroup.value = newGrp.id;
      }
    }

    persist();
    closeModal('modalDocGroup');
    renderAll();
  }

  async function deleteDocGroup(groupId) {
    const grp = state.docGroups.find((g) => g.id === groupId);
    if (!grp) return;
    const attached = state.docItems.filter((it) => it.groupId === groupId);
    const msg = attached.length
      ? `Excluir o grupo "${grp.name}" e seus ${attached.length} anexo(s)?`
      : `Excluir o grupo "${grp.name}"?`;
    if (!window.confirm(msg)) return;

    for (const it of attached) {
      if (it.kind === 'file') await DocFileStore.remove(it.id);
    }
    state.docItems = state.docItems.filter((it) => it.groupId !== groupId);
    state.docGroups = state.docGroups.filter((g) => g.id !== groupId);
    persist();
    renderAll();
    showToast(`Grupo "${grp.name}" excluído`);
  }

  function setDocItemMode(mode) {
    uiState.docItemMode = mode;
    els.btnDocKindFile.classList.toggle('active', mode === 'file');
    els.btnDocKindLink.classList.toggle('active', mode === 'link');
    els.docFileInputGroup.classList.toggle('hidden', mode !== 'file');
    els.docLinkInputGroup.classList.toggle('hidden', mode !== 'link');
    els.docItemNameHint.textContent = mode === 'file'
      ? '(opcional para arquivos — usa o nome do arquivo)'
      : '*';
  }

  function openDocItemModal(preselectedGroupId = null) {
    if (!state.docGroups.length) {
      showToast('Crie um grupo de documentos primeiro');
      openDocGroupModal(null);
      return;
    }
    els.formDocItem.reset();
    setSelectOptions(els.docItemGroup, state.docGroups.map((g) => ({ value: g.id, label: g.name })));
    if (preselectedGroupId && state.docGroups.some((g) => g.id === preselectedGroupId)) {
      els.docItemGroup.value = preselectedGroupId;
    }
    setDocItemMode('file');
    els.modalDocItem.classList.remove('hidden');
  }

  async function handleSaveDocItem(e) {
    e.preventDefault();
    const groupId = els.docItemGroup.value;
    if (!groupId) return;
    const notes = els.docItemNotes.value.trim();

    if (uiState.docItemMode === 'link') {
      const rawUrl = els.docItemUrl.value.trim();
      const name = els.docItemName.value.trim();
      if (!rawUrl) { showToast('Informe a URL do link'); return; }
      const url = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
      state.docItems.unshift({
        id: `DOC-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        groupId,
        name: name || rawUrl.replace(/^https?:\/\//i, ''),
        kind: 'link',
        url,
        notes,
        createdAt: nowISO()
      });
      persist();
      closeModal('modalDocItem');
      renderAll();
      showToast('Link anexado!');
      return;
    }

    const files = Array.from(els.docItemFile.files || []);
    if (!files.length) { showToast('Selecione ao menos um arquivo'); return; }
    closeModal('modalDocItem');
    await attachFilesToGroup(groupId, files, els.docItemName.value.trim(), notes);
  }

  async function openDocItem(docId) {
    const it = state.docItems.find((d) => d.id === docId);
    if (!it) return;
    if (it.kind === 'link') {
      window.open(it.url, '_blank', 'noopener,noreferrer');
      return;
    }
    const blob = await DocFileStore.get(it.id);
    if (!blob) {
      showToast('Arquivo não encontrado neste navegador (anexe novamente se veio de backup JSON)');
      return;
    }
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  async function downloadDocItem(docId) {
    const it = state.docItems.find((d) => d.id === docId);
    if (!it || it.kind !== 'file') return;
    const blob = await DocFileStore.get(it.id);
    if (!blob) {
      showToast('Arquivo não encontrado neste navegador');
      return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = it.fileName || it.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  async function deleteDocItem(docId) {
    const idx = state.docItems.findIndex((d) => d.id === docId);
    if (idx < 0) return;
    const [it] = state.docItems.splice(idx, 1);
    persist();
    renderAll();
    showToast('Anexo removido', {
      actionLabel: 'Desfazer',
      onAction: () => {
        state.docItems.splice(Math.min(idx, state.docItems.length), 0, it);
        persist();
        renderAll();
        showToast('Anexo restaurado');
      },
      // O arquivo binário só é apagado do IndexedDB depois que o prazo de "Desfazer" expira
      onExpire: () => {
        if (it.kind === 'file' && !state.docItems.some((x) => x.id === it.id)) DocFileStore.remove(it.id);
      }
    });
  }

  // ---------------------------------------------------------
  // Modal: Equipe
  // ---------------------------------------------------------
  function openTeamModal() {
    renderTeamList();
    els.modalTeam.classList.remove('hidden');
    setTimeout(() => els.newMemberInput.focus(), 40);
  }

  function renderTeamList() {
    els.teamList.innerHTML = '';
    state.team.forEach((member, idx) => {
      const li = document.createElement('li');
      li.className = 'team-member-row';
      li.innerHTML = `
        <div class="team-member-info">
          <span class="avatar-pill">${escapeHTML(getInitials(member))}</span>
          <span>${escapeHTML(member)}</span>
        </div>
        ${idx > 0 ? '<button type="button" class="btn-ghost-xs">Remover</button>' : '<span class="muted-xs">Principal</span>'}
      `;
      const removeBtn = li.querySelector('button');
      if (removeBtn) {
        removeBtn.addEventListener('click', () => {
          state.team.splice(idx, 1);
          state.demands.forEach((d) => {
            if (d.assignee === member) d.assignee = state.team[0];
          });
          persist();
          renderTeamList();
          renderAll();
          showToast(`${member} removido da equipe`);
        });
      }
      els.teamList.appendChild(li);
    });
  }

  // ---------------------------------------------------------
  // Exportar / Importar JSON (inclui arquivos da Documentação)
  // ---------------------------------------------------------
  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  function blobToDataURL(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  async function dataURLToBlob(dataUrl) {
    const resp = await fetch(dataUrl);
    return resp.blob();
  }

  async function exportBackup() {
    const files = {};
    let missing = 0;
    const fileItems = (state.docItems || []).filter((it) => it.kind === 'file');
    if (fileItems.length) showToast(`Preparando backup com ${fileItems.length} arquivo(s)...`);
    for (const it of fileItems) {
      const blob = await DocFileStore.get(it.id);
      if (blob) files[it.id] = await blobToDataURL(blob);
      else missing++;
    }

    state.lastBackupAt = nowISO();
    flushPersist();
    const payload = { ...state, backupFormat: 3, exportedAt: nowISO(), files };
    downloadBlob(
      new Blob([JSON.stringify(payload)], { type: 'application/json' }),
      `backup-suporte-kanban-${new Date().toISOString().slice(0, 10)}.json`
    );
    renderBackupReminder();
    const savedFiles = Object.keys(files).length;
    showToast(`Backup exportado${savedFiles ? ` com ${savedFiles} arquivo(s)` : ''}${missing ? ` · ${missing} arquivo(s) não encontrado(s) neste navegador` : ''}`,
      missing ? { variant: 'warning', duration: 6000 } : {});
  }

  function importBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      let parsed;
      try {
        parsed = JSON.parse(String(reader.result));
      } catch (_err) {
        showToast('Arquivo JSON inválido', { variant: 'danger' });
        return;
      }
      if (!parsed || !Array.isArray(parsed.demands)) {
        showToast('Arquivo não parece ser um backup deste app', { variant: 'danger' });
        return;
      }
      const files = (parsed.files && typeof parsed.files === 'object') ? parsed.files : null;
      const fileCount = files ? Object.keys(files).length : 0;
      const msg = `Importar este backup (${parsed.demands.length} demanda(s)${fileCount ? `, ${fileCount} arquivo(s)` : ''}) vai SUBSTITUIR os dados atuais. Continuar?`;
      if (!window.confirm(msg)) return;

      delete parsed.files;
      delete parsed.backupFormat;
      delete parsed.exportedAt;

      let restored = 0;
      if (files) {
        for (const [id, dataUrl] of Object.entries(files)) {
          try {
            await DocFileStore.put(id, await dataURLToBlob(dataUrl));
            restored++;
          } catch (_e) { /* arquivo corrompido: ignora */ }
        }
      }

      state = StorageService.normalizeState(parsed);
      persist();
      renderAll();
      renderBackupReminder();
      renderNotifyButton();
      showToast(`Backup importado${restored ? ` · ${restored} arquivo(s) restaurado(s)` : ''}`);
    };
    reader.readAsText(file);
  }

  function renderBackupReminder() {
    const last = state.lastBackupAt ? new Date(state.lastBackupAt).getTime() : 0;
    const days = last ? Math.floor((Date.now() - last) / 86400000) : null;
    els.btnExportJson.classList.toggle('needs-backup', days === null || days >= 7);
    els.btnExportJson.title = days === null
      ? 'Nenhum backup exportado ainda. Clique para exportar (inclui os arquivos da Documentação).'
      : `Último backup há ${days} dia(s). Clique para exportar (inclui os arquivos da Documentação).`;
    return days;
  }

  // ---------------------------------------------------------
  // Exportar CSV (Excel) das demandas filtradas
  // ---------------------------------------------------------
  const CSV_DATE_FMT = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });

  function csvDate(value) {
    if (!value) return '';
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? value : CSV_DATE_FMT.format(d);
  }

  function exportCsv() {
    const rows = getFilteredDemands();
    if (!rows.length) { showToast('Nenhuma demanda para exportar com os filtros atuais'); return; }
    const header = ['ID', 'Aba', 'Cliente', 'Título', 'Tipo', 'Status', 'Prioridade', 'Responsável', 'Canal', 'Prazo',
      'Etiquetas', 'Recorrência', 'Checklist', 'Criada em', 'Arquivada', 'Descrição'];
    const esc = (v) => {
      const s = String(v ?? '');
      return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = rows.map((d) => {
      const total = (d.checklist || []).length;
      const done = (d.checklist || []).filter((c) => c.done).length;
      return [
        d.id, getTabLabel(d.sectorId, getDemandTabId(d)), d.client, d.title, d.type, getStatusDef(d.status).label,
        d.priority, d.assignee, d.channel, csvDate(d.dueDate), (d.tags || []).join(', '),
        RECURRENCE_LABELS[d.recurrence] || '', total ? `${done}/${total}` : '', csvDate(d.createdAt),
        d.archived ? 'Sim' : 'Não', d.description
      ].map(esc).join(';');
    });
    const csv = `\uFEFF${[header.join(';'), ...lines].join('\r\n')}`;
    downloadBlob(new Blob([csv], { type: 'text/csv;charset=utf-8' }), `demandas-${new Date().toISOString().slice(0, 10)}.csv`);
    showToast(`${rows.length} demanda(s) exportada(s) em CSV`);
  }

  // ---------------------------------------------------------
  // Lembretes de Prazo (Notificações do navegador)
  // ---------------------------------------------------------
  const NOTIFIED_KEY = 'suporteflow_notified_v1';
  const notifiedMap = (() => {
    try { return JSON.parse(localStorage.getItem(NOTIFIED_KEY)) || {}; } catch (_e) { return {}; }
  })();

  function canNotify() {
    return 'Notification' in window && Notification.permission === 'granted' && state.notifyEnabled;
  }

  function renderNotifyButton() {
    const supported = 'Notification' in window;
    const on = canNotify();
    els.btnToggleNotify.classList.toggle('notify-on', on);
    els.notifyBtnLabel.textContent = on ? 'Lembretes ✓' : 'Lembretes';
    els.btnToggleNotify.title = !supported
      ? 'Este navegador não suporta notificações'
      : on ? 'Lembretes de prazo ativados (clique para desativar)' : 'Ativar lembretes de prazo no navegador';
  }

  async function toggleNotifications() {
    if (!('Notification' in window)) { showToast('Este navegador não suporta notificações'); return; }
    if (canNotify()) {
      state.notifyEnabled = false;
      persist();
      renderNotifyButton();
      showToast('Lembretes de prazo desativados');
      return;
    }
    let perm = Notification.permission;
    if (perm === 'default') perm = await Notification.requestPermission();
    if (perm !== 'granted') {
      state.notifyEnabled = false;
      persist();
      renderNotifyButton();
      showToast('Permissão de notificação bloqueada no navegador', { variant: 'warning' });
      return;
    }
    state.notifyEnabled = true;
    persist();
    renderNotifyButton();
    showToast('Lembretes ativados: aviso 30 min antes e ao vencer o prazo');
    checkDueReminders();
  }

  function checkDueReminders() {
    if (!canNotify()) return;
    const now = Date.now();
    const pending = [];
    state.demands.forEach((d) => {
      if (d.archived || isDoneStatus(d.status) || !d.dueDate) return;
      const due = new Date(d.dueDate).getTime();
      if (Number.isNaN(due)) return;
      const kind = due < now ? 'overdue' : (due - now <= 30 * 60000 ? 'soon' : null);
      if (!kind) return;
      const key = `${d.id}|${d.dueDate}|${kind}`;
      if (notifiedMap[key]) return;
      notifiedMap[key] = now;
      pending.push({ d, kind, key });
    });

    try {
      if (pending.length > 3) {
        const overdue = pending.filter((p) => p.kind === 'overdue').length;
        const n = new Notification('Prazos de demandas', {
          body: `${overdue} vencida(s) e ${pending.length - overdue} vencendo em até 30 min.`,
          tag: 'suporteflow-summary'
        });
        n.onclick = () => { window.focus(); uiState.kpiFilter = 'due'; renderAll(); n.close(); };
      } else {
        pending.forEach(({ d, kind, key }) => {
          const n = new Notification(kind === 'overdue' ? `Prazo vencido · ${d.id}` : `Vence em até 30 min · ${d.id}`, {
            body: `${d.client} — ${d.title}\nPrazo: ${formatDateTimeBR(d.dueDate)}`,
            tag: key
          });
          n.onclick = () => { window.focus(); openDetailModal(d.id); n.close(); };
        });
      }
    } catch (_e) { /* alguns navegadores exigem service worker para notificar */ }

    Object.keys(notifiedMap).forEach((k) => { if (now - notifiedMap[k] > 30 * 86400000) delete notifiedMap[k]; });
    try { localStorage.setItem(NOTIFIED_KEY, JSON.stringify(notifiedMap)); } catch (_e) { /* ignora */ }
  }

  function showStartupSummary() {
    const now = Date.now();
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);
    let overdue = 0;
    let today = 0;
    state.demands.forEach((d) => {
      if (d.archived || isDoneStatus(d.status) || !d.dueDate) return;
      const due = new Date(d.dueDate).getTime();
      if (Number.isNaN(due)) return;
      if (due < now) overdue++;
      else if (due <= endOfDay.getTime()) today++;
    });
    if (overdue || today) {
      const parts = [];
      if (overdue) parts.push(`${overdue} vencida(s)`);
      if (today) parts.push(`${today} vencendo hoje`);
      showToast(`Atenção: ${parts.join(' e ')}`, {
        variant: overdue ? 'danger' : 'warning',
        duration: 8000,
        actionLabel: 'Ver',
        onAction: () => { uiState.kpiFilter = 'due'; renderAll(); }
      });
    }
    const backupDays = renderBackupReminder();
    if (state.demands.length && (backupDays === null || backupDays >= 7)) {
      showToast(backupDays === null ? 'Você ainda não exportou nenhum backup' : `Último backup há ${backupDays} dias`, {
        variant: 'warning', duration: 8000, actionLabel: 'Exportar agora', onAction: exportBackup
      });
    }
  }

  // ---------------------------------------------------------
  // Atalhos: troca de sub-aba e visualização
  // ---------------------------------------------------------
  function switchToSubTab(index) {
    const sectorId = (state.activeSectorId !== 'all' && getSectorTabs(state.activeSectorId).length)
      ? state.activeSectorId
      : (state.sectors.find((s) => getSectorTabs(s.id).length) || {}).id;
    if (!sectorId) return;
    const tab = getSectorTabs(sectorId)[index];
    if (!tab) return;
    state.activeSectorId = sectorId;
    state.activeSectorTab = tab.id;
    uiState.type = 'all';
    uiState.expandedSectors.add(sectorId);
    persist();
    renderAll();
  }

  function getOpenModalId() {
    const order = ['modalShortcuts', 'modalNewColumn', 'modalDocGroup', 'modalDocItem', 'modalSector', 'modalTeam', 'modalNewDemand', 'modalDetailDemand'];
    return order.find((id) => $(id) && !$(id).classList.contains('hidden')) || null;
  }

  // ---------------------------------------------------------
  // Modais e Navegação Mobile
  // ---------------------------------------------------------
  function closeModal(id) {
    $(id).classList.add('hidden');
  }

  function closeMobileSidebar() {
    els.appShell.classList.remove('mobile-sidebar-open');
  }

  // ---------------------------------------------------------
  // Event Listeners
  // ---------------------------------------------------------
  function bindEvents() {
    els.btnToggleSidebar.addEventListener('click', () => {
      els.appShell.classList.toggle('sidebar-collapsed');
    });

    els.btnMobileMenu.addEventListener('click', () => {
      els.appShell.classList.toggle('mobile-sidebar-open');
    });

    els.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

    els.navAllSectors.addEventListener('click', () => {
      state.activeSectorId = 'all';
      uiState.type = 'all';
      persist();
      closeMobileSidebar();
      renderAll();
    });

    els.btnNewSector.addEventListener('click', () => openSectorModal(null));
    els.btnEditCurrentSector.addEventListener('click', () => {
      if (state.activeSectorId !== 'all') openSectorModal(state.activeSectorId);
    });

    els.btnOpenTeam.addEventListener('click', openTeamModal);
    els.btnExportJson.addEventListener('click', exportBackup);
    els.btnImportJson.addEventListener('click', () => els.importFileInput.click());
    els.importFileInput.addEventListener('change', (e) => {
      importBackup(e.target.files[0]);
      e.target.value = '';
    });

    els.btnViewKanban.addEventListener('click', () => {
      setActiveView('kanban');
      persist();
      renderAll();
    });
    els.btnViewList.addEventListener('click', () => {
      setActiveView('list');
      persist();
      renderAll();
    });

    els.btnViewCalendar.addEventListener('click', () => {
      setActiveView('calendar');
      persist();
      renderAll();
    });
    els.btnCalPrev.addEventListener('click', () => shiftCalendar(-1));
    els.btnCalNext.addEventListener('click', () => shiftCalendar(1));
    els.btnCalToday.addEventListener('click', () => { uiState.calAnchor = new Date(); renderCalendar(); });
    els.btnCalWeek.addEventListener('click', () => { uiState.calMode = 'week'; renderCalendar(); });
    els.btnCalMonth.addEventListener('click', () => { uiState.calMode = 'month'; renderCalendar(); });

    els.btnNewDemand.addEventListener('click', () => openNewDemandModal('triagem'));

    // KPIs clicáveis
    document.querySelectorAll('.kpi-card').forEach((card) => {
      card.addEventListener('click', () => {
        const key = card.dataset.kpi;
        uiState.kpiFilter = uiState.kpiFilter === key ? null : key;
        renderAll();
      });
    });

    // Filtros
    els.filterSearch.addEventListener('input', (e) => {
      uiState.search = e.target.value;
      renderAll();
    });
    els.filterType.addEventListener('change', (e) => {
      uiState.type = e.target.value;
      renderAll();
    });
    els.filterPriority.addEventListener('change', (e) => {
      uiState.priority = e.target.value;
      renderAll();
    });
    els.filterAssignee.addEventListener('change', (e) => {
      uiState.assignee = e.target.value;
      renderAll();
    });
    els.filterTag.addEventListener('change', (e) => {
      uiState.tag = e.target.value;
      renderAll();
    });
    els.btnExportCsv.addEventListener('click', exportCsv);
    els.btnToggleNotify.addEventListener('click', toggleNotifications);
    els.btnOpenShortcuts.addEventListener('click', () => els.modalShortcuts.classList.remove('hidden'));
    els.btnClearFilters.addEventListener('click', () => {
      uiState.search = '';
      uiState.type = 'all';
      uiState.priority = 'all';
      uiState.assignee = 'all';
      uiState.tag = 'all';
      uiState.kpiFilter = null;
      els.filterSearch.value = '';
      els.filterPriority.value = 'all';
      renderAll();
    });

    // Popover de cor no Kanban
    els.btnClosePopover.addEventListener('click', closeColumnColorPopover);
    els.popoverColorPicker.addEventListener('input', (e) => {
      if (uiState.popoverStatusId) setStatusColor(uiState.popoverStatusId, e.target.value);
    });
    els.btnPopoverResetColor.addEventListener('click', () => {
      if (uiState.popoverStatusId) resetStatusColor(uiState.popoverStatusId);
    });
    document.addEventListener('click', (e) => {
      if (
        !els.columnColorPopover.classList.contains('hidden') &&
        !els.columnColorPopover.contains(e.target) &&
        !e.target.closest('.col-color-trigger')
      ) {
        closeColumnColorPopover();
      }
    });

    // Fechar modais via data-close-modal e clique no backdrop
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => requestCloseModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) requestCloseModal(overlay.id);
      });
    });

    // Form Nova Demanda
    els.newSector.addEventListener('change', () => {
      const sec = getSector(els.newSector.value);
      els.newSectorDot.style.background = sec.color;
      populateTabSelect(els.newTabGroup, els.newTab, sec.id, getActiveSectorTab(sec.id));
      renderTypeChips(els.newTypeChips, els.newType, sec.id);
      renderNewModalTemplates(sec.id);
    });
    els.btnEditSectorFromNew.addEventListener('click', () => openSectorModal(els.newSector.value));
    els.newType.addEventListener('input', () => renderTypeChips(els.newTypeChips, els.newType, els.newSector.value));
    els.newStatus.addEventListener('change', syncAllStatusColorWidgets);
    els.newStatusColorPicker.addEventListener('input', (e) => setStatusColor(els.newStatus.value, e.target.value));
    els.btnNewStatusResetColor.addEventListener('click', () => resetStatusColor(els.newStatus.value));
    els.formNewDemand.addEventListener('submit', handleCreateDemand);

    // Form Detalhes/Edição
    els.editSector.addEventListener('change', () => {
      const sec = getSector(els.editSector.value);
      els.editSectorDot.style.background = sec.color;
      populateTabSelect(els.editTabGroup, els.editTab, sec.id, els.editTab.value || getActiveSectorTab(sec.id));
      renderTypeChips(els.editTypeChips, els.editType, sec.id);
    });
    els.btnEditSectorFromDetail.addEventListener('click', () => openSectorModal(els.editSector.value));
    els.editType.addEventListener('input', () => renderTypeChips(els.editTypeChips, els.editType, els.editSector.value));
    els.editStatus.addEventListener('change', syncAllStatusColorWidgets);
    els.editStatusColorPicker.addEventListener('input', (e) => setStatusColor(els.editStatus.value, e.target.value));
    els.btnEditStatusResetColor.addEventListener('click', () => resetStatusColor(els.editStatus.value));
    els.formEditDemand.addEventListener('submit', handleSaveDemand);

    els.btnAddChecklistItem.addEventListener('click', () => {
      const text = els.newChecklistInput.value.trim();
      const d = state.demands.find((item) => item.id === uiState.editingDemandId);
      if (!text || !d) return;
      d.checklist = d.checklist || [];
      d.checklist.push({ text, done: false });
      els.newChecklistInput.value = '';
      persist();
      renderDetailChecklist(d);
      scheduleRenderAll();
    });

    // Checklist: delegação de eventos (sem listeners por item) e quadro atualizado de forma adiada.
    els.detailChecklist.addEventListener('change', (e) => {
      const input = e.target.closest('input[type="checkbox"]');
      const li = input && input.closest('.checklist-item');
      const d = getEditingDemand();
      if (!li || !d || !d.checklist) return;
      const item = d.checklist[Number(li.dataset.idx)];
      if (!item) return;
      item.done = input.checked;
      li.classList.toggle('done', item.done);
      updateChecklistProgress(d);
      persist();
      scheduleRenderAll();
    });
    els.detailChecklist.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-check]');
      const li = btn && btn.closest('.checklist-item');
      const d = getEditingDemand();
      if (!li || !d || !d.checklist) return;
      d.checklist.splice(Number(li.dataset.idx), 1);
      persist();
      renderDetailChecklist(d);
      scheduleRenderAll();
    });

    els.btnAddLogItem.addEventListener('click', () => {
      const text = els.newLogInput.value.trim();
      const d = state.demands.find((item) => item.id === uiState.editingDemandId);
      if (!text || !d) return;
      d.logs = d.logs || [];
      d.logs.unshift({ time: nowISO(), text });
      els.newLogInput.value = '';
      persist();
      renderDetailLogs(d);
    });

    els.btnToggleArchive.addEventListener('click', () => {
      uiState.showArchived = !uiState.showArchived;
      renderAll();
    });
    els.btnArchiveDemand.addEventListener('click', () => {
      const d = state.demands.find((item) => item.id === uiState.editingDemandId);
      if (!d) return;
      setArchived(d, !d.archived);
      closeModal('modalDetailDemand');
      showToast(d.archived ? `Demanda ${d.id} arquivada` : `Demanda ${d.id} restaurada`);
    });

    els.btnDuplicateDemand.addEventListener('click', () => {
      const d = getEditingDemand();
      if (!d) return;
      if (isDetailDirty() && !window.confirm('A cópia usará os dados já salvos; as alterações não salvas serão descartadas. Continuar?')) return;
      duplicateDemand(d);
    });

    els.btnDeleteDemand.addEventListener('click', () => {
      const d = getEditingDemand();
      if (!d) return;
      const idx = state.demands.indexOf(d);
      state.demands.splice(idx, 1);
      persist();
      uiState.detailSnapshot = '';
      closeModal('modalDetailDemand');
      renderAll();
      showToast(`Demanda ${d.id} excluída`, {
        actionLabel: 'Desfazer',
        onAction: () => {
          state.demands.splice(Math.min(idx, state.demands.length), 0, d);
          persist();
          renderAll();
          showToast(`Demanda ${d.id} restaurada`);
        }
      });
    });

    // Form Setor
    els.sectorColorPicker.addEventListener('input', (e) => {
      uiState.tempSectorColor = e.target.value.toUpperCase();
      renderSectorColorControls();
    });
    els.btnAddSectorType.addEventListener('click', () => {
      const val = els.sectorNewTypeInput.value.trim();
      if (!val) return;
      if (!uiState.tempSectorTypes.includes(val)) {
        uiState.tempSectorTypes.push(val);
        renderSectorTypesChips();
      }
      els.sectorNewTypeInput.value = '';
    });
    els.formSector.addEventListener('submit', handleSaveSector);
    els.btnDeleteSector.addEventListener('click', handleDeleteSector);

    // Equipe
    els.btnAddMember.addEventListener('click', () => {
      const name = els.newMemberInput.value.trim();
      if (!name || state.team.includes(name)) return;
      state.team.push(name);
      els.newMemberInput.value = '';
      persist();
      renderTeamList();
      renderAll();
      showToast(`${name} adicionado à equipe`);
    });

    // Documentação (Anexos & Links)
    els.docsSearch.addEventListener('input', (e) => {
      uiState.docsSearch = e.target.value;
      renderDocsView();
    });
    els.docsKindFilter.addEventListener('change', (e) => {
      uiState.docsKindFilter = e.target.value;
      renderDocsView();
    });
    els.btnNewDocGroup.addEventListener('click', () => openDocGroupModal(null));
    els.btnNewDocItem.addEventListener('click', () => openDocItemModal(null));
    els.btnQuickNewDocGroup.addEventListener('click', () => openDocGroupModal(null));
    els.docGroupColorSwatches.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-doc-grp-color]');
      if (!btn) return;
      uiState.tempDocGroupColor = btn.dataset.docGrpColor;
      renderDocGroupColorSwatches();
    });
    els.formDocGroup.addEventListener('submit', handleSaveDocGroup);
    els.btnDocKindFile.addEventListener('click', () => setDocItemMode('file'));
    els.btnDocKindLink.addEventListener('click', () => setDocItemMode('link'));
    els.formDocItem.addEventListener('submit', handleSaveDocItem);
    els.docsGroupsGrid.addEventListener('click', (e) => {
      const attachBtn = e.target.closest('[data-doc-attach]');
      if (attachBtn) { openDocItemModal(attachBtn.dataset.docAttach); return; }
      const editGrpBtn = e.target.closest('[data-doc-edit-group]');
      if (editGrpBtn) { openDocGroupModal(editGrpBtn.dataset.docEditGroup); return; }
      const delGrpBtn = e.target.closest('[data-doc-del-group]');
      if (delGrpBtn) { deleteDocGroup(delGrpBtn.dataset.docDelGroup); return; }
      const openBtn = e.target.closest('[data-doc-open]');
      if (openBtn) { openDocItem(openBtn.dataset.docOpen); return; }
      const dlBtn = e.target.closest('[data-doc-download]');
      if (dlBtn) { downloadDocItem(dlBtn.dataset.docDownload); return; }
      const delItemBtn = e.target.closest('[data-doc-del-item]');
      if (delItemBtn) { deleteDocItem(delItemBtn.dataset.docDelItem); }
    });

    // Atalhos de Teclado
    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      const isTyping = ['input', 'textarea', 'select'].includes(tag) || e.target.isContentEditable;
      const openModal = getOpenModalId();

      if (e.key === 'Escape') {
        closeColumnColorPopover();
        if (openModal) requestCloseModal(openModal);
        return;
      }

      // Ctrl+Enter: salva o formulário do modal aberto
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && openModal) {
        const formByModal = {
          modalNewDemand: els.formNewDemand,
          modalDetailDemand: els.formEditDemand,
          modalDocGroup: els.formDocGroup,
          modalDocItem: els.formDocItem,
          modalSector: els.formSector
        };
        const form = formByModal[openModal];
        if (form) {
          e.preventDefault();
          if (typeof form.requestSubmit === 'function') form.requestSubmit();
          else form.dispatchEvent(new Event('submit', { cancelable: true }));
        }
        return;
      }

      if (isTyping || openModal || e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (e.key === '?') {
        e.preventDefault();
        els.modalShortcuts.classList.remove('hidden');
      } else if (e.key === '/') {
        e.preventDefault();
        if (isDocsTabActive()) els.docsSearch.focus();
        else els.filterSearch.focus();
      } else if (key === 'n') {
        e.preventDefault();
        if (isDocsTabActive()) openDocItemModal(null);
        else openNewDemandModal('triagem');
      } else if (['k', 'l', 'c'].includes(key) && !isDocsTabActive()) {
        e.preventDefault();
        setActiveView({ k: 'kanban', l: 'list', c: 'calendar' }[key]);
        persist();
        renderAll();
      } else if (/^[1-9]$/.test(e.key)) {
        e.preventDefault();
        switchToSubTab(Number(e.key) - 1);
      }
    });
  }

  // Inicialização
  bindEvents();
  renderAll();
  renderNotifyButton();
  showStartupSummary();
  checkDueReminders();
  setInterval(checkDueReminders, 60000);
})();
