/* Blood OS - Nova */
(() => {
  'use strict';

  // ---------- Icons (inline SVG, no emoji) ----------
  const svg = (content, size = 20, extra = '') =>
    `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ${extra}>${content}</svg>`;

  const I = {
    explorer: (s=20) => svg('<path d="M3 7h6l2 2h10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/><path d="M3 7V5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2"/>', s),
    folder: (s=20) => svg('<path d="M3 7h6l2 2h10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/>', s),
    settings: (s=20) => svg('<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2.1-1.6-1.5-2.6-2.4 1a7 7 0 0 0-1.7-1l-.3-2.6h-3l-.3 2.6a7 7 0 0 0-1.7 1l-2.4-1-1.5 2.6L5.1 11a7 7 0 0 0 0 2l-2.1 1.6 1.5 2.6 2.4-1c.5.4 1.1.8 1.7 1l.3 2.6h3l.3-2.6c.6-.2 1.2-.6 1.7-1l2.4 1 1.5-2.6L18.9 13c.1-.3.1-.7.1-1z"/>', s),
    terminal: (s=20) => svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3"/><path d="M12 15h5"/>', s),
    powershell: (s=20) => svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3"/><path d="M13 15h4"/>', s),
    notepad: (s=20) => svg('<path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5"/><path d="M9 13h6M9 17h4"/>', s),
    calc: (s=20) => svg('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8"/><path d="M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15v2"/>', s),
    taskmgr: (s=20) => svg('<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-8"/><path d="M22 20v-14"/>', s),
    paint: (s=20) => svg('<path d="M12 2a10 10 0 1 0 0 20c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.5-1.1-.3-.3-.5-.7-.5-1.1 0-.9.7-1.6 1.6-1.6H16a4 4 0 0 0 4-4c0-5.5-4.5-10.6-8-10.6z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="11.5" r="1"/>', s),
    photos: (s=20) => svg('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 16-5.5-5.5L5 21"/>', s),
    clock: (s=20) => svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>', s),
    calendar: (s=20) => svg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', s),
    info: (s=20) => svg('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>', s),
    power: (s=20) => svg('<path d="M12 3v9"/><path d="M19 7a8 8 0 1 1-14 0"/>', s),
    search: (s=20) => svg('<circle cx="11" cy="11" r="6.5"/><path d="m16.5 16.5 3.5 3.5"/>', s),
    wifi: (s=20) => svg('<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M12 20h.01" stroke-width="2"/>', s),
    wifiOff: (s=20) => svg('<path d="M2 2l20 20"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M12 20h.01" stroke-width="2"/><path d="M5 12.55a11 11 0 0 1 5.08-2.9"/>', s),
    volume: (s=20) => svg('<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15 9a5 5 0 0 1 0 6"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>', s),
    volumeMute: (s=20) => svg('<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m16 9 5 5M21 9l-5 5"/>', s),
    battery: (s=20) => svg('<rect x="3" y="7" width="17" height="10" rx="2"/><path d="M22 11v2"/><path d="M7 10v4M10 10v4M13 10v4M16 10v4"/>', s),
    bluetooth: (s=20) => svg('<path d="m7 7 10 10-5 5V2l5 5L7 17"/>', s),
    night: (s=20) => svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>', s),
    focus: (s=20) => svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>', s),
    brightness: (s=20) => svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.22 4.22l1.77 1.77M17.01 17.01l1.77 1.77M2 12h2.5M19.5 12H22M4.22 19.78l1.77-1.77M17.01 6.99l1.77-1.77"/>', s),
    lock: (s=20) => svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/>', s),
    sleep: (s=20) => svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>', s),
    restart: (s=20) => svg('<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>', s),
    shutdown: (s=20) => svg('<path d="M12 3v9"/><path d="M19 7a8 8 0 1 1-14 0"/>', s),
    arrowUp: (s=20) => svg('<path d="m18 15-6-6-6 6"/>', s),
    arrowLeft: (s=20) => svg('<path d="m15 18-6-6 6-6"/>', s),
    arrowRight: (s=20) => svg('<path d="m9 6 6 6-6 6"/>', s),
    home: (s=20) => svg('<path d="m3 10.5 9-7.5 9 7.5"/><path d="M5 9.5V21h14V9.5"/>', s),
    refresh: (s=20) => svg('<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>', s),
    newFolder: (s=20) => svg('<path d="M3 7h6l2 2h10v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/><path d="M12 11v4M10 13h4"/>', s),
    newFile: (s=20) => svg('<path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5"/><path d="M12 12v4M10 14h4"/>', s),
    display: (s=20) => svg('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/>', s),
    personalize: (s=20) => svg('<path d="M12 2a10 10 0 1 0 0 20c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.5-1.1-.3-.3-.5-.7-.5-1.1 0-.9.7-1.6 1.6-1.6H16a4 4 0 0 0 4-4c0-5.5-4.5-10.6-8-10.6z"/>', s),
    trash: (s=20) => svg('<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M7 6l1 14h8l1-14"/>', s),
    rename: (s=20) => svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>', s),
    list: (s=20) => svg('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', s),
    grid: (s=20) => svg('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>', s),
    file: (s=20) => svg('<path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5"/>', s),
    image: (s=20) => svg('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 16-5.5-5.5L5 21"/>', s),
    music: (s=20) => svg('<path d="M9 18V5l12-2v13"/><circle cx="7" cy="18" r="2"/><circle cx="19" cy="16" r="2"/>', s),
    video: (s=20) => svg('<rect x="2" y="4" width="14" height="16" rx="2"/><path d="m16 10 6-4v12l-6-4z"/>', s),
    user: (s=20) => svg('<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/>', s),
    globe: (s=20) => svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>', s),
    shield: (s=20) => svg('<path d="M12 3 20 6v5c0 5.5-3.8 8.7-8 10-4.2-1.3-8-4.5-8-10V6z"/>', s),
    update: (s=20) => svg('<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/><path d="M12 8v4l2 2"/>', s),
    apps: (s=20) => svg('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>', s),
    system: (s=20) => svg('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/>', s),
    network: (s=20) => svg('<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M12 20h.01" stroke-width="2"/>', s),
    storage: (s=20) => svg('<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>', s),
    sound: (s=20) => svg('<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15 9a5 5 0 0 1 0 6"/>', s),
    chevronDown: (s=20) => svg('<path d="m6 9 6 6 6-6"/>', s),
    pencil: (s=20) => svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>', s),
  };

  // ---------- State ----------
  const DEFAULTS = {
    wallpaper: 'assets/dark (1).jpg',
    theme: 'dark',
    accent: '#b83a3a',
    volume: 70,
    brightness: 100,
    wifi: true,
    bluetooth: false,
    nightLight: false,
    focusAssist: false,
    language: 'ru',
    timeFormat: '24',
    showSeconds: false,
    timezone: 'UTC+3',
    region: 'RU',
    deviceName: 'BLOOD-NOVA',
    userName: 'Пользователь',
    taskbarAlign: 'center',
    taskbarSize: 'medium',
    taskbarAutohide: false,
    animations: true,
    transparency: true,
    notifications: true,
    location: false,
    diagnostics: true,
    scale: '100',
    resolution: '1920x1080',
    refreshRate: '60',
    desktopIconSize: 'medium',
    showDesktopIcons: true,
    iconStyle: 'color',
    cornerRadius: 'normal',
  };

  function loadState() {
    try {
      const raw = localStorage.getItem('bloodos.settings');
      if (!raw) return { ...DEFAULTS };
      const s = { ...DEFAULTS, ...JSON.parse(raw) };
      if (typeof s.wallpaper === 'string') s.wallpaper = s.wallpaper.replace(/\.png$/i, '.jpg').replace('dark (1).jpg','dark (1).jpg');
      // migrate old png names
      s.wallpaper = s.wallpaper.replace('dark (1).png','dark (1).jpg').replace('dark (2).png','dark (2).jpg').replace('light (1).png','light (1).jpg').replace('light (2).png','light (2).jpg');
      return s;
    } catch { return { ...DEFAULTS }; }
  }
  function saveState() {
    localStorage.setItem('bloodos.settings', JSON.stringify(S));
  }

  const S = loadState();
  const state = {
    z: 20,
    windows: new Map(),
    activeWindowId: null,
    booted: false,
    recent: [],
    clipboard: '',
    calMonth: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  };

  // ---------- Utilities ----------
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
  const uid = () => 'w' + Math.random().toString(36).slice(2, 9);
  const escapeHtml = (s) => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const clamp = (n,a,b) => Math.max(a, Math.min(b,n));
  const pad2 = (n) => String(n).padStart(2,'0');

  // ---------- i18n (RU/EN, practical subset) ----------
  const STR = {
    ru: {
      startSearch: 'Поиск приложений, файлов и параметров',
      pinned: 'Закреплено',
      recommended: 'Рекомендуемое',
      allApps: 'Все приложения',
      user: 'Пользователь',
      power: 'Питание',
      lock: 'Заблокировать',
      sleep: 'Спящий режим',
      restart: 'Перезагрузка',
      shutdown: 'Завершение работы',
      refresh: 'Обновить',
      newFolder: 'Создать папку',
      newTextFile: 'Создать текстовый файл',
      displaySettings: 'Параметры экрана',
      personalization: 'Персонализация',
      fileExplorer: 'Проводник',
      settings: 'Настройки',
      terminal: 'Терминал',
      powershell: 'PowerShell',
      notepad: 'Блокнот',
      calculator: 'Калькулятор',
      taskManager: 'Диспетчер задач',
      paint: 'Paint',
      photos: 'Фотографии',
      clock: 'Часы',
      calendar: 'Календарь',
      about: 'Сведения о системе',
      recycleBin: 'Корзина',
      welcome: 'Добро пожаловать',
      search: 'Поиск',
      emptyFolder: 'Эта папка пуста.',
      items: 'элементов',
      name: 'Имя',
      type: 'Тип',
      size: 'Размер',
      modified: 'Изменено',
      ready: 'Готово',
    },
    en: {
      startSearch: 'Search apps, files and settings',
      pinned: 'Pinned',
      recommended: 'Recommended',
      allApps: 'All apps',
      user: 'User',
      power: 'Power',
      lock: 'Lock',
      sleep: 'Sleep',
      restart: 'Restart',
      shutdown: 'Shut down',
      refresh: 'Refresh',
      newFolder: 'New folder',
      newTextFile: 'New text file',
      displaySettings: 'Display settings',
      personalization: 'Personalization',
      fileExplorer: 'File Explorer',
      settings: 'Settings',
      terminal: 'Terminal',
      powershell: 'PowerShell',
      notepad: 'Notepad',
      calculator: 'Calculator',
      taskManager: 'Task Manager',
      paint: 'Paint',
      photos: 'Photos',
      clock: 'Clock',
      calendar: 'Calendar',
      about: 'System info',
      recycleBin: 'Recycle Bin',
      welcome: 'Welcome',
      search: 'Search',
      emptyFolder: 'This folder is empty.',
      items: 'items',
      name: 'Name',
      type: 'Type',
      size: 'Size',
      modified: 'Modified',
      ready: 'Ready',
    }
  };
  const t = (key) => (STR[S.language] && STR[S.language][key]) || STR.ru[key] || key;

  // ---------- File system ----------
  function nowDateStr() {
    const d = new Date();
    return `${pad2(d.getDate())}.${pad2(d.getMonth()+1)}.${d.getFullYear()} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  }
  function makeFs() {
    return {
      'C:': { type: 'dir', children: {
        'Users': { type: 'dir', children: {
          'User': { type: 'dir', children: {
            'Desktop': { type: 'dir', children: {
              'Добро пожаловать.txt': { type: 'file', size: 146, modified: nowDateStr(), content: 'Добро пожаловать в Blood OS (Nova).\n\nСистема настроена для работы в тёмной теме.\nОткройте "Параметры" для персонализации.' },
              'Заметки.txt': { type: 'file', size: 58, modified: nowDateStr(), content: 'Задачи:\n- Проверить Проводник\n- Настроить тему\n- Открыть PowerShell' },
            }},
            'Documents': { type: 'dir', children: {
              'Проект.txt': { type: 'file', size: 84, modified: nowDateStr(), content: 'Blood OS Nova\nВерсия: 1.0\nСтатус: активна' },
              'readme.md': { type: 'file', size: 120, modified: nowDateStr(), content: '# Blood OS\n\nСистемные компоненты:\n- Проводник\n- Терминал\n- PowerShell\n- Параметры\n- Диспетчер задач' },
            }},
            'Downloads': { type: 'dir', children: {} },
            'Pictures': { type: 'dir', children: {
              'dark (1).jpg': { type: 'file', size: 204800, modified: nowDateStr(), src: 'assets/dark (1).jpg', content: '[image]' },
              'dark (2).jpg': { type: 'file', size: 204800, modified: nowDateStr(), src: 'assets/dark (2).jpg', content: '[image]' },
              'light (1).jpg': { type: 'file', size: 189000, modified: nowDateStr(), src: 'assets/light (1).jpg', content: '[image]' },
              'light (2).jpg': { type: 'file', size: 177000, modified: nowDateStr(), src: 'assets/light (2).jpg', content: '[image]' },
            }},
            'Music': { type: 'dir', children: {} },
            'Videos': { type: 'dir', children: {} },
          }}
        }},
        'Windows': { type: 'dir', children: {
          'System32': { type: 'dir', children: {
            'drivers': { type: 'dir', children: {} },
            'config.sys': { type: 'file', size: 64, modified: nowDateStr(), content: 'system=bloodos\nversion=1.0' },
          }},
          'win.ini': { type: 'file', size: 24, modified: nowDateStr(), content: '[windows]\ntheme=blood' },
        }},
        '$Recycle.Bin': { type: 'dir', children: {} },
        'Program Files': { type: 'dir', children: {
          'BloodOS': { type: 'dir', children: {
            'version.txt': { type: 'file', size: 12, modified: nowDateStr(), content: '1.0 Nova' },
          }},
        }},
      }},
      'D:': { type: 'dir', children: {
        'Projects': { type: 'dir', children: {
          'novaya os': { type: 'dir', children: {
            'index.html': { type: 'file', size: 9800, modified: nowDateStr(), content: 'Blood OS entry point' },
            'styles.css': { type: 'file', size: 28400, modified: nowDateStr(), content: 'Blood OS styles' },
            'app.js': { type: 'file', size: 59000, modified: nowDateStr(), content: 'Blood OS runtime' },
          }},
        }},
      }},
    };
  }

  const VFS = makeFs();

  function getNode(pathArr) {
    let node = { type: 'dir', children: VFS };
    for (const part of pathArr) {
      if (!node || node.type !== 'dir' || !node.children || !node.children[part]) return null;
      node = node.children[part];
    }
    return node;
  }
  function getParent(pathArr) {
    if (pathArr.length === 0) return null;
    return getNode(pathArr.slice(0, -1));
  }
  function normalizePath(parts) {
    const out = [];
    for (const p of parts) {
      if (!p || p === '.') continue;
      if (p === '..') out.pop();
      else out.push(p);
    }
    return out;
  }
  function pathToString(pathArr) { return pathArr.join('\\'); }
  function parsePath(str, cwd) {
    if (!str) return [...cwd];
    let s = str.trim().replace(/\//g, '\\');
    let parts;
    if (/^[A-Za-z]:/.test(s)) {
      const drive = s.slice(0,2).toUpperCase();
      const rest = s.slice(2).replace(/^\\+/, '');
      parts = [drive, ...rest.split('\\').filter(Boolean)];
    } else if (s.startsWith('\\')) {
      parts = [cwd[0] || 'C:', ...s.replace(/^\\+/, '').split('\\').filter(Boolean)];
    } else {
      parts = [...cwd, ...s.split('\\').filter(Boolean)];
    }
    return normalizePath(parts);
  }

  // ---------- Theme / wallpaper / display ----------
  function applySettingsToDom() {
    document.documentElement.dataset.theme = S.theme === 'light' ? 'light' : 'dark';
    document.documentElement.style.setProperty('--wallpaper', `url('${S.wallpaper}')`);
    document.documentElement.style.setProperty('--accent', S.accent);
    document.documentElement.style.setProperty('--accent-soft', S.accent);
    document.documentElement.style.setProperty('--accent-muted', hexToRgba(S.accent, 0.18));
    document.documentElement.style.setProperty('--accent-border', hexToRgba(S.accent, 0.35));
    // brightness
    const desktop = $('#desktop');
    if (desktop) desktop.style.filter = S.brightness < 100 ? `brightness(${S.brightness / 100})` : '';
    // taskbar alignment
    document.body.dataset.taskbarAlign = S.taskbarAlign || 'center';
    // taskbar size
    const tbSizes = { small: '44px', medium: '52px', large: '60px' };
    document.documentElement.style.setProperty('--taskbar-h', tbSizes[S.taskbarSize] || '52px');
    // autohide
    document.body.classList.toggle('taskbar-autohide', !!S.taskbarAutohide);
    // transparency
    document.documentElement.style.setProperty('--taskbar-alpha', S.transparency ? '0.92' : '1');
    // desktop icons
    const icons = $('#desktop-icons');
    if (icons) icons.style.display = S.showDesktopIcons ? '' : 'none';
    // icon size
    const sizeMap = { small: ['28px','10px','76px'], medium: ['32px','11px','86px'], large: ['40px','12px','96px'] };
    const sz = sizeMap[S.desktopIconSize] || sizeMap.medium;
    document.documentElement.style.setProperty('--desk-icon-size', sz[0]);
    document.documentElement.style.setProperty('--desk-icon-font', sz[1]);
    document.documentElement.style.setProperty('--desk-icon-width', sz[2]);
    // icon style
    document.documentElement.dataset.iconStyle = S.iconStyle || 'color';
    // corners
    const radius = S.cornerRadius === 'sharp' ? '4px' : (S.cornerRadius === 'round' ? '12px' : '8px');
    document.documentElement.style.setProperty('--radius', radius);
    // locale on html
    // animations
    document.documentElement.dataset.animations = S.animations === false ? 'off' : 'on';
    document.documentElement.lang = S.language === 'en' ? 'en' : 'ru';
    syncTray();
    updateClock();
  }

  function hexToRgba(hex, alpha) {
    const h = (hex || '#b83a3a').replace('#','').trim();
    const full = h.length === 3 ? h.split('').map(x=>x+x).join('') : h;
    const n = parseInt(full, 16);
    if (Number.isNaN(n)) return `rgba(184,58,58,${alpha})`;
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function setSetting(key, value) {
    S[key] = value;
    saveState();
    applySettingsToDom();
    // live update open settings windows
    $$('.win[data-app="settings"]').forEach(win => {
      const body = win.querySelector('.win-body');
      // refresh active page if present
      const page = body.dataset.settingsPage;
      if (page) renderSettingsPage(body, page);
    });
  }

  // ---------- Boot ----------
  function boot() {
    applySettingsToDom();
    const bar = $('#boot-bar-fill');
    const status = $('#boot-status');
    const steps = [
      [18, S.language === 'en' ? 'Starting system...' : 'Запуск системы...'],
      [42, S.language === 'en' ? 'Loading services...' : 'Загрузка служб...'],
      [68, S.language === 'en' ? 'Preparing desktop...' : 'Подготовка рабочего стола...'],
      [90, S.language === 'en' ? 'Applying settings...' : 'Применение параметров...'],
      [100, S.language === 'en' ? 'Ready' : 'Готово'],
    ];
    let i = 0;
    const tick = () => {
      if (i >= steps.length) {
        setTimeout(() => { $('#boot-screen').classList.add('fade-out'); state.booted = true; }, 300);
        return;
      }
      const [p, msg] = steps[i++];
      bar.style.width = p + '%';
      status.textContent = msg;
      setTimeout(tick, i === steps.length ? 320 : 280);
    };
    setTimeout(tick, 200);
  }

  // ---------- Clock / calendar ----------
  function getNowParts() {
    const now = new Date();
    // apply timezone offset from S.timezone like "UTC+3"
    const m = String(S.timezone || 'UTC+3').match(/UTC([+-]?\d+(?:\.\d+)?)/i);
    const offsetHours = m ? parseFloat(m[1]) : 3;
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const local = new Date(utc + offsetHours * 3600000);
    return local;
  }

  function formatTime(d, opts = {}) {
    const showSeconds = opts.seconds ?? S.showSeconds;
    const h24 = S.timeFormat !== '12';
    let h = d.getHours();
    const m = pad2(d.getMinutes());
    const s = pad2(d.getSeconds());
    let suffix = '';
    if (!h24) {
      suffix = h >= 12 ? ' PM' : ' AM';
      h = h % 12 || 12;
    }
    const hh = h24 ? pad2(h) : String(h);
    return showSeconds ? `${hh}:${m}:${s}${suffix}` : `${hh}:${m}${suffix}`;
  }

  function formatDateShort(d) {
    return `${pad2(d.getDate())}.${pad2(d.getMonth()+1)}.${d.getFullYear()}`;
  }

  function formatDateLong(d) {
    const locale = S.language === 'en' ? 'en-US' : 'ru-RU';
    return d.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }

  function updateClock() {
    const d = getNowParts();
    const time = formatTime(d, { seconds: !!S.showSeconds });
    const timeSec = formatTime(d, { seconds: true });
    const date = formatDateShort(d);
    const trayTime = $('#tray-time');
    const trayDate = $('#tray-date');
    if (trayTime) trayTime.textContent = time;
    if (trayDate) trayDate.textContent = date;
    const calTime = $('#cal-header-time');
    const calDate = $('#cal-header-date');
    if (calTime) calTime.textContent = timeSec;
    if (calDate) calDate.textContent = formatDateLong(d);
    // lock screen clock if present
    const lockTime = $('#lock-time');
    const lockDate = $('#lock-date');
    if (lockTime) lockTime.textContent = formatTime(d, { seconds: false });
    if (lockDate) lockDate.textContent = formatDateLong(d);
  }

  function monthName(year, month) {
    const d = new Date(year, month, 1);
    const locale = S.language === 'en' ? 'en-US' : 'ru-RU';
    return d.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
  }

  function renderCalendarGrid(container, baseDate, opts = {}) {
    const year = baseDate.getFullYear();
    const month = baseDate.getMonth();
    const today = getNowParts();
    const first = new Date(year, month, 1);
    let startDow = first.getDay(); // 0 Sun
    // make Monday first
    startDow = (startDow + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysPrev = new Date(year, month, 0).getDate();
    const cells = [];
    const dows = S.language === 'en' ? ['Mo','Tu','We','Th','Fr','Sa','Su'] : ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
    dows.forEach(d => cells.push(`<div class="cal-dow">${d}</div>`));
    const total = 42;
    for (let i = 0; i < total; i++) {
      const dayNum = i - startDow + 1;
      let label, cls = opts.cellClass || 'cal-day';
      let outside = false;
      let realYear = year, realMonth = month, realDay = dayNum;
      if (dayNum < 1) { label = daysPrev + dayNum; outside = true; realMonth = month - 1; realDay = label; }
      else if (dayNum > daysInMonth) { label = dayNum - daysInMonth; outside = true; realMonth = month + 1; realDay = label; }
      else { label = dayNum; }
      if (outside) cls += ' outside';
      const isToday = realYear === today.getFullYear() && realMonth === today.getMonth() && realDay === today.getDate();
      if (isToday) cls += ' today';
      if (opts.rich) {
        cells.push(`<div class="cal-app-cell ${outside ? 'outside' : ''} ${isToday ? 'today' : ''}"><span class="cal-app-daynum">${label}</span></div>`);
      } else {
        cells.push(`<div class="${cls}">${label}</div>`);
      }
    }
    container.innerHTML = cells.join('');
  }

  // ---------- Window manager ----------
  function getAppMeta(appId) { return APPS[appId] || null; }

  function openApp(appId, opts = {}) {
    const meta = getAppMeta(appId);
    if (!meta) return null;
    if (meta.singleton !== false && !opts.forceNew) {
      const existing = Array.from(state.windows.entries()).find(([, w]) => w.app === appId);
      if (existing) {
        const [id] = existing;
        if (state.windows.get(id).minimized) restoreWindow(id);
        focusWindow(id);
        // allow refresh of opts (e.g. open settings page)
        if (opts.page && meta.onOpen) meta.onOpen(state.windows.get(id).el, id, opts);
        return id;
      }
    }

    const id = uid();
    const el = document.createElement('div');
    el.className = 'win';
    el.dataset.id = id;
    el.dataset.app = appId;

    const w0 = meta.width || 760;
    const h0 = meta.height || 520;
    const offset = (state.windows.size % 10) * 26;
    const desk = $('#desktop').getBoundingClientRect();
    const left = clamp(70 + offset, 10, Math.max(10, desk.width - w0 - 20));
    const top = clamp(30 + offset, 8, Math.max(8, desk.height - h0 - 20));
    el.style.width = w0 + 'px';
    el.style.height = h0 + 'px';
    el.style.left = left + 'px';
    el.style.top = top + 'px';
    el.style.zIndex = ++state.z;

    const icon = typeof meta.icon === 'function' ? meta.icon(16) : (meta.icon || I.file(16));
    el.innerHTML = `
      <div class="win-titlebar">
        <div class="win-title">
          <span class="win-title-icon">${icon}</span>
          <span class="win-title-text">${escapeHtml(meta.title())}</span>
        </div>
        <div class="win-controls">
          <button class="win-btn minimize" title="Свернуть" aria-label="Свернуть">${svg('<path d="M3 8h10"/>', 16)}</button>
          <button class="win-btn maximize" title="Развернуть" aria-label="Развернуть">${svg('<rect x="3" y="3" width="10" height="10" rx="1.2"/>', 16)}</button>
          <button class="win-btn close" title="Закрыть" aria-label="Закрыть">${svg('<path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5"/>', 16)}</button>
        </div>
      </div>
      <div class="win-body"></div>
      <div class="win-resize"></div>
    `;

    const body = $('.win-body', el);
    body.innerHTML = meta.render(opts);

    $('#windows').appendChild(el);
    state.windows.set(id, { el, app: appId, minimized: false, maximized: false, title: meta.title() });

    $('.win-btn.close', el).addEventListener('click', (e) => { e.stopPropagation(); closeWindow(id); });
    $('.win-btn.minimize', el).addEventListener('click', (e) => { e.stopPropagation(); minimizeWindow(id); });
    $('.win-btn.maximize', el).addEventListener('click', (e) => { e.stopPropagation(); toggleMaximize(id); });
    $('.win-titlebar', el).addEventListener('mousedown', (e) => startDrag(e, id));
    $('.win-titlebar', el).addEventListener('dblclick', (e) => { if (!e.target.closest('.win-btn')) toggleMaximize(id); });
    el.addEventListener('mousedown', () => focusWindow(id));
    $('.win-resize', el).addEventListener('mousedown', (e) => startResize(e, id));

    if (meta.init) meta.init(el, id, opts);
    pushRecent(appId);
    focusWindow(id);
    renderTaskbarApps();
    return id;
  }

  function focusWindow(id) {
    const w = state.windows.get(id);
    if (!w) return;
    state.activeWindowId = id;
    w.el.style.zIndex = ++state.z;
    $$('.win').forEach(win => win.classList.toggle('focused', win.dataset.id === id));
    renderTaskbarApps();
  }

  function closeWindow(id) {
    const w = state.windows.get(id);
    if (!w) return;
    w.el.remove();
    state.windows.delete(id);
    if (state.activeWindowId === id) pickTopWindow();
    renderTaskbarApps();
  }

  function minimizeWindow(id) {
    const w = state.windows.get(id);
    if (!w) return;
    w.minimized = true;
    w.el.classList.add('minimized');
    if (state.activeWindowId === id) pickTopWindow();
    renderTaskbarApps();
  }

  function restoreWindow(id) {
    const w = state.windows.get(id);
    if (!w) return;
    w.minimized = false;
    w.el.classList.remove('minimized');
    focusWindow(id);
  }

  function toggleMaximize(id) {
    const w = state.windows.get(id);
    if (!w) return;
    w.maximized = !w.maximized;
    w.el.classList.toggle('maximized', w.maximized);
    const btn = $('.win-btn.maximize', w.el);
    if (btn) {
      btn.innerHTML = w.maximized
        ? svg('<rect x="5" y="3" width="7" height="7" rx="1"/><path d="M4 6v6h6"/>', 16)
        : svg('<rect x="3" y="3" width="10" height="10" rx="1.2"/>', 16);
    }
  }

  function pickTopWindow() {
    const rest = Array.from(state.windows.entries()).filter(([, x]) => !x.minimized);
    rest.sort((a,b) => Number(b[1].el.style.zIndex) - Number(a[1].el.style.zIndex));
    state.activeWindowId = rest[0] ? rest[0][0] : null;
    $$('.win').forEach(win => win.classList.toggle('focused', win.dataset.id === state.activeWindowId));
  }

  function startDrag(e, id) {
    if (e.button !== 0 || e.target.closest('.win-btn')) return;
    const w = state.windows.get(id);
    if (!w || w.maximized) return;
    focusWindow(id);
    const el = w.el;
    const rect = el.getBoundingClientRect();
    const offX = e.clientX - rect.left;
    const offY = e.clientY - rect.top;
    const desk = $('#desktop').getBoundingClientRect();
    function onMove(ev) {
      el.style.left = clamp(ev.clientX - offX, -rect.width + 140, desk.width - 140) + 'px';
      el.style.top = clamp(ev.clientY - offY, 0, desk.height - 40) + 'px';
    }
    function onUp() {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      document.body.style.userSelect = '';
    }
    document.body.style.userSelect = 'none';
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }

  function startResize(e, id) {
    if (e.button !== 0) return;
    e.preventDefault(); e.stopPropagation();
    const w = state.windows.get(id);
    if (!w || w.maximized) return;
    focusWindow(id);
    const el = w.el;
    const sx = e.clientX, sy = e.clientY, sw = el.offsetWidth, sh = el.offsetHeight;
    function onMove(ev) {
      el.style.width = Math.max(360, sw + (ev.clientX - sx)) + 'px';
      el.style.height = Math.max(260, sh + (ev.clientY - sy)) + 'px';
    }
    function onUp() {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      document.body.style.userSelect = '';
    }
    document.body.style.userSelect = 'none';
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }

  function pushRecent(appId) {
    state.recent = [appId, ...state.recent.filter(x => x !== appId)].slice(0, 8);
    renderRecommended();
  }

  function renderTaskbarApps() {
    const container = $('#taskbar-apps');
    container.innerHTML = '';
    // pinned + running
    const pinned = ['explorer','settings','terminal','powershell','notepad'];
    const running = Array.from(state.windows.values()).map(w => w.app);
    const order = [...pinned];
    running.forEach(a => { if (!order.includes(a)) order.push(a); });
    order.forEach(appId => {
      const meta = getAppMeta(appId);
      if (!meta) return;
      const isRunning = running.includes(appId);
      const isActive = Array.from(state.windows.entries()).some(([id,w]) => w.app === appId && id === state.activeWindowId && !w.minimized);
      if (!isRunning && !pinned.includes(appId)) return;
      const btn = document.createElement('button');
      btn.className = 'taskbar-app' + (isActive ? ' active' : '') + (isRunning && !isActive ? ' minimized-indicator' : '');
      if (!isRunning) btn.style.opacity = '0.9';
      btn.title = meta.title();
      btn.innerHTML = typeof meta.icon === 'function' ? meta.icon(20) : meta.icon;
      btn.addEventListener('click', () => {
        // find window
        const wins = Array.from(state.windows.entries()).filter(([,w]) => w.app === appId);
        if (wins.length === 0) { openApp(appId); return; }
        const [id, w] = wins[wins.length - 1];
        if (w.minimized) restoreWindow(id);
        else if (state.activeWindowId === id) minimizeWindow(id);
        else focusWindow(id);
      });
      container.appendChild(btn);
    });
  }

  function iconForFile(name, node) {
    if (node.type === 'dir') return I.folder;
    const lower = name.toLowerCase();
    if (/\.(png|jpg|jpeg|gif|webp|bmp|svg)$/.test(lower)) return I.image;
    if (/\.(mp3|wav|ogg|flac)$/.test(lower)) return I.music;
    if (/\.(mp4|avi|mkv|mov)$/.test(lower)) return I.video;
    if (/\.(txt|md|log|ini|sys|json|js|ts|html|css|xml)$/.test(lower)) return I.notepad;
    return I.file;
  }
  function fileTypeLabel(name, node) {
    if (node.type === 'dir') return S.language === 'en' ? 'File folder' : 'Папка с файлами';
    const ext = (name.split('.').pop() || '').toLowerCase();
    const map = { txt:'Текстовый документ', md:'Markdown', png:'Изображение PNG', jpg:'Изображение JPEG', jpeg:'Изображение JPEG', mp3:'Аудио', log:'Журнал', sys:'Системный файл', html:'HTML документ', css:'CSS документ', js:'JavaScript файл' };
    return map[ext] || (S.language === 'en' ? 'File' : 'Файл');
  }
  function formatSize(node) {
    if (node.type === 'dir') return '';
    const bytes = node.size || (node.content ? node.content.length : 0) || 0;
    if (bytes < 1024) return bytes + ' Б';
    if (bytes < 1024*1024) return Math.round(bytes/1024) + ' КБ';
    return (bytes/(1024*1024)).toFixed(1) + ' МБ';
  }

  function openFileByNode(name, node, pathArr) {
    const lower = name.toLowerCase();
    if (node.type === 'dir') { openApp('explorer', { path: [...pathArr, name] }); return; }
    if (/\.(png|jpg|jpeg|gif|webp|bmp|svg)$/.test(lower) && node.src) { openApp('photos', { src: node.src, name }); return; }
    openApp('notepad', { content: node.content || '', fileName: name, path: [...pathArr] });
  }

  // ---------- Apps ----------
  const APPS = {};

  // File Explorer
  APPS.explorer = {
    title: () => t('fileExplorer'),
    icon: I.explorer,
    width: 980, height: 620,
    render: () => `
      <div class="explorer-app">
        <div class="explorer-toolbar">
          <button class="explorer-nav-btn ex-back" title="Назад">${I.arrowLeft(16)}</button>
          <button class="explorer-nav-btn ex-up" title="Вверх">${I.arrowUp(16)}</button>
          <button class="explorer-nav-btn ex-home" title="Домой">${I.home(16)}</button>
          <button class="explorer-nav-btn ex-refresh" title="Обновить">${I.refresh(16)}</button>
          <div class="explorer-address">
            <span class="explorer-address-ico">${I.folder(14)}</span>
            <input class="explorer-address-input" value="">
          </div>
          <div class="explorer-search">
            ${I.search(14)}
            <input class="ex-search-input" placeholder="${t('search')}">
          </div>
        </div>
        <div class="explorer-body">
          <div class="explorer-sidebar">
            <div class="explorer-side-group">
              <div class="explorer-side-label">${S.language === 'en' ? 'Quick access' : 'Быстрый доступ'}</div>
              <button class="explorer-side-item" data-nav="C:\\Users\\User\\Desktop"><span class="sico">${I.display(16)}</span><span>${S.language === 'en' ? 'Desktop' : 'Рабочий стол'}</span></button>
              <button class="explorer-side-item" data-nav="C:\\Users\\User\\Documents"><span class="sico">${I.notepad(16)}</span><span>${S.language === 'en' ? 'Documents' : 'Документы'}</span></button>
              <button class="explorer-side-item" data-nav="C:\\Users\\User\\Downloads"><span class="sico">${I.folder(16)}</span><span>${S.language === 'en' ? 'Downloads' : 'Загрузки'}</span></button>
              <button class="explorer-side-item" data-nav="C:\\Users\\User\\Pictures"><span class="sico">${I.image(16)}</span><span>${S.language === 'en' ? 'Pictures' : 'Изображения'}</span></button>
              <button class="explorer-side-item" data-nav="C:\\Users\\User\\Music"><span class="sico">${I.music(16)}</span><span>${S.language === 'en' ? 'Music' : 'Музыка'}</span></button>
              <button class="explorer-side-item" data-nav="C:\\Users\\User\\Videos"><span class="sico">${I.video(16)}</span><span>${S.language === 'en' ? 'Videos' : 'Видео'}</span></button>
            </div>
            <div class="explorer-side-group">
              <div class="explorer-side-label">${S.language === 'en' ? 'This PC' : 'Этот компьютер'}</div>
              <button class="explorer-side-item" data-nav="C:"><span class="sico">${I.storage(16)}</span><span>Локальный диск (C:)</span></button>
              <button class="explorer-side-item" data-nav="D:"><span class="sico">${I.storage(16)}</span><span>Данные (D:)</span></button>
            </div>
          </div>
          <div class="explorer-main">
            <div class="explorer-commandbar">
              <button class="cmd-btn ex-new-folder">${I.newFolder(14)}<span>${S.language === 'en' ? 'New folder' : 'Новая папка'}</span></button>
              <button class="cmd-btn ex-new-file">${I.newFile(14)}<span>${S.language === 'en' ? 'New file' : 'Новый файл'}</span></button>
              <div class="cmd-sep"></div>
              <button class="cmd-btn ex-rename">${I.rename(14)}<span>${S.language === 'en' ? 'Rename' : 'Переименовать'}</span></button>
              <button class="cmd-btn ex-delete">${I.trash(14)}<span>${S.language === 'en' ? 'Delete' : 'Удалить'}</span></button>
              <div class="cmd-sep"></div>
              <button class="cmd-btn ex-view">${I.list(14)}<span class="ex-view-label">${S.language === 'en' ? 'Details' : 'Таблица'}</span></button>
            </div>
            <div class="explorer-content" id="ex-content"></div>
            <div class="explorer-statusbar">
              <span class="ex-status-left">0 ${t('items')}</span>
              <span class="ex-status-right"></span>
            </div>
          </div>
        </div>
      </div>
    `,
    init: (el, _id, opts) => {
      let currentPath = opts.path ? [...opts.path] : ['C:', 'Users', 'User', 'Desktop'];
      let history = [ [...currentPath] ];
      let histIndex = 0;
      let viewMode = 'grid'; // or details
      let selectedName = null;

      const content = $('.explorer-content', el);
      const addr = $('.explorer-address-input', el);
      const statusLeft = $('.ex-status-left', el);
      const statusRight = $('.ex-status-right', el);
      const searchInput = $('.ex-search-input', el);

      function setPath(pathArr, pushHistory = true) {
        currentPath = normalizePath(pathArr);
        if (currentPath.length === 0) currentPath = ['C:'];
        if (pushHistory) {
          history = history.slice(0, histIndex + 1);
          history.push([...currentPath]);
          histIndex = history.length - 1;
        }
        selectedName = null;
        searchInput.value = '';
        render();
      }

      function render() {
        const node = getNode(currentPath);
        addr.value = pathToString(currentPath);
        // sidebar active
        $$('.explorer-side-item', el).forEach(btn => {
          const nav = parsePath(btn.dataset.nav, ['C:']);
          btn.classList.toggle('active', pathToString(nav).toLowerCase() === pathToString(currentPath).toLowerCase());
        });
        content.classList.toggle('details-view', viewMode === 'details');

        if (!node || node.type !== 'dir') {
          content.innerHTML = `<div style="padding:20px;color:var(--text-muted);font-size:13px;">${S.language === 'en' ? 'Folder not found.' : 'Папка не найдена.'}</div>`;
          statusLeft.textContent = `0 ${t('items')}`;
          return;
        }

        const q = searchInput.value.trim().toLowerCase();
        let entries = Object.entries(node.children || {});
        entries.sort((a,b) => {
          if (a[1].type !== b[1].type) return a[1].type === 'dir' ? -1 : 1;
          return a[0].localeCompare(b[0], S.language === 'en' ? 'en' : 'ru');
        });
        if (q) entries = entries.filter(([name]) => name.toLowerCase().includes(q));

        if (entries.length === 0) {
          content.innerHTML = `<div style="padding:24px;color:var(--text-muted);font-size:13px;">${t('emptyFolder')}</div>`;
          statusLeft.textContent = `0 ${t('items')}`;
          statusRight.textContent = '';
          return;
        }

        if (viewMode === 'grid') {
          content.innerHTML = `<div class="file-grid">${entries.map(([name, n]) => `
            <button class="file-tile ${selectedName === name ? 'selected' : ''}" data-name="${escapeHtml(name)}">
              <span class="fico">${iconForFile(name,n)(32)}</span>
              <span class="fname">${escapeHtml(name)}</span>
            </button>`).join('')}</div>`;
        } else {
          content.innerHTML = `
            <table class="details-table">
              <thead><tr>
                <th>${t('name')}</th><th>${t('modified')}</th><th>${t('type')}</th><th>${t('size')}</th>
              </tr></thead>
              <tbody>
                ${entries.map(([name,n]) => `
                  <tr class="file-row ${selectedName === name ? 'selected' : ''}" data-name="${escapeHtml(name)}">
                    <td><div class="details-name"><span class="dico">${iconForFile(name,n)(16)}</span><span>${escapeHtml(name)}</span></div></td>
                    <td style="color:var(--text-muted)">${escapeHtml(n.modified || '')}</td>
                    <td style="color:var(--text-muted)">${escapeHtml(fileTypeLabel(name,n))}</td>
                    <td style="color:var(--text-muted)">${escapeHtml(formatSize(n))}</td>
                  </tr>`).join('')}
              </tbody>
            </table>`;
        }

        $$('.file-tile, .file-row', content).forEach(item => {
          item.addEventListener('click', () => {
            selectedName = item.dataset.name;
            $$('.file-tile, .file-row', content).forEach(x => x.classList.toggle('selected', x.dataset.name === selectedName));
            statusRight.textContent = selectedName ? `${S.language === 'en' ? 'Selected' : 'Выбрано'}: ${selectedName}` : '';
          });
          item.addEventListener('dblclick', () => {
            const name = item.dataset.name;
            const node2 = getNode(currentPath);
            if (!node2 || !node2.children[name]) return;
            openFileByNode(name, node2.children[name], currentPath);
          });
        });

        statusLeft.textContent = `${entries.length} ${t('items')}`;
        if (!selectedName) statusRight.textContent = pathToString(currentPath);
      }

      // Navigation
      $('.ex-back', el).addEventListener('click', () => { if (histIndex > 0) { histIndex--; currentPath = [...history[histIndex]]; render(); } });
      $('.ex-up', el).addEventListener('click', () => { if (currentPath.length > 1) setPath(currentPath.slice(0, -1)); });
      $('.ex-home', el).addEventListener('click', () => setPath(['C:', 'Users', 'User', 'Desktop']));
      $('.ex-refresh', el).addEventListener('click', () => render());
      addr.addEventListener('keydown', (e) => { if (e.key === 'Enter') setPath(parsePath(addr.value, currentPath)); });
      searchInput.addEventListener('input', render);

      $$('.explorer-side-item', el).forEach(btn => btn.addEventListener('click', () => setPath(parsePath(btn.dataset.nav, ['C:']))));

      // Commands
      $('.ex-new-folder', el).addEventListener('click', () => {
        const dir = getNode(currentPath);
        if (!dir || dir.type !== 'dir') return;
        let base = S.language === 'en' ? 'New folder' : 'Новая папка';
        let name = base, n = 2;
        while (dir.children[name]) name = `${base} (${n++})`;
        dir.children[name] = { type: 'dir', children: {}, modified: nowDateStr() };
        selectedName = name;
        render();
      });
      $('.ex-new-file', el).addEventListener('click', () => {
        const dir = getNode(currentPath);
        if (!dir || dir.type !== 'dir') return;
        let base = S.language === 'en' ? 'New file.txt' : 'Новый файл.txt';
        let name = base, n = 2;
        while (dir.children[name]) name = (S.language === 'en' ? 'New file' : 'Новый файл') + ` (${n++}).txt`;
        dir.children[name] = { type: 'file', content: '', size: 0, modified: nowDateStr() };
        selectedName = name;
        render();
      });
      $('.ex-rename', el).addEventListener('click', () => {
        if (!selectedName) return;
        const dir = getNode(currentPath);
        if (!dir || !dir.children[selectedName]) return;
        const next = prompt(S.language === 'en' ? 'New name:' : 'Новое имя:', selectedName);
        if (!next || next === selectedName || dir.children[next]) return;
        dir.children[next] = dir.children[selectedName];
        delete dir.children[selectedName];
        selectedName = next;
        render();
      });
      $('.ex-delete', el).addEventListener('click', () => {
        if (!selectedName) return;
        const dir = getNode(currentPath);
        if (!dir || !dir.children[selectedName]) return;
        const ok = confirm((S.language === 'en' ? 'Move "' : 'Переместить "') + selectedName + (S.language === 'en' ? '" to Recycle Bin?' : '" в корзину?'));
        if (!ok) return;
        const bin = getNode(['C:','$Recycle.Bin']);
        if (bin && bin.children) {
          const node = dir.children[selectedName];
          node._origPath = [...currentPath, selectedName];
          let name = selectedName;
          if (bin.children[name]) name = Date.now() + '_' + name;
          bin.children[name] = node;
        }
        delete dir.children[selectedName];
        selectedName = null;
        render();
      });
      $('.ex-view', el).addEventListener('click', () => {
        viewMode = viewMode === 'grid' ? 'details' : 'grid';
        $('.ex-view-label', el).textContent = viewMode === 'grid' ? (S.language === 'en' ? 'Details' : 'Таблица') : (S.language === 'en' ? 'Icons' : 'Значки');
        render();
      });

      render();
    }
  };


  // Recycle Bin
  APPS.trash = {
    title: () => t('recycleBin'),
    icon: I.trash,
    width: 760, height: 480,
    render: () => `
      <div class="explorer-app">
        <div class="explorer-toolbar">
          <div class="explorer-toolbar-left">
            <button class="explorer-nav-btn trash-refresh" title="Обновить">${I.refresh ? I.refresh(16) : '↻'}</button>
          </div>
          <div class="explorer-address" style="flex:1;">
            <span class="addr-icon">${I.trash(14)}</span>
            <span class="addr-text">C:\\$Recycle.Bin</span>
          </div>
          <div class="explorer-toolbar-right">
            <button class="cmd-btn trash-empty">${I.trash(14)}<span>${S.language === 'en' ? 'Empty Recycle Bin' : 'Очистить корзину'}</span></button>
          </div>
        </div>
        <div class="explorer-body" style="grid-template-columns:1fr;">
          <div class="explorer-main">
            <div class="explorer-status">
              <span class="trash-count">0</span>
            </div>
            <div class="file-view grid trash-view"></div>
          </div>
        </div>
      </div>
    `,
    init: (el, id) => {
      function render() {
        const bin = getNode(['C:','$Recycle.Bin']);
        const entries = Object.entries((bin && bin.children) || {});
        const view = $('.trash-view', el);
        $('.trash-count', el).textContent = entries.length + (S.language === 'en' ? ' items' : ' объектов');
        if (!entries.length) {
          view.innerHTML = `<div class="empty-state" style="padding:40px;text-align:center;color:var(--text-muted);">${S.language==='en'?'Recycle Bin is empty':'Корзина пуста'}</div>`;
          return;
        }
        view.innerHTML = entries.map(([name,node]) => `
          <button class="file-item" data-name="${escapeHtml(name)}">
            <span class="file-icon">${node.type==='dir'?I.folder(34):I.file(34)}</span>
            <span class="file-name">${escapeHtml(name)}</span>
            <span class="file-meta">${escapeHtml(node._origPath ? node._origPath.join('\\') : '')}</span>
          </button>`).join('');
        $$('.file-item', view).forEach(item => {
          item.addEventListener('dblclick', () => {
            // restore
            const name = item.dataset.name;
            const bin = getNode(['C:','$Recycle.Bin']);
            if (!bin || !bin.children[name]) return;
            const node = bin.children[name];
            const dest = node._origPath ? getNode(node._origPath.slice(0,-1)) : getNode(['C:','Users','User','Desktop']);
            const leaf = node._origPath ? node._origPath[node._origPath.length-1] : name;
            if (dest && dest.children) {
              let final = leaf;
              if (dest.children[final]) final = leaf.replace(/(\.[^.]+)?$/, '_restored$1');
              const copy = Object.assign({}, node); delete copy._origPath;
              dest.children[final] = copy;
              delete bin.children[name];
              render();
            }
          });
          item.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            const name = item.dataset.name;
            const menu = showContextMenu(e.clientX, e.clientY, [
              { label: S.language==='en'?'Restore':'Восстановить', action: () => { const bin=getNode(['C:','$Recycle.Bin']); const node=bin&&bin.children[name]; if(!node) return; const dest=node._origPath?getNode(node._origPath.slice(0,-1)):getNode(['C:','Users','User','Desktop']); const leaf=node._origPath?node._origPath[node._origPath.length-1]:name; if(dest&&dest.children){ let final=leaf; if(dest.children[final]) final=leaf.replace(/(\.[^.]+)?$/, '_restored$1'); const copy=Object.assign({},node); delete copy._origPath; dest.children[final]=copy; delete bin.children[name]; render(); } } },
              { label: S.language==='en'?'Delete permanently':'Удалить навсегда', danger:true, action: () => { const bin=getNode(['C:','$Recycle.Bin']); if(bin&&bin.children[name]) { delete bin.children[name]; render(); } } },
            ]);
          });
        });
      }
      $('.trash-refresh', el).addEventListener('click', render);
      $('.trash-empty', el).addEventListener('click', () => {
        const bin = getNode(['C:','$Recycle.Bin']);
        if (bin) { bin.children = {}; render(); }
      });
      render();
    }
  };
  // Notepad
  APPS.notepad = {
    title: () => t('notepad'),
    icon: I.notepad,
    width: 760, height: 520,
    singleton: false,
    render: (opts) => `
      <div class="notepad-app">
        <div class="notepad-menubar">
          <button class="notepad-menu-btn" data-np="new">${S.language === 'en' ? 'New' : 'Новый'}</button>
          <button class="notepad-menu-btn" data-np="open">${S.language === 'en' ? 'Open' : 'Открыть'}</button>
          <button class="notepad-menu-btn" data-np="save">${S.language === 'en' ? 'Save' : 'Сохранить'}</button>
          <button class="notepad-menu-btn" data-np="saveas">${S.language === 'en' ? 'Save as' : 'Сохранить как'}</button>
          <div class="cmd-sep"></div>
          <button class="notepad-menu-btn" data-np="cut">${S.language === 'en' ? 'Cut' : 'Вырезать'}</button>
          <button class="notepad-menu-btn" data-np="copy">${S.language === 'en' ? 'Copy' : 'Копировать'}</button>
          <button class="notepad-menu-btn" data-np="paste">${S.language === 'en' ? 'Paste' : 'Вставить'}</button>
          <button class="notepad-menu-btn" data-np="selectall">${S.language === 'en' ? 'Select all' : 'Выделить всё'}</button>
        </div>
        <div class="np-open-panel hidden" style="padding:10px 12px;border-bottom:1px solid var(--border);background:var(--surface);display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;gap:8px;align-items:center;">
            <span style="font-size:12px;color:var(--text-muted);white-space:nowrap;">${S.language === 'en' ? 'Path' : 'Путь'}</span>
            <input class="text-input np-open-path" style="height:30px;" value="C:\\Users\\User\\Desktop">
            <button class="btn np-open-browse">${S.language === 'en' ? 'Show' : 'Показать'}</button>
            <button class="btn np-open-cancel">${S.language === 'en' ? 'Cancel' : 'Отмена'}</button>
          </div>
          <div class="np-open-list" style="max-height:160px;overflow:auto;border:1px solid var(--border);border-radius:6px;background:rgba(0,0,0,0.12);"></div>
        </div>
        <textarea class="notepad-area" spellcheck="false" placeholder="${S.language === 'en' ? 'Start typing...' : 'Начните ввод...'}">${escapeHtml(opts.content || '')}</textarea>
        <div class="notepad-statusbar">
          <span class="np-name">${escapeHtml(opts.fileName || (S.language === 'en' ? 'Untitled' : 'Без имени'))}</span>
          <span class="np-pos">Ln 1, Col 1</span>
        </div>
      </div>
    `,
    init: (el, _id, opts) => {
      const area = $('.notepad-area', el);
      const pos = $('.np-pos', el);
      const nameEl = $('.np-name', el);
      const openPanel = $('.np-open-panel', el);
      const openPath = $('.np-open-path', el);
      const openList = $('.np-open-list', el);
      let fileName = opts.fileName || (S.language === 'en' ? 'Untitled' : 'Без имени');
      let dirPath = opts.path || ['C:', 'Users', 'User', 'Desktop'];
      let saved = area.value;

      function updatePos() {
        const v = area.value;
        const idx = area.selectionStart || 0;
        const before = v.slice(0, idx);
        const ln = before.split('\n').length;
        const col = before.length - before.lastIndexOf('\n');
        pos.textContent = `Ln ${ln}, Col ${col}`;
        nameEl.textContent = fileName + (v !== saved ? ' *' : '');
      }
      area.addEventListener('input', updatePos);
      area.addEventListener('click', updatePos);
      area.addEventListener('keyup', updatePos);
      updatePos();

      function showOpenPanel() {
        openPanel.classList.remove('hidden');
        openPath.value = pathToString(dirPath);
        renderOpenList();
      }
      function hideOpenPanel() { openPanel.classList.add('hidden'); }
      function renderOpenList() {
        const p = parsePath(openPath.value, dirPath);
        const node = getNode(p);
        if (!node || node.type !== 'dir') {
          openList.innerHTML = `<div style="padding:10px;font-size:12px;color:var(--text-muted);">${S.language==='en'?'Folder not found':'Папка не найдена'}</div>`;
          return;
        }
        const entries = Object.entries(node.children || {}).sort((a,b)=>{
          if (a[1].type!==b[1].type) return a[1].type==='dir'?-1:1;
          return a[0].localeCompare(b[0],'ru');
        });
        if (entries.length === 0) {
          openList.innerHTML = `<div style="padding:10px;font-size:12px;color:var(--text-muted);">${S.language==='en'?'No files':'Нет файлов'}</div>`;
          return;
        }
        openList.innerHTML = entries.map(([name,n]) => `
          <button class="np-open-item" data-open-name="${escapeHtml(name)}" data-open-type="${n.type}" style="display:flex;gap:10px;align-items:center;width:100%;padding:8px 10px;text-align:left;border-bottom:1px solid var(--border);font-size:12px;color:var(--text);">
            <span style="color:#c48a8a;display:flex;">${(n.type==='dir'?I.folder(14):I.notepad(14))}</span>
            <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(name)}</span>
            <span style="color:var(--text-muted);font-size:11px;">${n.type==='dir' ? (S.language==='en'?'Folder':'Папка') : escapeHtml(formatSize(n))}</span>
          </button>`).join('');
        $$('.np-open-item', openList).forEach(btn => btn.addEventListener('click', () => {
          const name = btn.dataset.openName;
          const type = btn.dataset.openType;
          const base = parsePath(openPath.value, dirPath);
          if (type === 'dir') {
            openPath.value = pathToString([...base, name]);
            renderOpenList();
            return;
          }
          const dir = getNode(base);
          if (!dir || !dir.children[name]) return;
          const node = dir.children[name];
          dirPath = base;
          fileName = name;
          area.value = node.content || '';
          saved = area.value;
          updatePos();
          hideOpenPanel();
        }));
      }

      $('.np-open-browse', el).addEventListener('click', renderOpenList);
      $('.np-open-cancel', el).addEventListener('click', hideOpenPanel);
      openPath.addEventListener('keydown', (e) => { if (e.key === 'Enter') renderOpenList(); });

      el.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-np]');
        if (!b) return;
        const a = b.dataset.np;
        if (a === 'new') { area.value = ''; fileName = S.language === 'en' ? 'Untitled' : 'Без имени'; saved = ''; updatePos(); hideOpenPanel(); }
        if (a === 'open') { showOpenPanel(); }
        if (a === 'save') { saveFile(); }
        if (a === 'saveas') { saveFile(true); }
        if (a === 'cut') document.execCommand('cut');
        if (a === 'copy') document.execCommand('copy');
        if (a === 'paste') { try { const t2 = await navigator.clipboard.readText(); document.execCommand('insertText', false, t2); } catch { document.execCommand('paste'); } updatePos(); }
        if (a === 'selectall') { area.focus(); area.select(); updatePos(); }
      });

      function saveFile(forceAsk) {
        let name = fileName;
        if (forceAsk || name === (S.language === 'en' ? 'Untitled' : 'Без имени')) {
          const asked = prompt(S.language === 'en' ? 'File name:' : 'Имя файла:', name.endsWith('.txt') ? name : name + '.txt');
          if (!asked) return;
          name = asked;
        }
        const dir = getNode(dirPath);
        if (dir && dir.type === 'dir') {
          dir.children[name] = { type: 'file', content: area.value, size: area.value.length, modified: nowDateStr() };
          fileName = name;
          saved = area.value;
          updatePos();
        }
      }
    }
  };

  // Calculator
  APPS.calc = {
    title: () => t('calculator'),
    icon: I.calc,
    width: 360, height: 520,
    render: () => `
      <div class="calc-app">
        <div class="calc-display">
          <div class="calc-expr" id="calc-expr"></div>
          <div class="calc-value" id="calc-value">0</div>
        </div>
        <div class="calc-grid">
          <button class="calc-btn fn" data-k="CE">CE</button>
          <button class="calc-btn fn" data-k="C">C</button>
          <button class="calc-btn fn" data-k="back">DEL</button>
          <button class="calc-btn op" data-k="/">/</button>
          <button class="calc-btn" data-k="7">7</button>
          <button class="calc-btn" data-k="8">8</button>
          <button class="calc-btn" data-k="9">9</button>
          <button class="calc-btn op" data-k="*">*</button>
          <button class="calc-btn" data-k="4">4</button>
          <button class="calc-btn" data-k="5">5</button>
          <button class="calc-btn" data-k="6">6</button>
          <button class="calc-btn op" data-k="-">-</button>
          <button class="calc-btn" data-k="1">1</button>
          <button class="calc-btn" data-k="2">2</button>
          <button class="calc-btn" data-k="3">3</button>
          <button class="calc-btn op" data-k="+">+</button>
          <button class="calc-btn fn" data-k="sign">+/-</button>
          <button class="calc-btn" data-k="0">0</button>
          <button class="calc-btn" data-k=".">.</button>
          <button class="calc-btn eq" data-k="=">=</button>
        </div>
      </div>
    `,
    init: (el) => {
      const exprEl = $('.calc-expr', el);
      const valEl = $('.calc-value', el);
      let cur = '0', expr = '', justEval = false;
      const render = () => { exprEl.textContent = expr; valEl.textContent = cur; };
      const inputDigit = (d) => { if (justEval) { cur='0'; expr=''; justEval=false; } if (cur==='0') cur=d; else if (cur.replace('-','').length<16) cur+=d; render(); };
      const inputDot = () => { if (justEval) { cur='0'; expr=''; justEval=false; } if (!cur.includes('.')) cur+='.'; render(); };
      const inputOp = (op) => {
        if (justEval) { expr=''; justEval=false; }
        if (expr && /[+\-*/] $/.test(expr) && (cur==='0' || cur==='')) { expr = expr.slice(0,-2) + op + ' '; render(); return; }
        expr = expr + cur + ' ' + op + ' '; cur='0'; render();
      };
      const evalNow = () => {
        let full = (expr + cur).replace(/\s*[+\-*/]\s*$/, '');
        if (!full.trim()) return;
        try {
          if (!/^[0-9+\-*/().\s]+$/.test(full)) throw 0;
          const res = Function('"use strict";return ('+full+')')();
          const n = Math.round(res * 1e12) / 1e12;
          expr = full + ' ='; cur = String(n); justEval = true; render();
        } catch { cur = 'Ошибка'; justEval = true; render(); }
      };
      el.addEventListener('click', (e) => {
        const b = e.target.closest('[data-k]'); if (!b) return;
        const k = b.dataset.k;
        if (/\d/.test(k)) inputDigit(k);
        else if (k==='.') inputDot();
        else if (['+','-','*','/'].includes(k)) inputOp(k);
        else if (k==='=') evalNow();
        else if (k==='C') { cur='0'; expr=''; justEval=false; render(); }
        else if (k==='CE') { cur='0'; justEval=false; render(); }
        else if (k==='back') { if (justEval) return; cur = cur.length>1 ? cur.slice(0,-1) : '0'; if (cur==='-') cur='0'; render(); }
        else if (k==='sign') { if (cur!=='0') cur = cur.startsWith('-') ? cur.slice(1) : '-' + cur; render(); }
      });
    }
  };

  // Photos
  APPS.photos = {
    title: () => t('photos'),
    icon: I.photos,
    width: 860, height: 600,
    singleton: false,
    render: (opts) => `
      <div class="photos-app">
        <div class="photos-stage">
          ${opts.src ? `<img src="${escapeHtml(opts.src)}" alt="${escapeHtml(opts.name || '')}">` : `<div class="photos-empty">${S.language === 'en' ? 'No image selected.' : 'Изображение не выбрано.'}</div>`}
        </div>
        <div class="photos-bar">
          <span style="font-size:12px;color:var(--text-muted);">${escapeHtml(opts.name || '')}</span>
        </div>
      </div>
    `,
    init: () => {}
  };

  // Paint
  APPS.paint = {
    title: () => t('paint'),
    icon: I.paint,
    width: 900, height: 620,
    render: () => `
      <div class="paint-app">
        <div class="paint-toolbar">
          <button class="paint-tool active" data-tool="pen" title="Кисть">${I.pencil(16)}</button>
          <button class="paint-tool" data-tool="eraser" title="Ластик">${svg('<path d="M20 20H7L3 16a1 1 0 0 1 0-1.4l9.9-9.9a1 1 0 0 1 1.4 0l6.4 6.4a1 1 0 0 1 0 1.4L13 20"/>',16)}</button>
          <div class="cmd-sep"></div>
          <div class="paint-colors">
            ${['#1a1a1a','#ffffff','#b83a3a','#d46a3a','#d4b43a','#4a9a5a','#3a7ad4','#7a4ad4'].map((c,i)=>`<button class="paint-color ${i===0?'active':''}" data-color="${c}" style="background:${c}"></button>`).join('')}
          </div>
          <div class="cmd-sep"></div>
          <label style="font-size:11px;color:var(--text-muted);">Размер</label>
          <input type="range" class="paint-size" min="1" max="24" value="3">
          <div class="cmd-sep"></div>
          <button class="cmd-btn paint-clear">${S.language === 'en' ? 'Clear' : 'Очистить'}</button>
        </div>
        <div class="paint-canvas-wrap">
          <canvas id="paint-canvas" width="900" height="520"></canvas>
        </div>
      </div>
    `,
    init: (el) => {
      const canvas = $('#paint-canvas', el);
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0,0,canvas.width,canvas.height);
      let drawing = false, tool = 'pen', color = '#1a1a1a', size = 3;
      let last = null;

      function pos(e) {
        const r = canvas.getBoundingClientRect();
        return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
      }
      function drawLine(a,b) {
        ctx.save();
        ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color;
        ctx.lineWidth = size;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
        ctx.restore();
      }
      canvas.addEventListener('mousedown', (e) => { drawing = true; last = pos(e); drawLine(last, last); });
      window.addEventListener('mousemove', (e) => { if (!drawing) return; const p = pos(e); drawLine(last, p); last = p; });
      window.addEventListener('mouseup', () => { drawing = false; last = null; });

      $$('.paint-tool', el).forEach(btn => btn.addEventListener('click', () => {
        $$('.paint-tool', el).forEach(x => x.classList.remove('active'));
        btn.classList.add('active');
        tool = btn.dataset.tool;
      }));
      $$('.paint-color', el).forEach(btn => btn.addEventListener('click', () => {
        $$('.paint-color', el).forEach(x => x.classList.remove('active'));
        btn.classList.add('active');
        color = btn.dataset.color;
      }));
      $('.paint-size', el).addEventListener('input', (e) => { size = Number(e.target.value); });
      $('.paint-clear', el).addEventListener('click', () => { ctx.fillStyle='#fff'; ctx.fillRect(0,0,canvas.width,canvas.height); });
    }
  };

  // Task Manager
  APPS.taskmgr = {
    title: () => t('taskManager'),
    icon: I.taskmgr,
    width: 860, height: 560,
    render: () => `
      <div class="taskmgr-app">
        <div class="taskmgr-header">
          <h2 class="taskmgr-title">${t('taskManager')}</h2>
          <div class="taskmgr-tabs">
            <button class="taskmgr-tab active" data-tm="processes">${S.language === 'en' ? 'Processes' : 'Процессы'}</button>
            <button class="taskmgr-tab" data-tm="performance">${S.language === 'en' ? 'Performance' : 'Производительность'}</button>
          </div>
        </div>
        <div class="taskmgr-body" id="tm-body"></div>
        <div class="taskmgr-footer">
          <span id="tm-summary"></span>
          <button class="btn danger" id="tm-end">${S.language === 'en' ? 'End task' : 'Снять задачу'}</button>
        </div>
      </div>
    `,
    init: (el) => {
      let tab = 'processes';
      let selectedPid = null;
      const body = $('#tm-body', el);
      const summary = $('#tm-summary', el);

      function getProcesses() {
        const base = [
          { pid: 4, name: 'System', app: null, cpu: 0.2, mem: 24, icon: I.system },
          { pid: 128, name: 'Blood OS Shell', app: null, cpu: 0.4, mem: 48, icon: I.info },
          { pid: 312, name: 'Desktop Window Manager', app: null, cpu: 0.8, mem: 64, icon: I.display },
        ];
        const wins = Array.from(state.windows.entries()).map(([id, w], idx) => {
          const meta = getAppMeta(w.app);
          return { pid: 1000 + idx, name: meta ? meta.title() : w.app, app: id, cpu: +(Math.random()*2+0.2).toFixed(1), mem: Math.floor(Math.random()*120+40), icon: meta ? meta.icon : I.file };
        });
        return [...base, ...wins];
      }

      function render() {
        if (tab === 'performance') {
          const procs = getProcesses();
          const cpu = Math.min(60, (procs.reduce((a,p)=>a+p.cpu,0)*6)).toFixed(0);
          const mem = procs.reduce((a,p)=>a+p.mem,0);
          body.innerHTML = `
            <div style="padding:24px;display:grid;gap:16px;max-width:720px;">
              <div class="settings-card" style="padding:18px;">
                <div style="font-size:13px;color:var(--text-muted);margin-bottom:8px;">CPU</div>
                <div style="font-size:28px;font-weight:500;">${cpu}%</div>
                <div class="storage-bar" style="margin-top:12px;"><div class="storage-bar-fill" style="width:${cpu}%;"></div></div>
              </div>
              <div class="settings-card" style="padding:18px;">
                <div style="font-size:13px;color:var(--text-muted);margin-bottom:8px;">${S.language === 'en' ? 'Memory' : 'Память'}</div>
                <div style="font-size:28px;font-weight:500;">${(mem/1024).toFixed(1)} ГБ / 8.0 ГБ</div>
                <div class="storage-bar" style="margin-top:12px;"><div class="storage-bar-fill" style="width:${Math.min(100,(mem/8192)*100).toFixed(1)}%;"></div></div>
              </div>
            </div>`;
          summary.textContent = `${S.language === 'en' ? 'Processes' : 'Процессов'}: ${procs.length}`;
          return;
        }
        const procs = getProcesses();
        body.innerHTML = `
          <table class="task-table">
            <thead><tr><th>${S.language === 'en' ? 'Name' : 'Имя'}</th><th>PID</th><th>CPU</th><th>${S.language === 'en' ? 'Memory' : 'Память'}</th></tr></thead>
            <tbody>
              ${procs.map(p => `
                <tr data-pid="${p.pid}" data-app="${p.app || ''}" class="${selectedPid===p.pid?'selected':''}">
                  <td><div class="task-name"><span class="tico">${p.icon(16)}</span><span>${escapeHtml(p.name)}</span></div></td>
                  <td style="color:var(--text-muted)">${p.pid}</td>
                  <td style="color:var(--text-muted)">${p.cpu}%</td>
                  <td style="color:var(--text-muted)">${p.mem} МБ</td>
                </tr>`).join('')}
            </tbody>
          </table>`;
        $$('.task-table tbody tr', body).forEach(tr => tr.addEventListener('click', () => {
          selectedPid = Number(tr.dataset.pid);
          $$('.task-table tbody tr', body).forEach(x => x.classList.toggle('selected', Number(x.dataset.pid) === selectedPid));
          $$('.task-table tbody tr', body).forEach(x => { x.style.background = Number(x.dataset.pid)===selectedPid ? 'var(--surface-active)' : ''; });
        }));
        summary.textContent = `${S.language === 'en' ? 'Processes' : 'Процессов'}: ${procs.length}`;
      }

      $$('.taskmgr-tab', el).forEach(btn => btn.addEventListener('click', () => {
        tab = btn.dataset.tm;
        $$('.taskmgr-tab', el).forEach(x => x.classList.toggle('active', x === btn));
        render();
      }));
      $('#tm-end', el).addEventListener('click', () => {
        const row = $(`.task-table tr[data-pid="${selectedPid}"]`, body);
        if (!row) return;
        const appId = row.dataset.app;
        if (appId && state.windows.has(appId)) closeWindow(appId);
        selectedPid = null;
        render();
      });

      render();
      const timer = setInterval(() => { if (!el.isConnected) { clearInterval(timer); return; } if (tab==='processes') render(); }, 3000);
    }
  };

  // Clock
  APPS.clock = {
    title: () => t('clock'),
    icon: I.clock,
    width: 720, height: 460,
    render: () => `
      <div class="clock-app">
        <div class="clock-side">
          <button class="clock-side-btn active" data-clocktab="clock">${S.language === 'en' ? 'Clock' : 'Часы'}</button>
          <button class="clock-side-btn" data-clocktab="stopwatch">${S.language === 'en' ? 'Stopwatch' : 'Секундомер'}</button>
        </div>
        <div class="clock-main" id="clock-main"></div>
      </div>
    `,
    init: (el) => {
      let tab = 'clock';
      let swRunning = false, swStart = 0, swElapsed = 0, swTimer = null;
      const main = $('#clock-main', el);

      function fmtSw(ms) {
        const total = Math.floor(ms/1000);
        const h = Math.floor(total/3600);
        const m = Math.floor((total%3600)/60);
        const s = total%60;
        const cs = Math.floor((ms%1000)/10);
        return `${pad2(h)}:${pad2(m)}:${pad2(s)}.${pad2(cs)}`;
      }

      function render() {
        if (tab === 'clock') {
          const d = getNowParts();
          main.innerHTML = `
            <div class="clock-big">${formatTime(d,{seconds:true})}</div>
            <div class="clock-big-date">${formatDateLong(d)}</div>
            <div class="clock-tz">${S.language === 'en' ? 'Time zone' : 'Часовой пояс'}: ${escapeHtml(S.timezone)} (${escapeHtml(S.region)})</div>
          `;
        } else {
          const ms = swElapsed + (swRunning ? (Date.now() - swStart) : 0);
          main.innerHTML = `
            <div class="stopwatch-time">${fmtSw(ms)}</div>
            <div class="stopwatch-actions">
              <button class="btn primary" id="sw-toggle">${swRunning ? (S.language === 'en' ? 'Pause' : 'Пауза') : (S.language === 'en' ? 'Start' : 'Старт')}</button>
              <button class="btn" id="sw-reset">${S.language === 'en' ? 'Reset' : 'Сброс'}</button>
            </div>
          `;
          $('#sw-toggle', main).addEventListener('click', () => {
            if (swRunning) { swElapsed += Date.now() - swStart; swRunning = false; clearInterval(swTimer); swTimer=null; }
            else { swStart = Date.now(); swRunning = true; swTimer = setInterval(render, 60); }
            render();
          });
          $('#sw-reset', main).addEventListener('click', () => { swRunning=false; swElapsed=0; clearInterval(swTimer); swTimer=null; render(); });
        }
      }

      $$('.clock-side-btn', el).forEach(btn => btn.addEventListener('click', () => {
        tab = btn.dataset.clocktab;
        $$('.clock-side-btn', el).forEach(x=>x.classList.toggle('active', x===btn));
        render();
      }));

      render();
      const timer = setInterval(() => { if (!el.isConnected) { clearInterval(timer); clearInterval(swTimer); return; } if (tab==='clock') render(); }, 1000);
    }
  };

  // Calendar
  APPS.calendar = {
    title: () => t('calendar'),
    icon: I.calendar,
    width: 860, height: 620,
    render: () => `<div class="calendar-app" id="cal-app-root"></div>`,
    init: (el) => {
      let base = new Date(getNowParts().getFullYear(), getNowParts().getMonth(), 1);
      const root = $('#cal-app-root', el);
      function render() {
        root.innerHTML = `
          <div class="calendar-app-header">
            <div class="calendar-app-title">${monthName(base.getFullYear(), base.getMonth())}</div>
            <div style="display:flex;gap:6px;">
              <button class="btn" id="cal-app-prev">${S.language === 'en' ? 'Previous' : 'Назад'}</button>
              <button class="btn" id="cal-app-today">${S.language === 'en' ? 'Today' : 'Сегодня'}</button>
              <button class="btn" id="cal-app-next">${S.language === 'en' ? 'Next' : 'Вперёд'}</button>
            </div>
          </div>
          <div class="cal-app-grid" id="cal-app-grid"></div>
        `;
        renderCalendarGrid($('#cal-app-grid', root), base, { rich: true, cellClass: 'cal-day' });
        $('#cal-app-prev', root).addEventListener('click', () => { base = new Date(base.getFullYear(), base.getMonth()-1, 1); render(); });
        $('#cal-app-next', root).addEventListener('click', () => { base = new Date(base.getFullYear(), base.getMonth()+1, 1); render(); });
        $('#cal-app-today', root).addEventListener('click', () => { const n=getNowParts(); base = new Date(n.getFullYear(), n.getMonth(), 1); render(); });
      }
      render();
    }
  };

  // About / System Info
  APPS.about = {
    title: () => t('about'),
    icon: I.info,
    width: 760, height: 560,
    render: () => `
      <div class="sysinfo-app">
        <div class="sysinfo-hero">
          <div class="sysinfo-mark">
            <svg viewBox="0 0 24 24" width="64" height="64" fill="none">
              <defs><linearGradient id="abg" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#d45a5a"/><stop offset="100%" stop-color="#7a1414"/></linearGradient></defs>
              <path fill="url(#abg)" d="M12 2C12 2 4.5 11 4.5 15.2C4.5 19.508 7.858 23 12 23C16.142 23 19.5 19.508 19.5 15.2C19.5 11 12 2 12 2Z"/>
            </svg>
          </div>
          <div>
            <h1 class="sysinfo-name">Blood <span>OS</span></h1>
            <p class="sysinfo-sub">Nova Edition (build 1.1)</p>
          </div>
        </div>
        <div class="sysinfo-grid">
          <div class="sysinfo-k">${S.language === 'en' ? 'Edition' : 'Выпуск'}</div><div class="sysinfo-v">Blood OS Nova</div>
          <div class="sysinfo-k">${S.language === 'en' ? 'Version' : 'Версия'}</div><div class="sysinfo-v">1.0</div>
          <div class="sysinfo-k">${S.language === 'en' ? 'Build' : 'Сборка'}</div><div class="sysinfo-v">2026.12.28</div>
          <div class="sysinfo-k">${S.language === 'en' ? 'System type' : 'Тип системы'}</div><div class="sysinfo-v">Web runtime (HTML/CSS/JS)</div>
          <div class="sysinfo-k">${S.language === 'en' ? 'Device name' : 'Имя устройства'}</div><div class="sysinfo-v">${escapeHtml(S.deviceName)}</div>
          <div class="sysinfo-k">${S.language === 'en' ? 'User' : 'Пользователь'}</div><div class="sysinfo-v">${escapeHtml(S.userName)}</div>
          <div class="sysinfo-k">${S.language === 'en' ? 'Language' : 'Язык'}</div><div class="sysinfo-v">${S.language === 'en' ? 'English' : 'Русский'}</div>
          <div class="sysinfo-k">${S.language === 'en' ? 'Time zone' : 'Часовой пояс'}</div><div class="sysinfo-v">${escapeHtml(S.timezone)}</div>
          <div class="sysinfo-k">${S.language === 'en' ? 'Theme' : 'Тема'}</div><div class="sysinfo-v">${S.theme === 'light' ? (S.language==='en'?'Light':'Светлая') : (S.language==='en'?'Dark':'Тёмная')}</div>
        </div>
      </div>
    `,
    init: () => {}
  };

  // ---------- Terminal / PowerShell ----------
  function createShellSession(mode) {
    return {
      mode, // 'blood' | 'ps'
      cwd: ['C:', 'Users', 'User'],
      history: [],
      histIdx: 0,
    };
  }

  function shellPrompt(session) {
    if (session.mode === 'ps') return `PS ${pathToString(session.cwd)}> `;
    return `blood@nova:${'/' + session.cwd.slice(1).join('/').toLowerCase() || '/'}$ `;
  }

  function resolvePathArg(arg, session) {
    if (!arg) return [...session.cwd];
    return parsePath(arg, session.cwd);
  }

  function runCommand(session, raw) {
    const line = raw.trim();
    if (!line) return [];
    const parts = splitArgs(line);
    const cmdRaw = parts[0] || '';
    const cmd = cmdRaw.toLowerCase();
    const args = parts.slice(1);
    const out = [];

    const isPs = session.mode === 'ps';
    const push = (s='') => out.push(String(s));
    const pushLines = (s) => String(s).split('\n').forEach(push);

    // common aliases
    const c = cmd;

    // --- shared / mapped commands ---
    if (c === 'clear' || c === 'cls' || c === 'clear-host') return { clear: true, lines: [] };

    if (c === 'help' || c === 'get-help') {
      if (isPs) {
        pushLines([
          'Команды PowerShell:',
          '  Get-ChildItem (ls, dir)    Список файлов',
          '  Set-Location (cd)          Сменить папку',
          '  Get-Location (pwd)         Текущий путь',
          '  Get-Content (cat, type)    Показать файл',
          '  New-Item                   Создать файл/папку',
          '  Remove-Item (rm, del)      Удалить',
          '  Rename-Item (ren)          Переименовать',
          '  Write-Output (echo)        Вывод текста',
          '  Get-Date                   Дата и время',
          '  Get-Process                Процессы',
          '  whoami / hostname          Пользователь / компьютер',
          '  ipconfig / systeminfo      Сеть / система',
          '  Restart-Computer           Перезагрузка',
          '  Clear-Host (cls)           Очистить экран',
          '  Get-Help                   Справка',
        ]);
      } else {
        pushLines([
          'Blood Shell команды:',
          '  help                Список команд',
          '  ls [путь]           Список файлов',
          '  cd <путь>           Сменить папку',
          '  pwd                 Текущий путь',
          '  cat <файл>          Показать файл',
          '  echo <текст>        Вывести текст',
          '  mkdir <имя>         Создать папку',
          '  touch <имя>         Создать файл',
          '  rm <имя>            Удалить',
          '  time / date         Время / дата',
          '  whoami              Пользователь',
          '  uname               Информация о системе',
          '  open <app>          Открыть приложение',
          '  ps                  Список процессов',
          '  ipconfig            Сеть',
          '  reboot / shutdown   Перезагрузка',
          '  clear               Очистить экран',
        ]);
      }
      return { lines: out };
    }

    if (c === 'pwd' || c === 'get-location' || c === 'gl') { push(pathToString(session.cwd)); return { lines: out }; }

    if (c === 'ls' || c === 'dir' || c === 'get-childitem' || c === 'gci') {
      const target = resolvePathArg(args[0], session);
      const node = getNode(target);
      if (!node || node.type !== 'dir') { push(`Путь не найден: ${args[0] || pathToString(target)}`); return { lines: out, error: true }; }
      const entries = Object.entries(node.children || {}).sort((a,b)=>{
        if (a[1].type!==b[1].type) return a[1].type==='dir'?-1:1;
        return a[0].localeCompare(b[0],'ru');
      });
      if (isPs) {
        push('');
        push(`    Каталог: ${pathToString(target)}`);
        push('');
        push('Mode                 LastWriteTime         Length Name');
        push('----                 -------------         ------ ----');
        entries.forEach(([name,n]) => {
          const mode = n.type === 'dir' ? 'd-----' : '-a----';
          const time = (n.modified || nowDateStr()).padEnd(21);
          const len = n.type === 'dir' ? '      ' : String(n.size || (n.content||'').length).padStart(6);
          push(`${mode}        ${time} ${len} ${name}`);
        });
        push('');
      } else {
        if (entries.length === 0) push('(пусто)');
        else entries.forEach(([name,n]) => push(n.type === 'dir' ? `[DIR]  ${name}` : `       ${name}`));
      }
      return { lines: out };
    }

    if (c === 'cd' || c === 'set-location' || c === 'sl' || c === 'chdir') {
      const target = resolvePathArg(args[0] || (isPs ? 'C:\\Users\\User' : '~home'), session);
      // special home
      let resolved = target;
      if (args[0] === '~' || args[0] === '~home') resolved = ['C:','Users','User'];
      const node = getNode(resolved);
      if (!node || node.type !== 'dir') { push(`Папка не найдена: ${args[0] || ''}`); return { lines: out, error: true }; }
      session.cwd = resolved;
      return { lines: out };
    }

    if (c === 'cat' || c === 'type' || c === 'get-content' || c === 'gc') {
      const target = resolvePathArg(args[0], session);
      const node = getNode(target);
      if (!node) { push(`Файл не найден: ${args[0] || ''}`); return { lines: out, error: true }; }
      if (node.type === 'dir') { push(`Это папка: ${args[0] || ''}`); return { lines: out, error: true }; }
      pushLines(node.content || '');
      return { lines: out };
    }

    if (c === 'echo' || c === 'write-output') { push(args.join(' ')); return { lines: out }; }

    if (c === 'mkdir' || (c === 'new-item' && args.includes('-ItemType') ? false : false)) {
      // handle New-Item separately below
    }

    if (c === 'mkdir') {
      const name = args[0];
      if (!name) { push('Укажите имя папки.'); return { lines: out, error: true }; }
      const full = resolvePathArg(name, session);
      const parent = getNode(full.slice(0,-1));
      const leaf = full[full.length-1];
      if (!parent || parent.type !== 'dir') { push('Путь не найден.'); return { lines: out, error: true }; }
      if (parent.children[leaf]) { push('Уже существует.'); return { lines: out, error: true }; }
      parent.children[leaf] = { type:'dir', children:{}, modified: nowDateStr() };
      if (isPs) push(`    Каталог: ${pathToString(full.slice(0,-1))}\n\nMode                 LastWriteTime         Length Name\n----                 -------------         ------ ----\nd-----        ${nowDateStr()}                ${leaf}`);
      return { lines: out };
    }

    if (c === 'new-item') {
      const pathIdx = args.findIndex(a => a.toLowerCase() === '-path' || a.toLowerCase() === '-name');
      const typeIdx = args.findIndex(a => a.toLowerCase() === '-itemtype');
      const name = pathIdx >= 0 ? args[pathIdx+1] : args[0];
      const typeVal = typeIdx >= 0 ? (args[typeIdx+1]||'file').toLowerCase() : 'file';
      if (!name) { push('New-Item: требуется -Path.'); return { lines: out, error: true }; }
      const full = resolvePathArg(name.replace(/^['"]|['"]$/g,''), session);
      const parent = getNode(full.slice(0,-1));
      const leaf = full[full.length-1];
      if (!parent || parent.type !== 'dir') { push('Путь не найден.'); return { lines: out, error: true }; }
      if (typeVal === 'directory' || typeVal === 'dir') parent.children[leaf] = { type:'dir', children:{}, modified: nowDateStr() };
      else parent.children[leaf] = { type:'file', content:'', size:0, modified: nowDateStr() };
      push(`    Каталог: ${pathToString(full.slice(0,-1))}`);
      push('');
      push('Mode                 LastWriteTime         Length Name');
      push('----                 -------------         ------ ----');
      push(`${typeVal==='directory'||typeVal==='dir'?'d-----':'-a----'}        ${nowDateStr()}        ${typeVal==='directory'||typeVal==='dir'?'      ':'     0'} ${leaf}`);
      return { lines: out };
    }

    if (c === 'touch') {
      const name = args[0]; if (!name) { push('Укажите имя файла.'); return { lines: out, error:true }; }
      const full = resolvePathArg(name, session);
      const parent = getNode(full.slice(0,-1)); const leaf = full[full.length-1];
      if (!parent || parent.type!=='dir') { push('Путь не найден.'); return { lines: out, error:true }; }
      parent.children[leaf] = parent.children[leaf] || { type:'file', content:'', size:0, modified: nowDateStr() };
      return { lines: out };
    }

    if (c === 'rm' || c === 'del' || c === 'remove-item' || c === 'ri') {
      const name = args.find(a => !a.startsWith('-'));
      if (!name) { push('Укажите имя.'); return { lines: out, error:true }; }
      const full = resolvePathArg(name, session);
      const parent = getNode(full.slice(0,-1)); const leaf = full[full.length-1];
      if (!parent || !parent.children[leaf]) { push('Не найдено.'); return { lines: out, error:true }; }
      delete parent.children[leaf];
      return { lines: out };
    }

    if (c === 'ren' || c === 'rename-item') {
      const oldName = args[0]; const newName = args[1];
      if (!oldName || !newName) { push('Использование: ren <старое> <новое>'); return { lines: out, error:true }; }
      const full = resolvePathArg(oldName, session);
      const parent = getNode(full.slice(0,-1)); const leaf = full[full.length-1];
      if (!parent || !parent.children[leaf]) { push('Не найдено.'); return { lines: out, error:true }; }
      parent.children[newName] = parent.children[leaf];
      delete parent.children[leaf];
      return { lines: out };
    }

    if (c === 'whoami') { push(isPs ? `${S.deviceName.toLowerCase()}\\${S.userName.toLowerCase().replace(/\s+/g,'')}` : S.userName.toLowerCase().replace(/\s+/g,'')); return { lines: out }; }
    if (c === 'hostname') { push(S.deviceName); return { lines: out }; }
    if (c === 'date' || c === 'get-date') { push(getNowParts().toLocaleString(S.language === 'en' ? 'en-US' : 'ru-RU')); return { lines: out }; }
    if (c === 'time') { push(getNowParts().toLocaleTimeString(S.language === 'en' ? 'en-US' : 'ru-RU')); return { lines: out }; }
    if (c === 'uname' || c === 'ver') { push('Blood OS Nova 1.0 (web)'); return { lines: out }; }

    if (c === 'get-process' || c === 'ps' || c === 'tasklist') {
      push('Handles  NPM(K)    PM(K)      CPU(s)     Id  SI ProcessName');
      push('-------  ------    -----      ------     --  -- -----------');
      const list = [
        ['    120','      8','    2400','       0.20','    4','  0','System'],
        ['     86','      6','    1800','       0.10','  128','  1','Shell'],
      ];
      Array.from(state.windows.values()).forEach((w, i) => {
        const meta = getAppMeta(w.app);
        list.push(['     64','      5','    1200','       0.05', String(1000+i).padStart(5), '  1', (meta?meta.title():w.app)]);
      });
      list.forEach(r => push(r.join(' ')));
      return { lines: out };
    }

    if (c === 'open' || c === 'start') {
      const name = (args[0] || '').toLowerCase();
      const map = { explorer:'explorer', files:'explorer', проводник:'explorer', settings:'settings', параметры:'settings', terminal:'terminal', powershell:'powershell', pwsh:'powershell', notepad:'notepad', блокнот:'notepad', calc:'calc', calculator:'calc', калькулятор:'calc', paint:'paint', photos:'photos', clock:'clock', calendar:'calendar', taskmgr:'taskmgr', taskmanager:'taskmgr', about:'about' };
      const app = map[name];
      if (app) { openApp(app); push(`Запущено: ${app}`); }
      else push('Приложение не найдено.');
      return { lines: out };
    }

    if (c === 'reboot' || c === 'restart' || c === 'restart-computer' || c === 'shutdown' || c === 'stop-computer') {
      push(isPs ? 'Перезапуск системы...' : 'Перезагрузка...');
      setTimeout(() => location.reload(), 700);
      return { lines: out };
    }

    if (c === 'ipconfig' || c === 'ipconfig /all') {
      pushLines([
        '',
        'Настройка протокола IP для Windows',
        '',
        'Адаптер Ethernet Ethernet:',
        '   DNS-суффикс подключения . . . . . :',
        '   Локальный IPv6-адрес канала . . . : fe80::b00d:1%12',
        '   IPv4-адрес. . . . . . . . . . . . : 192.168.1.42',
        '   Маска подсети . . . . . . . . . . : 255.255.255.0',
        '   Основной шлюз. . . . . . . . . . : 192.168.1.1',
        ''
      ]);
      return { lines: out };
    }

    if (c === 'systeminfo') {
      pushLines([
        'Имя узла:                         ' + S.deviceName,
        'Название ОС:                      Blood OS Nova 1.0',
        'Версия ОС:                        1.0.0 (HTML)',
        'Изготовитель ОС:                  Blood-OS',
        'Тип системы:                      x64-based PC',
        'Пользователь:                     ' + S.userName,
        'Часовой пояс:                     ' + Intl.DateTimeFormat().resolvedOptions().timeZone,
        'Полный объем физической памяти:   8 192 МБ',
        ''
      ]);
      return { lines: out };
    }

    if (c === 'exit') { return { lines: out, exit: true }; }

    // unknown
    if (isPs) push(`${cmdRaw} : Имя "${cmdRaw}" не распознано как имя командлета, функции или программы.`);
    else push(`${cmdRaw}: команда не найдена`);
    return { lines: out, error: true };
  }

  function splitArgs(line) {
    const out = [];
    let cur = '', q = null;
    for (let i=0;i<line.length;i++) {
      const ch = line[i];
      if (q) { if (ch === q) q = null; else cur += ch; }
      else if (ch === '"' || ch === "'") q = ch;
      else if (/\s/.test(ch)) { if (cur) { out.push(cur); cur=''; } }
      else cur += ch;
    }
    if (cur) out.push(cur);
    return out;
  }

  function makeTerminalApp(mode) {
    const isPs = mode === 'ps';
    return {
      title: () => isPs ? t('powershell') : t('terminal'),
      icon: isPs ? I.powershell : I.terminal,
      width: 860, height: 520,
      singleton: false,
      render: () => `
        <div class="terminal-app">
          <div class="terminal-tabs">
            <div class="terminal-tab active">${isPs ? I.powershell(14) : I.terminal(14)}<span>${isPs ? 'Windows PowerShell' : 'Blood Shell'}</span></div>
          </div>
          <div class="terminal-output"></div>
          <div class="terminal-input-row">
            <span class="terminal-prompt-label"></span>
            <input class="terminal-input" type="text" spellcheck="false" autocomplete="off">
          </div>
        </div>
      `,
      init: (el, id) => {
        const session = createShellSession(mode);
        const outEl = $('.terminal-output', el);
        const input = $('.terminal-input', el);
        const promptEl = $('.terminal-prompt-label', el);

        function setPrompt() { promptEl.textContent = shellPrompt(session); }
        function printLine(text, cls='') {
          const d = document.createElement('div');
          d.className = 'term-line ' + cls;
          d.textContent = text;
          outEl.appendChild(d);
          outEl.scrollTop = outEl.scrollHeight;
        }
        function printHtml(html) {
          const d = document.createElement('div');
          d.className = 'term-line';
          d.innerHTML = html;
          outEl.appendChild(d);
          outEl.scrollTop = outEl.scrollHeight;
        }

                if (isPs) {
          printLine('Windows PowerShell');
          printLine('Copyright (C) Microsoft Corporation. All rights reserved.');
          printLine('');
          printLine('Try the new cross-platform PowerShell https://aka.ms/pscore6');
          printLine('');
        } else {
          printLine('Blood Shell v1.0 (Nova)');
          printLine('Введите "help" для списка команд.');
          printLine('');
        }
        setPrompt();

        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            const raw = input.value;
            printHtml(`<span class="term-prompt">${escapeHtml(shellPrompt(session))}</span>${escapeHtml(raw)}`);
            session.history.push(raw);
            session.histIdx = session.history.length;
            const res = runCommand(session, raw);
            input.value = '';
            if (res.clear) { outEl.innerHTML = ''; setPrompt(); return; }
            if (res.lines) res.lines.forEach(l => printLine(l, res.error ? 'term-error' : ''));
            if (res.exit) { closeWindow(id); return; }
            setPrompt();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (!session.history.length) return;
            session.histIdx = Math.max(0, session.histIdx - 1);
            input.value = session.history[session.histIdx] || '';
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (!session.history.length) return;
            session.histIdx = Math.min(session.history.length, session.histIdx + 1);
            input.value = session.history[session.histIdx] || '';
          } else if (e.key === 'Tab') {
            e.preventDefault();
            // simple tab complete
            const v = input.value;
            const parts = splitArgs(v);
            const last = parts[parts.length - 1] || '';
            if (!last) return;
            const dir = getNode(session.cwd);
            if (dir && dir.children) {
              const match = Object.keys(dir.children).find(n => n.toLowerCase().startsWith(last.toLowerCase()));
              if (match) {
                parts[parts.length - 1] = match;
                input.value = parts.join(' ');
              }
            }
          }
        });

        el.querySelector('.terminal-app').addEventListener('click', (e) => {
          if (e.target.closest('.terminal-input')) return;
          input.focus();
        });
        setTimeout(() => input.focus(), 30);
      }
    };
  }

  APPS.terminal = makeTerminalApp('blood');
  APPS.powershell = makeTerminalApp('ps');

  // ---------- Settings ----------
  const SETTINGS_PAGES = [
    { id: 'system',       label: () => S.language==='en'?'System':'Система', icon: I.system },
    { id: 'personalization', label: () => S.language==='en'?'Personalization':'Персонализация', icon: I.personalize },
    { id: 'apps',         label: () => S.language==='en'?'Apps':'Приложения', icon: I.apps },
    { id: 'time',         label: () => S.language==='en'?'Time & language':'Время и язык', icon: I.globe },
    { id: 'network',      label: () => S.language==='en'?'Network & Internet':'Сеть и Интернет', icon: I.network },
    { id: 'accounts',     label: () => S.language==='en'?'Accounts':'Учетные записи', icon: I.user },
    { id: 'privacy',      label: () => S.language==='en'?'Privacy & security':'Конфиденциальность', icon: I.shield },
    { id: 'update',       label: () => S.language==='en'?'Windows Update':'Обновление системы', icon: I.update },
    { id: 'about',        label: () => t('about'), icon: I.info },
  ];

  function settingsNav() {
    return SETTINGS_PAGES.map(p => `
      <button class="settings-nav-item" data-sp="${p.id}">
        <span class="nav-ico">${p.icon(18)}</span>
        <span>${escapeHtml(p.label())}</span>
      </button>`).join('');
  }

  function renderSettingsPage(body, pageId) {
    body.dataset.settingsPage = pageId;
    const main = $('.settings-content', body);
    // nav active
    $$('.settings-nav-item', body).forEach(b => b.classList.toggle('active', b.dataset.sp === pageId));

    const L = (ru, en) => S.language === 'en' ? en : ru;
    const row = (icon, title, desc, right) => `
      <div class="setting-row">
        <div class="setting-row-left">
          <span class="setting-row-ico">${icon}</span>
          <div>
            <div class="setting-row-title">${title}</div>
            ${desc ? `<div class="setting-row-desc">${desc}</div>` : ''}
          </div>
        </div>
        <div class="setting-row-right">${right}</div>
      </div>`;
    const toggle = (key) => `<button class="toggle ${S[key] ? 'on' : ''}" data-toggle="${key}"></button>`;
    const select = (key, options) => `
      <select class="text-input setting-select" data-select="${key}">
        ${options.map(o => `<option value="${escapeHtml(o.value)}" ${S[key]===o.value?'selected':''}>${escapeHtml(o.label)}</option>`).join('')}
      </select>`;

    let html = '';

    if (pageId === 'system') {
      html = `
        <h1 class="settings-page-title">${L('Система','System')}</h1>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Дисплей','Display')}</h2>
          <div class="settings-card">
            ${row(I.brightness(20), L('Яркость','Brightness'), L('Настройка яркости экрана.','Adjust screen brightness.'), `<input type="range" min="40" max="100" value="${S.brightness}" data-range="brightness" style="width:160px;accent-color:var(--accent);"><span style="width:36px;text-align:right;font-size:12px;color:var(--text-muted);font-variant-numeric:tabular-nums;">${S.brightness}%</span>`)}
            ${row(I.display(20), L('Разрешение экрана','Display resolution'), L('Разрешение рабочего стола.','Desktop resolution.'), select('resolution', [{value:'1280x720',label:'1280 × 720'},{value:'1366x768',label:'1366 × 768'},{value:'1600x900',label:'1600 × 900'},{value:'1920x1080',label:'1920 × 1080 (Рекомендуется)'},{value:'2560x1440',label:'2560 × 1440'},{value:'3840x2160',label:'3840 × 2160'}]))}
            ${row(I.display(20), L('Частота обновления','Refresh rate'), L('Частота обновления экрана (Гц).','Screen refresh rate (Hz).'), select('refreshRate', [{value:'60',label:'60 Гц'},{value:'75',label:'75 Гц'},{value:'120',label:'120 Гц'},{value:'144',label:'144 Гц'},{value:'165',label:'165 Гц'}]))}
            ${row(I.display(20), L('Масштаб','Scale'), L('Размер текста и элементов интерфейса.','Size of text and interface elements.'), select('scale', [{value:'100',label:'100%'},{value:'125',label:'125%'},{value:'150',label:'150%'}]))}
          </div>
        </div>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Звук','Sound')}</h2>
          <div class="settings-card">
            ${row(I.volume(20), L('Громкость','Volume'), L('Общий уровень звука системы.','System volume level.'), `<input type="range" min="0" max="100" value="${S.volume}" data-range="volume" style="width:160px;accent-color:var(--accent);"><span style="width:36px;text-align:right;font-size:12px;color:var(--text-muted);font-variant-numeric:tabular-nums;">${S.volume}%</span>`)}
          </div>
        </div>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Уведомления','Notifications')}</h2>
          <div class="settings-card">
            ${row(I.info(20), L('Уведомления','Notifications'), L('Показывать уведомления от системы и приложений.','Show notifications from system and apps.'), toggle('notifications'))}
            ${row(I.focus(20), L('Фокусировка','Focus assist'), L('Скрывать отвлекающие уведомления.','Hide distracting notifications.'), toggle('focusAssist'))}
          </div>
        </div>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Хранилище','Storage')}</h2>
          <div class="settings-card">
            <div style="padding:18px;">
              <div style="display:flex;justify-content:space-between;gap:16px;align-items:flex-start;">
                <div>
                  <div style="font-size:14px;color:var(--text);margin-bottom:4px;">${L('Локальный диск (C:)','Local Disk (C:)')}</div>
                  <div style="font-size:12px;color:var(--text-muted);">34.2 ГБ ${L('использовано из','used of')} 128 ГБ</div>
                </div>
                <div style="font-size:12px;color:var(--text-muted);">27%</div>
              </div>
              <div class="storage-bar"><div class="storage-bar-fill" style="width:27%;"></div></div>
              <div class="storage-legend">
                <span><span class="storage-dot" style="background:#a84040;"></span>${L('Система','System')}</span>
                <span><span class="storage-dot" style="background:#7a5a5a;"></span>${L('Приложения','Apps')}</span>
                <span><span class="storage-dot" style="background:#4a4444;"></span>${L('Свободно','Free')}</span>
              </div>
            </div>
          </div>
        </div>`;
    }

    else if (pageId === 'personalization') {
      const wallpapers = [
        { name: 'Dark 1', src: 'assets/dark (1).jpg' },
        { name: 'Dark 2', src: 'assets/dark (2).jpg' },
        { name: 'Light 1', src: 'assets/light (1).jpg' },
        { name: 'Light 2', src: 'assets/light (2).jpg' },
      ];
      const accents = ['#b83a3a','#d04a4a','#8e3a3a','#c45a3a','#d08a3a','#6a8a5a','#4f7ea8','#7a5ea8','#8a7a7a','#c0a0a0'];
      html = `
        <h1 class="settings-page-title">${L('Персонализация','Personalization')}</h1>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Тема и эффекты','Theme & effects')}</h2>
          <div class="settings-card">
            ${row(I.personalize(20), L('Режим приложения','App mode'), L('Тёмная или светлая тема интерфейса.','Dark or light interface theme.'), select('theme', [{value:'dark',label:L('Тёмная','Dark')},{value:'light',label:L('Светлая','Light')}]))}
            ${row(I.display(20), L('Прозрачность','Transparency'), L('Эффект прозрачности для панелей.','Transparency effect for panels.'), toggle('transparency'))}
            ${row(I.clock(20), L('Анимации','Animations'), L('Плавные переходы интерфейса.','Smooth interface transitions.'), toggle('animations'))}
            ${row(I.display(20), L('Скругление углов','Corner radius'), L('Форма окон и элементов.','Shape of windows and controls.'), select('cornerRadius', [{value:'sharp',label:L('Строгие','Sharp')},{value:'normal',label:L('Обычные','Normal')},{value:'round',label:L('Скруглённые','Rounded')}]))}
          </div>
        </div>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Цвет акцента','Accent color')}</h2>
          <div class="settings-card">
            <div style="padding:16px;display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
              <div class="accent-swatches">
                ${accents.map(c => `<button class="swatch ${S.accent.toLowerCase()===c.toLowerCase()?'active':''}" data-accent="${c}" style="background:${c}" title="${c}"></button>`).join('')}
              </div>
              <div style="display:flex;align-items:center;gap:10px;margin-left:auto;">
                <label style="font-size:12px;color:var(--text-muted);">${L('Свой цвет','Custom')}</label>
                <input type="color" id="accent-picker" value="${escapeHtml(S.accent)}" style="width:42px;height:30px;padding:0;border:1px solid var(--border);border-radius:6px;background:transparent;">
              </div>
            </div>
          </div>
        </div>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Фон рабочего стола','Desktop background')}</h2>
          <div class="settings-card">
            <div class="wallpaper-grid">
              ${wallpapers.map(w => `
                <button class="wallpaper-option ${S.wallpaper===w.src?'active':''}" data-wall="${escapeHtml(w.src)}">
                  <img src="${escapeHtml(w.src)}" alt="${escapeHtml(w.name)}">
                  <span>${escapeHtml(w.name)}</span>
                </button>`).join('')}
            </div>
          </div>
        </div>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Значки рабочего стола','Desktop icons')}</h2>
          <div class="settings-card">
            ${row(I.apps(20), L('Показывать значки рабочего стола','Show desktop icons'), L('Скрыть или показать значки на рабочем столе.','Hide or show icons on the desktop.'), toggle('showDesktopIcons'))}
            ${row(I.display(20), L('Размер значков','Icon size'), L('Размер значков на рабочем столе.','Desktop icon size.'), select('desktopIconSize', [{value:'small',label:L('Маленькие','Small')},{value:'medium',label:L('Средние','Medium')},{value:'large',label:L('Крупные','Large')}]))}
            ${row(I.personalize(20), L('Стиль значков','Icon style'), L('Цветные или монохромные значки.','Colored or monochrome icons.'), select('iconStyle', [{value:'color',label:L('Цветные','Colored')},{value:'mono',label:L('Монохромные','Monochrome')}]))}
          </div>
        </div>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Панель задач','Taskbar')}</h2>
          <div class="settings-card">
            ${row(I.apps(20), L('Выравнивание панели задач','Taskbar alignment'), L('Расположение значков на панели задач.','Position of icons on the taskbar.'), select('taskbarAlign', [{value:'center',label:L('По центру','Center')},{value:'left',label:L('Слева','Left')}]))}
            ${row(I.display(20), L('Размер панели задач','Taskbar size'), L('Высота панели задач.','Taskbar height.'), select('taskbarSize', [{value:'small',label:L('Маленькая','Small')},{value:'medium',label:L('Средняя','Medium')},{value:'large',label:L('Большая','Large')}]))}
            ${row(I.display(20), L('Автоскрытие панели задач','Auto-hide taskbar'), L('Скрывать панель задач автоматически.','Hide taskbar automatically.'), toggle('taskbarAutohide'))}
          </div>
        </div>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Значки','Icons')}</h2>
          <div class="settings-card">
            ${row(I.apps(20), L('Сбросить позиции значков','Reset icon positions'), L('Вернуть значки на стандартные места.','Return icons to default positions.'), `<button class="btn" id="reset-icon-pos">${L('Сбросить','Reset')}</button>`)}
          </div>
        </div>`;
    }

    else if (pageId === 'apps') {
      const appList = Object.entries(APPS).map(([id, a]) => ({ id, name: a.title() }));
      html = `
        <h1 class="settings-page-title">${L('Приложения','Apps')}</h1>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Установленные приложения','Installed apps')}</h2>
          <div class="settings-card">
            ${appList.map(a => row((getAppMeta(a.id).icon ? getAppMeta(a.id).icon(20) : I.file(20)), escapeHtml(a.name), L('Системное приложение','System app'), `<button class="btn" data-open-app="${a.id}">${L('Открыть','Open')}</button>`)).join('')}
          </div>
        </div>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Приложения по умолчанию','Default apps')}</h2>
          <div class="settings-card">
            ${row(I.notepad(20), L('Текстовые файлы','Text files'), '.txt, .md, .log', `<span style="font-size:12px;color:var(--text-muted);">${L('Блокнот','Notepad')}</span>`)}
            ${row(I.photos(20), L('Изображения','Images'), '.png, .jpg, .jpeg', `<span style="font-size:12px;color:var(--text-muted);">${L('Фотографии','Photos')}</span>`)}
            ${row(I.terminal(20), L('Командная строка','Command line'), '.ps1, .sh', `<span style="font-size:12px;color:var(--text-muted);">PowerShell</span>`)}
          </div>
        </div>`;
    }

    else if (pageId === 'time') {
      html = `
        <h1 class="settings-page-title">${L('Время и язык','Time & language')}</h1>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Дата и время','Date & time')}</h2>
          <div class="settings-card">
            ${row(I.clock(20), L('Текущее время','Current time'), L('Время задаётся системой (демо).','Time is provided by the system (demo).'), `<span style="font-size:13px;color:var(--text);font-variant-numeric:tabular-nums;" id="settings-live-time">${formatTime(getNowParts(),{seconds:true})}</span>`)}
            ${row(I.clock(20), L('Формат времени','Time format'), L('12-часовой или 24-часовой формат.','12-hour or 24-hour format.'), select('timeFormat', [{value:'24',label:L('24 часа','24-hour')},{value:'12',label:L('12 часов','12-hour')}]))}
            ${row(I.clock(20), L('Показывать секунды','Show seconds'), L('Отображать секунды в часах.','Show seconds in the clock.'), toggle('showSeconds'))}
          </div>
        </div>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Часовой пояс','Time zone')}</h2>
          <div class="settings-card">
            ${row(I.globe(20), L('Часовой пояс','Time zone'), L('Используется для отображения времени.','Used for displaying time.'), select('timezone', [
              {value:'UTC-5',label:'UTC-5 (New York)'},
              {value:'UTC+0',label:'UTC+0 (London)'},
              {value:'UTC+1',label:'UTC+1 (Berlin)'},
              {value:'UTC+2',label:'UTC+2 (Kyiv)'},
              {value:'UTC+3',label:'UTC+3 (Moscow)'},
              {value:'UTC+4',label:'UTC+4 (Dubai)'},
              {value:'UTC+5',label:'UTC+5 (Tashkent)'},
              {value:'UTC+8',label:'UTC+8 (Beijing)'},
              {value:'UTC+9',label:'UTC+9 (Tokyo)'},
            ]))}
          </div>
        </div>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Язык и регион','Language & region')}</h2>
          <div class="settings-card">
            ${row(I.globe(20), L('Язык системы','System language'), L('Язык интерфейса Blood OS.','Blood OS interface language.'), select('language', [{value:'ru',label:'Русский'},{value:'en',label:'English'}]))}
            ${row(I.globe(20), L('Регион','Region'), L('Форматы даты и времени.','Date and time formats.'), select('region', [{value:'RU',label:'Россия'},{value:'US',label:'United States'},{value:'GB',label:'United Kingdom'},{value:'DE',label:'Deutschland'},{value:'UA',label:'Україна'}]))}
          </div>
        </div>`;
    }

    else if (pageId === 'network') {
      html = `
        <h1 class="settings-page-title">${L('Сеть и Интернет','Network & Internet')}</h1>
        <div class="settings-group">
          <h2 class="settings-group-title">Wi-Fi</h2>
          <div class="settings-card">
            ${row(I.wifi(20), 'Wi-Fi', S.wifi ? L('Подключено к сети BloodNet','Connected to BloodNet') : L('Выключено','Turned off'), toggle('wifi'))}
            ${row(I.network(20), L('Состояние сети','Network status'), S.wifi ? L('Подключение активно. IP: 192.168.1.24','Connection active. IP: 192.168.1.24') : L('Нет подключения.','No connection.'), `<span style="font-size:12px;color:${S.wifi?'#8fb08f':'var(--text-muted)'};">${S.wifi?L('Подключено','Connected'):L('Отключено','Disconnected')}</span>`)}
          </div>
        </div>
        <div class="settings-group">
          <h2 class="settings-group-title">Bluetooth</h2>
          <div class="settings-card">
            ${row(I.bluetooth(20), 'Bluetooth', L('Управление Bluetooth-устройствами.','Manage Bluetooth devices.'), toggle('bluetooth'))}
          </div>
        </div>`;
    }

    else if (pageId === 'accounts') {
      html = `
        <h1 class="settings-page-title">${L('Учетные записи','Accounts')}</h1>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Сведения о пользователе','User info')}</h2>
          <div class="settings-card">
            <div style="padding:18px;display:flex;align-items:center;gap:16px;border-bottom:1px solid var(--border);">
              <div class="user-avatar" style="width:56px;height:56px;font-size:20px;">${escapeHtml((S.userName||'U').charAt(0).toUpperCase())}</div>
              <div>
                <div style="font-size:16px;color:var(--text);">${escapeHtml(S.userName)}</div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${L('Локальная учетная запись','Local account')}</div>
              </div>
            </div>
            ${row(I.user(20), L('Имя пользователя','User name'), L('Отображается на экране входа и в Пуске.','Shown on sign-in screen and Start.'), `<input class="text-input" style="width:180px;" data-input="userName" value="${escapeHtml(S.userName)}">`)}
            ${row(I.system(20), L('Имя устройства','Device name'), L('Имя этого компьютера в сети.','This PC name on the network.'), `<input class="text-input" style="width:180px;" data-input="deviceName" value="${escapeHtml(S.deviceName)}">`)}
          </div>
        </div>`;
    }

    else if (pageId === 'privacy') {
      html = `
        <h1 class="settings-page-title">${L('Конфиденциальность и безопасность','Privacy & security')}</h1>
        <div class="settings-group">
          <h2 class="settings-group-title">${L('Разрешения','Permissions')}</h2>
          <div class="settings-card">
            ${row(I.globe(20), L('Службы определения местоположения','Location services'), L('Разрешить приложениям использовать местоположение.','Allow apps to use location.'), toggle('location'))}
            ${row(I.shield(20), L('Диагностические данные','Diagnostic data'), L('Отправлять данные о работе системы (демо).','Send system diagnostic data (demo).'), toggle('diagnostics'))}
          </div>
        </div>`;
    }

    else if (pageId === 'update') {
      html = `
        <h1 class="settings-page-title">${L('Обновление системы','System update')}</h1>
        <div class="settings-group">
          <div class="settings-card">
            <div style="padding:20px;">
              <div style="display:flex;align-items:flex-start;gap:16px;">
                <span style="color:#c47a7a;display:flex;margin-top:2px;">${I.update(28)}</span>
                <div style="flex:1;">
                  <div style="font-size:16px;color:var(--text);margin-bottom:6px;">Blood OS Nova</div>
                  <div style="font-size:12px;color:var(--text-muted);margin-bottom:16px;" id="update-status">${L('Система обновлена. Последняя проверка: только что.','You are up to date. Last checked: just now.')}</div>
                  <button class="btn primary" id="update-check">${L('Проверить обновления','Check for updates')}</button>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    }

    else if (pageId === 'about') {
      html = `
        <h1 class="settings-page-title">${L('Сведения о системе','System info')}</h1>
        <div class="settings-group">
          <div class="settings-card">
            <div style="padding:20px;display:flex;align-items:center;gap:16px;border-bottom:1px solid var(--border);">
              <span style="color:#c46a6a;display:flex;">${svg('<path fill="currentColor" stroke="none" d="M12 2C12 2 4.5 11 4.5 15.2C4.5 19.508 7.858 23 12 23C16.142 23 19.5 19.508 19.5 15.2C19.5 11 12 2 12 2Z"/>',40)}</span>
              <div>
                <div style="font-size:20px;font-weight:600;color:var(--text);">Blood OS</div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">Nova Edition (build 1.1)</div>
              </div>
            </div>
            ${row(I.info(20), L('Выпуск','Edition'), 'Blood OS Nova', '<span style="font-size:12px;color:var(--text-muted);">1.0</span>')}
            ${row(I.system(20), L('Имя устройства','Device name'), S.deviceName, `<button class="btn" data-sp-goto="accounts">${L('Переименовать','Rename')}</button>`)}
            ${row(I.user(20), L('Пользователь','User'), S.userName, `<button class="btn" data-sp-goto="accounts">${L('Изменить','Change')}</button>`)}
          </div>
        </div>`;
    }

    main.innerHTML = html;

    // bind controls
    main.querySelectorAll('[data-toggle]').forEach(btn => btn.addEventListener('click', () => {
      setSetting(btn.dataset.toggle, !S[btn.dataset.toggle]);
      // re-render current page to reflect dependent labels
      renderSettingsPage(body, pageId);
    }));
    main.querySelectorAll('[data-select]').forEach(sel => sel.addEventListener('change', () => {
      setSetting(sel.dataset.select, sel.value);
      // if language or scale changed, some UI needs refresh
      if (sel.dataset.select === 'language') { rebuildShellText(); renderSettingsPage(body, pageId); renderStartMenu(); }
      if (sel.dataset.select === 'scale') { applyScale(); }
    }));
    const resetIconsBtn = main.querySelector('#reset-icon-pos');
    if (resetIconsBtn) resetIconsBtn.addEventListener('click', () => { S.iconPositions = {}; saveSettings(); renderDesktopIcons(); });
    main.querySelectorAll('[data-range]').forEach(r => r.addEventListener('input', () => {
      const key = r.dataset.range;
      setSetting(key, Number(r.value));
      // update label next to range
      const span = r.nextElementSibling;
      if (span) span.textContent = r.value + '%';
      if (key === 'volume') syncVolumeUI();
    }));
    main.querySelectorAll('[data-wall]').forEach(btn => btn.addEventListener('click', () => {
      setSetting('wallpaper', btn.dataset.wall);
      renderSettingsPage(body, pageId);
    }));
    main.querySelectorAll('[data-accent]').forEach(btn => btn.addEventListener('click', () => {
      setSetting('accent', btn.dataset.accent);
      renderSettingsPage(body, pageId);
    }));
    const accentPicker = $('#accent-picker', main);
    if (accentPicker) accentPicker.addEventListener('input', (e) => {
      setSetting('accent', e.target.value);
      $$('.swatch', main).forEach(s => s.classList.toggle('active', s.dataset.accent.toLowerCase() === e.target.value.toLowerCase()));
    });
    main.querySelectorAll('[data-input]').forEach(inp => inp.addEventListener('change', () => {
      const key = inp.dataset.input;
      const val = inp.value.trim();
      if (!val) return;
      setSetting(key, val);
      rebuildShellText();
      renderSettingsPage(body, pageId);
    }));
    main.querySelectorAll('[data-open-app]').forEach(btn => btn.addEventListener('click', () => openApp(btn.dataset.openApp)));
    main.querySelectorAll('[data-sp-goto]').forEach(btn => btn.addEventListener('click', () => renderSettingsPage(body, btn.dataset.spGoto)));

    const updateBtn = $('#update-check', main);
    if (updateBtn) updateBtn.addEventListener('click', () => {
      const st = $('#update-status', main);
      st.textContent = L('Проверка обновлений...','Checking for updates...');
      updateBtn.disabled = true;
      setTimeout(() => { st.textContent = L('У вас установлена последняя версия Blood OS.','You are on the latest version of Blood OS.'); updateBtn.disabled = false; }, 1200);
    });
  }

  APPS.settings = {
    title: () => t('settings'),
    icon: I.settings,
    width: 1040, height: 680,
    render: () => `
      <div class="settings-app">
        <div class="settings-nav-pane">
          <div class="settings-profile">
            <div class="settings-profile-avatar">${escapeHtml((S.userName||'U').charAt(0).toUpperCase())}</div>
            <div>
              <div class="settings-profile-name">${escapeHtml(S.userName)}</div>
              <div class="settings-profile-sub">${escapeHtml(S.deviceName)}</div>
            </div>
          </div>
          ${settingsNav()}
        </div>
        <div class="settings-content"></div>
      </div>
    `,
    init: (el, _id, opts) => {
      const body = $('.win-body', el);
      $$('.settings-nav-item', el).forEach(btn => btn.addEventListener('click', () => renderSettingsPage(body, btn.dataset.sp)));
      renderSettingsPage(body, opts.page || 'system');
      // live time update in settings
      const timer = setInterval(() => {
        if (!el.isConnected) { clearInterval(timer); return; }
        const lt = $('#settings-live-time', el);
        if (lt) lt.textContent = formatTime(getNowParts(), {seconds:true});
      }, 1000);
    },
    onOpen: (el, _id, opts) => {
      if (opts.page) renderSettingsPage($('.win-body', el), opts.page);
    }
  };

  // ---------- Desktop icons ----------
  const DESKTOP_ICONS = [
    { id: 'explorer', label: () => t('fileExplorer') },
    { id: 'trash', label: () => t('recycleBin') },
    { id: 'terminal', label: () => t('terminal') },
    { id: 'powershell', label: () => t('powershell') },
    { id: 'notepad', label: () => t('notepad') },
    { id: 'calc', label: () => t('calculator') },
    { id: 'settings', label: () => t('settings') },
    { id: 'taskmgr', label: () => t('taskManager') },
    { id: 'about', label: () => t('about') },
  ];

  function renderDesktopIcons() {
    const wrap = $('#desktop-icons');
    const saved = S.iconPositions || {};
    wrap.innerHTML = DESKTOP_ICONS.map((item, idx) => {
      const meta = getAppMeta(item.id);
      const pos = saved[item.id] || null;
      const defX = 8;
      const defY = 10 + idx * 96;
      const x = pos ? pos.x : defX;
      const y = pos ? pos.y : defY;
      return `
        <button class="desktop-icon" data-app="${item.id}" title="${escapeHtml(item.label())}" style="position:absolute;left:${x}px;top:${y}px;">
          <span class="d-ico">${meta.icon(32)}</span>
          <span class="d-label">${escapeHtml(item.label())}</span>
        </button>`;
    }).join('');
    $$('.desktop-icon', wrap).forEach(icon => {
      icon.addEventListener('click', (e) => {
        if (icon._dragMoved) { icon._dragMoved = false; return; }
        $$('.desktop-icon', wrap).forEach(i => i.classList.remove('selected'));
        icon.classList.add('selected');
        e.stopPropagation();
      });
      icon.addEventListener('dblclick', (e) => { e.stopPropagation(); openApp(icon.dataset.app); });
      icon.addEventListener('contextmenu', (e) => {
        e.preventDefault(); e.stopPropagation();
        $$('.desktop-icon', wrap).forEach(i => i.classList.remove('selected'));
        icon.classList.add('selected');
        showContextMenu(e.clientX, e.clientY, [
          { label: S.language==='en'?'Open':'Открыть', action: () => openApp(icon.dataset.app) },
          { sep: true },
          { label: S.language==='en'?'Delete icon position':'Сбросить позицию', action: () => { S.iconPositions=S.iconPositions||{}; delete S.iconPositions[icon.dataset.app]; saveSettings(); renderDesktopIcons(); } },
          { label: S.language==='en'?'Properties':'Свойства', action: () => openApp('about') }
        ]);
      });

      let dragging=false, moved=false, sx=0, sy=0, ox=0, oy=0, pid=null;
      icon.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        dragging=true; moved=false; pid=e.pointerId;
        sx=e.clientX; sy=e.clientY;
        ox = parseInt(icon.style.left,10)||0;
        oy = parseInt(icon.style.top,10)||0;
        icon.setPointerCapture(e.pointerId);
        icon.style.zIndex = '5';
        icon.style.transition = 'none';
      });
      icon.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx=e.clientX-sx, dy=e.clientY-sy;
        if (!moved && Math.abs(dx)<4 && Math.abs(dy)<4) return;
        moved=true;
        const pr = wrap.getBoundingClientRect();
        const nx = Math.max(0, Math.min(pr.width - icon.offsetWidth, ox+dx));
        const ny = Math.max(0, Math.min(pr.height - icon.offsetHeight, oy+dy));
        icon.style.left = nx+'px';
        icon.style.top = ny+'px';
      });
      icon.addEventListener('pointerup', (e) => {
        if (!dragging) return;
        dragging=false;
        icon.style.zIndex = '';
        icon.style.transition = '';
        if (moved) {
          icon._dragMoved = true;
          S.iconPositions = S.iconPositions || {};
          S.iconPositions[icon.dataset.app] = { x: parseInt(icon.style.left,10)||0, y: parseInt(icon.style.top,10)||0 };
          saveSettings();
        }
      });
      icon.addEventListener('pointercancel', ()=>{ dragging=false; icon.style.zIndex=''; icon.style.transition=''; });
    });
  }

  // ---------- Start menu ----------
  const PINNED = ['explorer','trash','settings','terminal','powershell','notepad','calc','paint','photos','clock','calendar','taskmgr','about'];

  function renderStartMenu() {
    // search placeholder
    $('#start-search').placeholder = STR[S.language].startSearch;
    $('.start-section-title').textContent = t('pinned');
    $$('.start-section-title')[1].textContent = t('recommended');
    const allBtn = $('#start-all-apps-btn');
    allBtn.textContent = t('allApps');
    allBtn.dataset.mode = 'pinned';
    $('#start-user-name').textContent = S.userName;
    $('#start-user-avatar').textContent = (S.userName || 'U').charAt(0).toUpperCase();

    const pinnedWrap = $('#start-pinned');
    pinnedWrap.innerHTML = PINNED.map(id => {
      const meta = getAppMeta(id); if (!meta) return '';
      return `<button class="start-app-tile" data-app="${id}">
        <span class="sa-ico">${meta.icon(28)}</span>
        <span class="sa-name">${escapeHtml(meta.title())}</span>
      </button>`;
    }).join('');
    $$('.start-app-tile', pinnedWrap).forEach(b => b.addEventListener('click', () => { openApp(b.dataset.app); toggleStart(false); }));
    renderRecommended();
  }

  function renderRecommended() {
    const rec = $('#start-recommended');
    const items = state.recent.length ? state.recent.slice(0,6) : ['explorer','settings','notepad','terminal'];
    rec.innerHTML = items.map(id => {
      const meta = getAppMeta(id); if (!meta) return '';
      return `<button class="start-rec-item" data-app="${id}">
        <span class="rec-ico">${meta.icon(24)}</span>
        <div style="min-width:0;">
          <div class="rec-name">${escapeHtml(meta.title())}</div>
          <div class="rec-sub">${S.language==='en'?'Recently opened':'Недавно использовалось'}</div>
        </div>
      </button>`;
    }).join('');
    $$('.start-rec-item', rec).forEach(b => b.addEventListener('click', () => { openApp(b.dataset.app); toggleStart(false); }));
  }

  function toggleStart(force) {
    const menu = $('#start-menu');
    const btn = $('#start-btn');
    const open = typeof force === 'boolean' ? force : menu.classList.contains('hidden');
    menu.classList.toggle('hidden', !open);
    btn.classList.toggle('active', open);
    if (open) {
      $('#power-menu').classList.add('hidden');
      $('#quick-settings').classList.add('hidden');
      $('#calendar-panel').classList.add('hidden');
      $('#start-search').value = '';
      filterStartApps('');
      setTimeout(() => $('#start-search').focus(), 30);
    }
  }

  function filterStartApps(q) {
    const query = q.trim().toLowerCase();
    $$('.start-app-tile', $('#start-pinned')).forEach(btn => {
      const meta = getAppMeta(btn.dataset.app);
      const name = meta ? meta.title().toLowerCase() : '';
      btn.style.display = !query || name.includes(query) ? '' : 'none';
    });
  }

  // ---------- Tray / panels ----------
  function syncTray() {
    $('#tray-net-ico').innerHTML = S.wifi ? I.wifi(16) : I.wifiOff(16);
    $('#tray-vol-ico').innerHTML = S.volume > 0 ? I.volume(16) : I.volumeMute(16);
    $('#tray-bat-ico').innerHTML = I.battery(16);
    $('#tray-lang').textContent = S.language === 'en' ? 'ENG' : 'РУС';
    $('#start-user-name').textContent = S.userName;
    $('#start-user-avatar').textContent = (S.userName || 'U').charAt(0).toUpperCase();

    // quick settings
    $$('.qs-tile[data-qs]').forEach(tile => {
      const key = tile.dataset.qs;
      const on = key === 'wifi' ? S.wifi : key === 'bluetooth' ? S.bluetooth : key === 'night' ? S.nightLight : key === 'focus' ? S.focusAssist : false;
      tile.classList.toggle('on', !!on);
    });
    $('#qs-volume').value = S.volume;
    $('#qs-volume-val').textContent = S.volume;
    $('#qs-brightness').value = S.brightness;
    $('#qs-brightness-val').textContent = S.brightness;
  }

  function syncVolumeUI() { syncTray(); }

  function togglePanel(id) {
    const panels = ['quick-settings','calendar-panel'];
    panels.forEach(p => {
      const el = document.getElementById(p);
      if (p === id) el.classList.toggle('hidden');
      else el.classList.add('hidden');
    });
    $('#start-menu').classList.add('hidden');
    $('#start-btn').classList.remove('active');
    $('#power-menu').classList.add('hidden');
    if (id === 'calendar-panel' && !$('#calendar-panel').classList.contains('hidden')) {
      state.calMonth = new Date(getNowParts().getFullYear(), getNowParts().getMonth(), 1);
      renderCalendarPanel();
    }
  }

  function renderCalendarPanel() {
    const d = getNowParts();
    $('#cal-header-time').textContent = formatTime(d, {seconds:true});
    $('#cal-header-date').textContent = formatDateLong(d);
    $('#cal-month-label').textContent = monthName(state.calMonth.getFullYear(), state.calMonth.getMonth());
    renderCalendarGrid($('#cal-grid'), state.calMonth);
  }

  function rebuildShellText() {
    // Update static shell labels
    const s = STR[S.language];
    $('#start-search').placeholder = s.startSearch;
    $$('.start-section-title')[0].textContent = s.pinned;
    $$('.start-section-title')[1].textContent = s.recommended;
    $('#start-all-apps-btn').textContent = s.allApps;
    // context menu labels
    const ctxItems = $$('#context-menu .context-item span:last-child');
    if (ctxItems[0]) ctxItems[0].textContent = s.refresh;
    if (ctxItems[1]) ctxItems[1].textContent = s.newFolder;
    if (ctxItems[2]) ctxItems[2].textContent = s.newTextFile;
    if (ctxItems[3]) ctxItems[3].textContent = s.displaySettings;
    if (ctxItems[4]) ctxItems[4].textContent = s.personalization;
    // power menu
    const pItems = $$('#power-menu .flyout-item span:last-child');
    if (pItems[0]) pItems[0].textContent = s.lock;
    if (pItems[1]) pItems[1].textContent = s.sleep;
    if (pItems[2]) pItems[2].textContent = s.restart;
    if (pItems[3]) pItems[3].textContent = s.shutdown;
    // tray lang
    $('#tray-lang').textContent = S.language === 'en' ? 'ENG' : 'РУС';
    // re-render icons/text
    renderDesktopIcons();
    renderStartMenu();
    renderTaskbarApps();
    // update window titles
    state.windows.forEach((w) => {
      const meta = getAppMeta(w.app);
      if (meta) { const tEl = w.el.querySelector('.win-title-text'); if (tEl) tEl.textContent = meta.title(); }
    });
    // rebuild settings nav labels in open settings windows
    $$('.win[data-app="settings"]').forEach(win => {
      const nav = $('.settings-nav-pane', win);
      if (nav) {
        const prof = nav.querySelector('.settings-profile');
        nav.innerHTML = (prof ? prof.outerHTML : '') + settingsNav();
        // rebind nav
        const body = $('.win-body', win);
        $$('.settings-nav-item', win).forEach(btn => btn.addEventListener('click', () => renderSettingsPage(body, btn.dataset.sp)));
        const page = body.dataset.settingsPage || 'system';
        renderSettingsPage(body, page);
      }
    });
  }

  function applyScale() {
    // simple UI scale using zoom-like font sizing on root
    const s = Number(S.scale || 100);
    document.documentElement.style.fontSize = (13 * s / 100) + 'px';
  }

  function showLockScreen() {
    hideOverlays();
    const el = document.createElement('div');
    el.className = 'overlay-screen';
    el.id = 'lock-screen';
    const d = getNowParts();
    el.innerHTML = `
      <div class="lock-time" id="lock-time">${formatTime(d,{seconds:false})}</div>
      <div class="lock-date" id="lock-date">${formatDateLong(d)}</div>
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:8px;">
        <div class="user-avatar" style="width:56px;height:56px;font-size:20px;">${escapeHtml((S.userName||'U').charAt(0).toUpperCase())}</div>
        <div style="font-size:18px;color:#f2efef;">${escapeHtml(S.userName)}</div>
      </div>
      <button class="btn primary" id="unlock-btn" style="margin-top:18px;min-width:120px;justify-content:center;">${S.language==='en'?'Sign in':'Войти'}</button>
      <div class="lock-hint">${S.language==='en'?'Click to unlock':'Нажмите для входа'}</div>
    `;
    document.body.appendChild(el);
    $('#unlock-btn', el).addEventListener('click', () => el.remove());
    el.addEventListener('keydown', (e) => { if (e.key==='Enter' || e.key===' ') el.remove(); });
  }

  function showPowerOverlay(mode) {
    hideOverlays();
    const el = document.createElement('div');
    el.className = 'overlay-screen';
    el.id = 'power-screen';
    const msg = mode === 'restart'
      ? (S.language==='en'?'Restarting...':'Перезагрузка...')
      : (S.language==='en'?'Shutting down...':'Завершение работы...');
    el.innerHTML = `
      <div style="margin-bottom:18px;color:#c46a6a;">${svg('<path fill="currentColor" stroke="none" d="M12 2C12 2 4.5 11 4.5 15.2C4.5 19.508 7.858 23 12 23C16.142 23 19.5 19.508 19.5 15.2C19.5 11 12 2 12 2Z"/>',72)}</div>
      <div style="font-size:28px;font-weight:600;letter-spacing:4px;margin-bottom:10px;">BLOOD <span style="color:#b83a3a;">OS</span></div>
      <div style="font-size:14px;color:#a8a0a0;margin-bottom:22px;">${msg}</div>
      <div style="display:flex;gap:10px;">
        <button class="btn primary" id="power-confirm">${S.language==='en'?'Continue':'Продолжить'}</button>
        <button class="btn" id="power-cancel">${S.language==='en'?'Cancel':'Отмена'}</button>
      </div>
    `;
    document.body.appendChild(el);
    $('#power-confirm', el).addEventListener('click', () => {
      if (mode === 'restart') location.reload();
      else {
        el.innerHTML = `
          <div style="margin-bottom:18px;color:#c46a6a;">${svg('<path fill="currentColor" stroke="none" d="M12 2C12 2 4.5 11 4.5 15.2C4.5 19.508 7.858 23 12 23C16.142 23 19.5 19.508 19.5 15.2C19.5 11 12 2 12 2Z"/>',72)}</div>
          <div style="font-size:28px;font-weight:600;letter-spacing:4px;margin-bottom:10px;">BLOOD <span style="color:#b83a3a;">OS</span></div>
          <div style="font-size:14px;color:#a8a0a0;margin-bottom:22px;">${S.language==='en'?'System is off.':'Система выключена.'}</div>
          <button class="btn primary" id="power-on">${S.language==='en'?'Turn on':'Включить'}</button>
        `;
        $('#power-on', el).addEventListener('click', () => location.reload());
      }
    });
    $('#power-cancel', el).addEventListener('click', () => el.remove());
  }

  function showSleepScreen() {
    hideOverlays();
    const el = document.createElement('div');
    el.className = 'overlay-screen';
    el.id = 'sleep-screen';
    el.style.background = '#000';
    el.innerHTML = `<div style="color:#6a6464;font-size:13px;">${S.language==='en'?'Sleep mode. Click to wake.':'Спящий режим. Нажмите, чтобы выйти.'}</div>`;
    el.addEventListener('click', () => el.remove());
    document.body.appendChild(el);
  }

  function hideOverlays() {
    ['lock-screen','power-screen','sleep-screen'].forEach(id => { const n = document.getElementById(id); if (n) n.remove(); });
  }

  function setupContextMenu() {
    // bind icon svgs in context menu
    $('#ctx-ico-refresh').innerHTML = I.refresh(16);
    $('#ctx-ico-folder').innerHTML = I.newFolder(16);
    $('#ctx-ico-file').innerHTML = I.newFile(16);
    $('#ctx-ico-display').innerHTML = I.display(16);
    $('#ctx-ico-personalize').innerHTML = I.personalize(16);

    const menu = $('#context-menu');
    $('#desktop').addEventListener('contextmenu', (e) => {
      if (e.target.closest('.win') || e.target.closest('#taskbar') || e.target.closest('#start-menu')) return;
      e.preventDefault();
      menu.classList.remove('hidden');
      menu.style.left = '0px'; menu.style.top = '0px';
      const r = menu.getBoundingClientRect();
      menu.style.left = clamp(e.clientX, 6, window.innerWidth - r.width - 6) + 'px';
      menu.style.top = clamp(e.clientY, 6, window.innerHeight - 56 - r.height) + 'px';
    });

    menu.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]'); if (!btn) return;
      const a = btn.dataset.action;
      menu.classList.add('hidden');
      if (a === 'refresh') { renderDesktopIcons(); applySettingsToDom(); }
      if (a === 'new-folder') {
        const desktop = getNode(['C:','Users','User','Desktop']);
        if (desktop) { let name='Новая папка', n=2; while (desktop.children[name]) name = `Новая папка (${n++})`; desktop.children[name] = {type:'dir',children:{},modified:nowDateStr()}; }
        openApp('explorer', { path: ['C:','Users','User','Desktop'] });
      }
      if (a === 'new-file') {
        const desktop = getNode(['C:','Users','User','Desktop']);
        if (desktop) { let name='Новый файл.txt', n=2; while (desktop.children[name]) name = `Новый файл (${n++}).txt`; desktop.children[name] = {type:'file',content:'',size:0,modified:nowDateStr()}; }
        openApp('explorer', { path: ['C:','Users','User','Desktop'] });
      }
      if (a === 'display-settings') openApp('settings', { page: 'system' });
      if (a === 'personalize') openApp('settings', { page: 'personalization' });
    });
  }

  function setupShell() {
    // Start
    $('#start-search-ico').innerHTML = I.search(16);
    $('#start-power-ico').innerHTML = I.power(18);
    $('#start-btn').addEventListener('click', (e) => { e.stopPropagation(); toggleStart(); });
    $('#tb-search-btn').addEventListener('click', (e) => { e.stopPropagation(); toggleStart(true); });
    $('#start-search').addEventListener('input', (e) => filterStartApps(e.target.value));
    $('#start-search').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const first = $$('.start-app-tile', $('#start-pinned')).find(b => b.style.display !== 'none');
        if (first) { openApp(first.dataset.app); toggleStart(false); }
      }
      if (e.key === 'Escape') toggleStart(false);
    });
    $('#start-user-btn').addEventListener('click', () => { openApp('settings', { page: 'accounts' }); toggleStart(false); });
    $('#start-all-apps-btn').addEventListener('click', () => {
      const btn = $('#start-all-apps-btn');
      const showingAll = btn.dataset.mode === 'all';
      if (showingAll) {
        btn.dataset.mode = 'pinned';
        btn.textContent = t('allApps');
        renderStartMenu();
        return;
      }
      btn.dataset.mode = 'all';
      btn.textContent = S.language === 'en' ? 'Back' : 'Назад';
      // show all apps in pinned grid
      const pinnedWrap = $('#start-pinned');
      const all = Object.keys(APPS);
      pinnedWrap.innerHTML = all.map(id => {
        const meta = getAppMeta(id); if (!meta) return '';
        return `<button class="start-app-tile" data-app="${id}">
          <span class="sa-ico">${meta.icon(28)}</span>
          <span class="sa-name">${escapeHtml(meta.title())}</span>
        </button>`;
      }).join('');
      $$('.start-app-tile', pinnedWrap).forEach(b => b.addEventListener('click', () => { openApp(b.dataset.app); toggleStart(false); }));
    });

    // Power
    $$('#power-menu [data-fly-ico]').forEach(el => {
      const map = { lock: I.lock, sleep: I.sleep, restart: I.restart, shutdown: I.shutdown };
      const fn = map[el.dataset.flyIco];
      if (fn) el.innerHTML = fn(16);
    });
    $('#start-power-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      const pm = $('#power-menu');
      const open = pm.classList.contains('hidden');
      pm.classList.toggle('hidden', !open);
      if (open) {
        const r = $('#start-power-btn').getBoundingClientRect();
        pm.style.left = Math.min(r.left, window.innerWidth - 240) + 'px';
        pm.style.top = (r.top - 170) + 'px';
      }
    });
    $$('#power-menu [data-power]').forEach(btn => btn.addEventListener('click', () => {
      const action = btn.dataset.power;
      $('#power-menu').classList.add('hidden');
      toggleStart(false);
      if (action === 'lock') showLockScreen();
      if (action === 'sleep') showSleepScreen();
      if (action === 'restart') showPowerOverlay('restart');
      if (action === 'shutdown') showPowerOverlay('shutdown');
    }));

    // Tray / quick settings
    $('#tray-quick-btn').addEventListener('click', (e) => { e.stopPropagation(); togglePanel('quick-settings'); });
    $('#tray-clock-btn').addEventListener('click', (e) => { e.stopPropagation(); togglePanel('calendar-panel'); });
    $('#tray-lang').addEventListener('click', () => { setSetting('language', S.language === 'ru' ? 'en' : 'ru'); rebuildShellText(); });

    // Quick settings icons
    $('#qs-ico-wifi').innerHTML = I.wifi(18);
    $('#qs-ico-bt').innerHTML = I.bluetooth(18);
    $('#qs-ico-night').innerHTML = I.night(18);
    $('#qs-ico-focus').innerHTML = I.focus(18);
    $('#qs-ico-vol').innerHTML = I.volume(18);
    $('#qs-ico-bright').innerHTML = I.brightness(18);
    $('#qs-ico-settings').innerHTML = I.settings(18);
    $('#qs-battery').innerHTML = I.battery(18) + '<span>84%</span>';

    $$('.qs-tile[data-qs]').forEach(tile => tile.addEventListener('click', () => {
      const k = tile.dataset.qs;
      if (k === 'wifi') setSetting('wifi', !S.wifi);
      if (k === 'bluetooth') setSetting('bluetooth', !S.bluetooth);
      if (k === 'night') setSetting('nightLight', !S.nightLight);
      if (k === 'focus') setSetting('focusAssist', !S.focusAssist);
      syncTray();
    }));
    $('#qs-volume').addEventListener('input', (e) => { setSetting('volume', Number(e.target.value)); syncTray(); });
    $('#qs-brightness').addEventListener('input', (e) => { setSetting('brightness', Number(e.target.value)); syncTray(); });
    $('#qs-open-settings').addEventListener('click', () => { togglePanel('quick-settings'); openApp('settings'); });

    // Calendar panel
    $('#cal-prev').addEventListener('click', () => { state.calMonth = new Date(state.calMonth.getFullYear(), state.calMonth.getMonth()-1, 1); renderCalendarPanel(); });
    $('#cal-next').addEventListener('click', () => { state.calMonth = new Date(state.calMonth.getFullYear(), state.calMonth.getMonth()+1, 1); renderCalendarPanel(); });

    // Global click handling
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#context-menu')) $('#context-menu').classList.add('hidden');
      if (!e.target.closest('#start-menu') && !e.target.closest('#start-btn') && !e.target.closest('#tb-search-btn')) toggleStart(false);
      if (!e.target.closest('#power-menu') && !e.target.closest('#start-power-btn')) $('#power-menu').classList.add('hidden');
      if (!e.target.closest('#quick-settings') && !e.target.closest('#tray-quick-btn')) $('#quick-settings').classList.add('hidden');
      if (!e.target.closest('#calendar-panel') && !e.target.closest('#tray-clock-btn')) $('#calendar-panel').classList.add('hidden');
    });

    // Desktop click clears selection
    $('#desktop').addEventListener('mousedown', (e) => {
      if (e.target.closest('.desktop-icon') || e.target.closest('.win') || e.target.closest('.context-menu')) return;
      $$('.desktop-icon').forEach(i => i.classList.remove('selected'));
    });

    // Keyboard
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        toggleStart(false);
        $('#context-menu').classList.add('hidden');
        $('#quick-settings').classList.add('hidden');
        $('#calendar-panel').classList.add('hidden');
        $('#power-menu').classList.add('hidden');
      }
      if (e.ctrlKey && e.key === 'Escape') { e.preventDefault(); toggleStart(); }
    });

    // Taskbar center alignment
    applyTaskbarAlignment();
  }

  function applyTaskbarAlignment() {
    const tb = $('#taskbar');
    if (S.taskbarAlign === 'left') {
      tb.style.gridTemplateColumns = 'auto 1fr auto';
      $('.taskbar-center').style.justifySelf = 'start';
    } else {
      tb.style.gridTemplateColumns = '1fr auto 1fr';
      $('.taskbar-center').style.justifySelf = 'center';
    }
  }

  // override setSetting to also handle layout-affecting keys
  const _setSetting = setSetting;
  // (setSetting already defined above; patch by wrapping)
  // We'll just handle in applySettingsToDom calls; taskbar alignment needs explicit call.

  // ---------- Init ----------
  function init() {
    applyScale();
    applySettingsToDom();
    renderDesktopIcons();
    renderStartMenu();
    setupContextMenu();
    setupShell();
    renderTaskbarApps();
    updateClock();
    setInterval(updateClock, 1000);
    boot();

    // open settings on first feel
    setTimeout(() => {
      const wait = setInterval(() => {
        if (state.booted) { clearInterval(wait); openApp('about'); }
      }, 150);
      setTimeout(() => clearInterval(wait), 4000);
    }, 1600);
  }

  // Patch applySettingsToDom to include alignment
  const _apply = applySettingsToDom;
  applySettingsToDom = function() {
    _apply();
    applyTaskbarAlignment();
    // rebuild quick settings icon states
    syncTray();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();


