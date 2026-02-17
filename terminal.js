;(function () {
  'use strict';

  /* ---------- DOM refs ---------- */
  const body   = document.getElementById('terminal-body');
  const output = document.getElementById('output');
  const input  = document.getElementById('terminal-input');

  /* ---------- State ---------- */
  const history  = [];
  let historyIdx = -1;

  const fs = {
    type: 'dir', desc: 'root',
    children: {
      'home': {
        type: 'dir', desc: 'Home',
        children: {
          'guest': {
            type: 'dir', desc: 'Домашняя директория',
            children: {
              'about.txt': {
                type: 'file', desc: 'Обо мне',
                content: [
                  '<span class="line--accent">╭──────────────────────────────────────────────────────────────╮</span>',
                  '<span class="line--accent">                             about.txt                       </span>',
                  '<span class="line--accent">                                                             </span>',
                  '<span class="line--accent"> Меня зовут Алексей. Я разработчик ПО с фокусом на мобильные </span>',
                  '<span class="line--accent"> технологии и интерактивные приложения. Окончил бакалавриат  </span>',
                  '<span class="line--accent"> по направлению «Программное сопровождение игровой компьютерной</span>',
                  '<span class="line--accent"> индустрии» с отличием и продолжаю обучение в магистратуре   </span>',
                  '<span class="line--accent"> по специализации «Мобильные технологии», углубляя           </span>',
                  '<span class="line--accent"> компетенции в архитектуре и современных подходах к разработке.</span>',
                  '<span class="line--accent">                                                              </span>',
                  '<span class="line--accent"> Специализируюсь на мобильных приложениях на Unity для Android,</span>',
                  '<span class="line--accent"> проектировании клиент-серверных решений и масштабируемой    </span>',
                  '<span class="line--accent"> архитектуре. Опыт внедрения аналитики, работы с локальными  </span>',
                  '<span class="line--accent"> базами данных, настройки WebSocket и разработки внутренних  </span>',
                  '<span class="line--accent"> инструментов администрирования. Уделяю внимание качеству кода</span>',
                  '<span class="line--accent"> и долгосрочной поддерживаемости проектов.                   </span>',
                  '<span class="line--accent">                                                              </span>',
                  '<span class="line--accent"> Работаю как самостоятельно, так и в команде с использованием</span>',
                  '<span class="line--accent"> Scrum, Jira и GitLab. Системно подхожу к процессам,         </span>',
                  '<span class="line--accent"> ориентирован на результат и техническую устойчивость решений.</span>',
                  '<span class="line--accent">                                                              </span>',
                  '<span class="line--accent"> Открыт к сотрудничеству и участию в проектах, требующих     </span>',
                  '<span class="line--accent"> высокой технической экспертизы и продуманной архитектуры.   </span>',
                  '<span class="line--accent">╰──────────────────────────────────────────────────────────────╯</span>',
                ]
              },
              'skills.md': {
                type: 'file', desc: 'Навыки',
                content: [
                  '<span class="line--yellow"># Навыки</span>',
                  '',
                  '<span class="line--cyan">Languages:</span>  C# · JavaScript · Python · SQL · JSON · Go (learning)',
                  '<span class="line--cyan">Tools & Frameworks:</span>   Unity3D · Android Studio · WebSocket · REST APIs · SQLite · CockroachDB · Mobile App Analytics · Git / GitLab · Jira',
                  '<span class="line--cyan">Other:</span>    Adobe Audition · Procedural Generation · UX/UI Guidelines · Architecture Design · Code Quality & Maintainability',
                ]
              },
              'contacts.cfg': {
                type: 'file', desc: 'Контакты',
                content: [
                  '<span class="line--yellow">[contacts]</span>',
                  '<span class="line--cyan">discord</span>    = <span class="line--green">lehasex</span>',
                  '<span class="line--cyan">telegram</span> = <span class="line--green">@lehasex</span>',
                  '<span class="line--cyan">github</span>   = <span class="line--green">github.com/lehasex</span>',
                ]
              },
              'resume.pdf': {
                type: 'file', desc: 'Резюме',
                content: [
                  '<span class="line--info">[ Бинарный файл — скачивание недоступно 😉 ]</span>',
                ]
              },
              'projects': {
                type: 'dir', desc: 'Мои проекты',
                children: {
                  'adminpanel': {
                    type: 'dir', desc: 'Админ-панель для серверов RUST',
                    children: {
                      'README.md': {
                        type: 'file', desc: 'Описание проекта',
                        content: [
                          '<span class="line--yellow"># Oxide.Ext.AdminPanel</span>',
                          '',
                          '<span class="line--info">Расширение для игрового сервера на C# с веб-панелью администратора.</span>',
                          '<span class="line--info">Стек: C#, Oxide/uMod, HttpListener, WebSocket (Fleck).</span>',
                          '<span class="line--cyan">Status:</span> <span class="line--yellow">⚙ Development</span>',

                        ]
                      },
                      'fetchperf.js': {
                        type: 'file', desc: 'Fetch performance',
                        content: [
                          '<span class="line--yellow">// fetchperf.js</span>',
                          '<span class="line--info">fetch("http://localhost/adminpanel/api/server/performance")</span>',
                          '<span class="line--info">  .then(response => response.json())</span>',
                          '<span class="line--info">  .then(data => {</span>',
                          '<span class="line--info">    console.log("Server performance:", data);</span>',
                          '<span class="line--info">  })</span>',
                          '<span class="line--info">  .catch(error => {</span>',
                          '<span class="line--info">    console.error("Failed to fetch performance data:", error);</span>',
                          '<span class="line--info">  });</span>',
                        ]
                      }
                    }
                  },
                  'necroisle': {
                    type: 'dir', desc: 'Игра в жанре Survival',
                    children: {
                      'README.md': {
                        type: 'file', desc: 'Описание игры',
                        content: [
                          '<span class="line--yellow"># Necroisle</span>',
                          '',
                          '<span class="line--info">Игра с процедурно-генерируемым миром и cartoon-стилистикой.</span>',
                          '<span class="line--info">Стек: C#, Unity, Lua (для модификаций).</span>',
                          '<span class="line--cyan">Status:</span> <span class="line--yellow">⚙ Development</span>',
                        ]
                      }
                    }
                  },
                  'humanizer': {
                    type: 'dir', desc: 'Умный синонимайзер',
                    children: {
                      'README.md': {
                        type: 'file', desc: 'Описание проекта',
                        content: [
                          '<span class="line--info">Онлайн‑инструмент для перефразирования и улучшения русского текста.</span>',
                          '<span class="line--info">Стек: HTML, CSS, JavaScript, transformers.js (in‑browser AI).</span>',
                          '<span class="line--info">Данные: локальная база синонимов в public/synonyms/.</span>',
                          '<span class="line--cyan">Режимы:</span> <span class="line--yellow">Перефраз / Словарь / Контекст</span>',
                          '<span class="line--cyan">AI:</span> <span class="line--yellow">Раунд‑трип ru→en→ru через OPUS‑MT (квантованные модели)</span>',
                          '<span class="line--cyan">Запуск:</span> <span class="line--yellow">python -m http.server 8080 → http://localhost:8080</span>',
                          '<span class="line--cyan">Status:</span> <span class="line--yellow">⚙ Preproduction</span>',
                        ]
                      }
                    }
                  }
                }
              },
              '.secret': {
                type: 'file', desc: '🤫',
                content: [
                  '<span class="line--accent">Nothing here...</span>',
                ]
              }
            }
          }
        }
      }
    }
  };

  /* e.g. ['home', 'guest'] = /home/guest */
  let cwd = ['home', 'guest'];

  /** Resolve a node in the FS tree by an array of segments */
  function resolveNode(segments) {
    let node = fs;
    for (const seg of segments) {
      if (!node || node.type !== 'dir' || !node.children[seg]) return null;
      node = node.children[seg];
    }
    return node;
  }

  /** Get the current directory node */
  function cwdNode() {
    return resolveNode(cwd);
  }

  /** Return the "display path" — replaces /home/guest with ~ */
  function displayPath() {
    const full = '/' + cwd.join('/');
    if (full === '/home/guest') return '~';
    if (full.startsWith('/home/guest/')) return '~' + full.slice('/home/guest'.length);
    return full || '/';
  }

  /** Resolve a user-typed path (absolute or relative) into segments array.
   *  Returns null if invalid. */
  function resolvePath(input) {
    let segments;
    if (input.startsWith('/')) {
      // Absolute
      segments = input.split('/').filter(Boolean);
    } else {
      // Relative to cwd
      segments = [...cwd, ...input.split('/').filter(Boolean)];
    }
    // Process . and ..
    const resolved = [];
    for (const seg of segments) {
      if (seg === '.') continue;
      if (seg === '..') { resolved.pop(); continue; }
      resolved.push(seg);
    }
    return resolved;
  }

  /** Update the live prompt path in the input line */
  function updatePrompt() {
    const pathEl = document.querySelector('#input-line .prompt-path');
    if (pathEl) pathEl.textContent = displayPath();
  }

  /* ========================================================
   *  COMMAND REGISTRY
   * ======================================================== */
  const commands = {};

  /* ---------- help ---------- */
  commands['help'] = {
    description: 'Показать список доступных команд',
    action() {
      const lines = [
        '<span class="line--accent">Доступные команды:</span>',
        '<div class="line--sep"></div>',
        '<div class="output-table">'
      ];
      const sorted = Object.keys(commands).sort();
      for (const name of sorted) {
        const cmd = commands[name];
        if (cmd.hidden) continue;
        lines.push(
          `<span class="key">${name}</span><span class="val">${cmd.description || ''}</span>`
        );
      }
      lines.push('</div>');
      lines.push('<span class="line--info">Введите имя команды для выполнения.</span>');
      return lines.join('\n');
    }
  };
  commands['?'] = { ...commands['help'], hidden: true };

  /* ---------- clear ---------- */
  commands['clear'] = {
    description: 'Очистить терминал',
    action() {
      output.innerHTML = '';
      return null; // ничего не печатаем
    }
  };

  /* ---------- whoami ---------- */
  commands['whoami'] = {
    description: 'Кто ты?',
    action() {
      return '<span class="line--green">guest</span>';
    }
  };

  /* ---------- hostname ---------- */
  commands['hostname'] = {
    description: 'Имя хоста',
    action() {
      return '<span class="line--cyan">lehasex.dev</span>';
    }
  };

  /* ---------- date ---------- */
  commands['date'] = {
    description: 'Текущая дата и время',
    action() {
      return `<span class="line--yellow">${new Date().toLocaleString('ru-RU')}</span>`;
    }
  };

  /* ---------- echo ---------- */
  commands['echo'] = {
    description: 'Вывести текст',
    usage: 'echo <текст>',
    action(args) {
      return args.length ? escapeHtml(args.join(' ')) : '';
    }
  };

  /* ---------- ls ---------- */
  commands['ls'] = {
    description: 'Список файлов в текущей директории',
    usage: 'ls [путь]',
    action(args) {
      const target = args[0] ? resolvePath(args[0]) : [...cwd];
      const node = resolveNode(target);
      if (!node) return `<span class="line--error">ls: cannot access '${escapeHtml(args[0])}': No such file or directory</span>`;
      if (node.type === 'file') {
        return `<span class="line--green">${escapeHtml(args[0])}</span>`;
      }
      const entries = Object.keys(node.children);
      if (!entries.length) return '<span class="line--info">(пусто)</span>';
      let html = '<div class="output-table">';
      for (const name of entries) {
        const child = node.children[name];
        const isDir = child.type === 'dir';
        const color = isDir ? 'line--cyan' : 'line--green';
        const suffix = isDir ? '/' : '';
        html += `<span class="key"><span class="${color}">${escapeHtml(name)}${suffix}</span></span><span class="val">${child.desc || ''}</span>`;
      }
      html += '</div>';
      return html;
    }
  };

  /* ---------- cat ---------- */
  commands['cat'] = {
    description: 'Прочитать файл',
    usage: 'cat <filename>',
    action(args) {
      const name = args[0];
      if (!name) return '<span class="line--error">cat: укажите имя файла. Используйте ls для списка.</span>';

      if (name === '/etc/passwd') {
        const lines = [
          '<span class="line--info">root:x:0:0:root:/root:/bin/bash</span>',
          '<span class="line--info">daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin</span>',
          '<span class="line--info">bin:x:2:2:bin:/bin:/usr/sbin/nologin</span>',
          '<span class="line--info">guest:x:1000:1000:Guest User:/home/guest:/bin/bash</span>',
          '<span class="line--info">nobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin</span>',
        ];
        return lines.join('\n');
      }

      if (name === '~/.bash_history' || name === '.bash_history' || name === '/home/guest/.bash_history') {
        const hist = [
          'ls -la',
          'cd projects/webapp',
          'git status',
          'code .',
          'npm run build',
          'docker-compose up -d',
          'ssh user@server.lehasex.com',
          'htop',
          'cat about.txt',
          'echo "deploy: success"'
        ];
        return hist.map(l => `<span class="line--info">${escapeHtml(l)}</span>`).join('\n');
      }

      const segments = resolvePath(name);
      const node = resolveNode(segments);
      if (!node) return `<span class="line--error">cat: ${escapeHtml(name)}: No such file or directory</span>`;
      if (node.type === 'dir') return `<span class="line--error">cat: ${escapeHtml(name)}: Is a directory</span>`;
      return node.content.join('\n');
    }
  };

  /* ---------- tree ---------- */
  commands['tree'] = {
    description: 'Показать дерево файлов',
    usage: 'tree [путь]',
    action(args) {
      const target = args[0] ? resolvePath(args[0]) : [...cwd];
      const node = resolveNode(target);
      if (!node) return `<span class="line--error">tree: '${escapeHtml(args[0])}': No such directory</span>`;
      if (node.type !== 'dir') return `<span class="line--error">tree: '${escapeHtml(args[0])}': Not a directory</span>`;

      const lines = [];
      const dirName = target.length ? target[target.length - 1] : '/';
      lines.push(`<span class="line--cyan">${escapeHtml(dirName)}/</span>`);

      function walk(dir, prefix) {
        const entries = Object.keys(dir.children);
        entries.forEach((name, i) => {
          const isLast = i === entries.length - 1;
          const connector = isLast ? '└── ' : '├── ';
          const child = dir.children[name];
          const isDir = child.type === 'dir';
          const color = isDir ? 'line--cyan' : 'line--green';
          const suffix = isDir ? '/' : '';
          lines.push(`<span class="line--info">${prefix}${connector}</span><span class="${color}">${escapeHtml(name)}${suffix}</span>`);
          if (isDir) {
            const nextPrefix = prefix + (isLast ? '    ' : '│   ');
            walk(child, nextPrefix);
          }
        });
      }

      walk(node, '');
      return lines.join('\n');
    }
  };

  /* ---------- cd ---------- */
  commands['cd'] = {
    description: 'Сменить директорию',
    usage: 'cd <путь>',
    action(args) {
      // cd без аргументов или cd ~ → домашняя
      if (!args.length || args[0] === '~') {
        cwd = ['home', 'guest'];
        updatePrompt();
        return null;
      }

      // Поддержка cd ~/...
      let target = args[0];
      if (target.startsWith('~/')) {
        target = '/home/guest/' + target.slice(2);
      } else if (target === '~') {
        target = '/home/guest';
      }

      const segments = resolvePath(target);
      const node = resolveNode(segments);

      if (!node) return `<span class="line--error">cd: no such file or directory: ${escapeHtml(args[0])}</span>`;
      if (node.type !== 'dir') return `<span class="line--error">cd: not a directory: ${escapeHtml(args[0])}</span>`;

      cwd = segments;
      updatePrompt();
      return null;
    }
  };

  /* ---------- pwd ---------- */
  commands['pwd'] = {
    description: 'Текущая директория',
    action() {
      return `<span class="line--cyan">/${cwd.join('/')}</span>`;
    }
  };

  /* ---------- uname ---------- */
  commands['uname'] = {
    description: 'Информация о системе',
    hidden: true,
    action(args) {
      if (args.includes('-a')) {
        return '<span class="line--info">lehasexOS 1.0.0 lehasex.dev x86_64 GNU/Linux — powered by HTML+CSS+JS</span>';
      }
      return '<span class="line--info">lehasexOS</span>';
    }
  };

  /* ---------- neofetch ---------- */
  commands['neofetch'] = {
    description: 'Показать информацию о системе',
    action() {
      const accent = 'line--accent';
      const cyan   = 'line--cyan';
      const green  = 'line--green';
      const yellow = 'line--yellow';
      const info   = 'line--info';

      const ua = navigator.userAgent;

      // OS
      let os = 'Unknown';
      if (/Windows NT 10/.test(ua)) os = ua.includes('Windows NT 10.0') ? 'Windows 10/11' : 'Windows 10';
      else if (/Windows NT 6\.3/.test(ua)) os = 'Windows 8.1';
      else if (/Windows NT 6\.1/.test(ua)) os = 'Windows 7';
      else if (/Mac OS X ([\d_]+)/.test(ua)) {
        const ver = ua.match(/Mac OS X ([\d_]+)/)[1].replace(/_/g, '.');
        os = 'macOS ' + ver;
      }
      else if (/CrOS/.test(ua)) os = 'Chrome OS';
      else if (/Android ([\d.]+)/.test(ua)) os = 'Android ' + ua.match(/Android ([\d.]+)/)[1];
      else if (/iPhone OS ([\d_]+)/.test(ua)) os = 'iOS ' + ua.match(/iPhone OS ([\d_]+)/)[1].replace(/_/g, '.');
      else if (/iPad/.test(ua)) os = 'iPadOS';
      else if (/Linux/.test(ua)) os = 'Linux';

      // Browser
      let browser = 'Unknown';
      if (/Edg\/([\d.]+)/.test(ua)) browser = 'Edge ' + ua.match(/Edg\/([\d.]+)/)[1];
      else if (/OPR\/([\d.]+)/.test(ua)) browser = 'Opera ' + ua.match(/OPR\/([\d.]+)/)[1];
      else if (/YaBrowser\/([\d.]+)/.test(ua)) browser = 'Yandex ' + ua.match(/YaBrowser\/([\d.]+)/)[1];
      else if (/Firefox\/([\d.]+)/.test(ua)) browser = 'Firefox ' + ua.match(/Firefox\/([\d.]+)/)[1];
      else if (/Chrome\/([\d.]+)/.test(ua)) browser = 'Chrome ' + ua.match(/Chrome\/([\d.]+)/)[1];
      else if (/Safari\/([\d.]+)/.test(ua) && /Version\/([\d.]+)/.test(ua)) browser = 'Safari ' + ua.match(/Version\/([\d.]+)/)[1];

      // Platform / arch
      const platform = navigator.platform || 'Unknown';

      // Screen
      const screen = `${window.screen.width}x${window.screen.height}`;
      const dpr = window.devicePixelRatio ? ` @${window.devicePixelRatio}x` : '';

      // Viewport
      const viewport = `${window.innerWidth}x${window.innerHeight}`;

      // Cores
      const cores = navigator.hardwareConcurrency ? navigator.hardwareConcurrency + ' cores' : '?';

      // RAM (navigator.deviceMemory — Chrome only, approx GB)
      const ram = navigator.deviceMemory ? navigator.deviceMemory + ' GB (approx)' : 'N/A';

      // Language
      const lang = navigator.language || 'N/A';

      // Connection (Network Information API — Chrome)
      let net = 'N/A';
      if (navigator.connection) {
        const c = navigator.connection;
        net = (c.effectiveType || '?').toUpperCase();
        if (c.downlink) net += ` ↓${c.downlink} Mbps`;
      }

      // Touch
      const touch = ('ontouchstart' in window || navigator.maxTouchPoints > 0) ? 'Yes' : 'No';

      // GPU (via WebGL)
      let gpu = 'N/A';
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (gl) {
          const ext = gl.getExtension('WEBGL_debug_renderer_info');
          if (ext) gpu = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
        }
      } catch(e) {}

      // Uptime (page open time)
      let uptime = 'just now';
      if (performance && performance.now) {
        const sec = Math.floor(performance.now() / 1000);
        if (sec >= 3600) uptime = Math.floor(sec/3600) + 'h ' + Math.floor((sec%3600)/60) + 'm';
        else if (sec >= 60) uptime = Math.floor(sec/60) + 'm ' + (sec%60) + 's';
        else uptime = sec + 's';
      }

      const B = 'bl'; // blood-letter class

      const lines = [
        `<span class="nf-wrap"><span class="nf-logo"><span class="${B}"> ██${dr(3)}      ██████ </span></span></span>  <span class="${cyan}">guest</span><span class="${info}">@</span><span class="${green}">lehasex.dev</span>`,
        `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">${dr(3)}██${dr(2)}    ${dr(2)}██    ${dr(2)} </span></span></span>  <span class="${info}">─────────────────────────────</span>`,
        `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">${dr(2)}██${dr(1)}    ${dr(1)} ${dr(3)}██▄   </span></span></span>  <span class="${yellow}">OS:</span>        <span class="${info}">${escapeHtml(truncate(os))}</span>`,
        `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">${dr(2)}██${dr(1)}      ${dr(2)}   ██${dr(2)}</span></span></span>  <span class="${yellow}">Platform:</span>  <span class="${info}">${escapeHtml(truncate(platform))}</span>`,
        `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">${dr(1)}██████${dr(2)}${dr(2)}██████${dr(2)}${dr(2)}</span></span></span>  <span class="${yellow}">Browser:</span>   <span class="${info}">${escapeHtml(truncate(browser))}</span>`,
        `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">${dr(1)} ${dr(2)}${dr(3)}  ${dr(1)}${dr(2)} ${dr(2)}${dr(3)}${dr(2)} ${dr(2)} ${dr(1)}</span></span></span>   <span class="${yellow}">GPU:</span>       <span class="${info}">${escapeHtml(truncate(gpu))}</span>`,
        `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">${dr(1)} ${dr(1)} ${dr(2)}  ${dr(1)}${dr(1)} ${dr(1)}${dr(2)}  ${dr(1)} ${dr(1)}</span></span></span>  <span class="${yellow}">CPU:</span>       <span class="${info}">${escapeHtml(truncate(cores))}</span>`,
        `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">  ${dr(1)} ${dr(1)}   ${dr(1)}  ${dr(1)}  ${dr(1)}  </span></span></span>  <span class="${yellow}">RAM:</span>       <span class="${info}">${escapeHtml(truncate(ram))}</span>`,
        `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">    ${dr(1)}  ${dr(1)}      ${dr(1)}  </span></span></span>  <span class="${yellow}">Display:</span>   <span class="${info}">${escapeHtml(truncate(screen + dpr))}</span>`,
        `                   <span class="${yellow}">Viewport:</span>  <span class="${info}">${escapeHtml(truncate(viewport))}</span>`,
        `                   <span class="${yellow}">Touch:</span>     <span class="${info}">${touch}</span>`,
        `                   <span class="${yellow}">Network:</span>   <span class="${info}">${escapeHtml(truncate(net))}</span>`,
        `<span style="background:#dc2626;color:#dc2626">██</span><span style="background:#991b1b;color:#991b1b">██</span><span style="background:#7f1d1d;color:#7f1d1d">██</span><span style="background:#450a0a;color:#450a0a">██</span><span style="background:#1c1917;color:#1c1917">██</span>         <span class="${yellow}">Language:</span>  <span class="${info}">${escapeHtml(truncate(lang))}</span>`,
        `                   <span class="${yellow}">Uptime:</span>    <span class="${info}">${escapeHtml(truncate(uptime))}</span>`,
        ``,
      ];
      return lines.join('\n');
    }
  };

  /* ---------- history ---------- */
  commands['history'] = {
    description: 'История введённых команд',
    action() {
      if (!history.length) return '<span class="line--info">История пуста.</span>';
      return history
        .map((cmd, i) => `<span class="line--info"> ${String(i + 1).padStart(4)}  ${escapeHtml(cmd)}</span>`)
        .join('\n');
    }
  };

  /* ---------- banner (motd) ---------- */
  commands['banner'] = {
    description: 'Показать приветственный баннер',
    action() {
      return getBanner();
    }
  };

  /* ---------- sudo ---------- */
  commands['sudo'] = {
    description: '🤫',
    hidden: true,
    action() {
      return '<span class="line--error">Permission denied. Nice try though 😏</span>';
    }
  };

  /* ---------- exit ---------- */
  commands['exit'] = {
    description: 'Закрыть сессию',
    action() {
      printOutput('<span class="line--info">Logout.\nConnection to lehasex.dev closed.</span>');
      setTimeout(() => { window.close(); }, 600);
      return null;
    }
  };

  /* ---------- repo ---------- */
  commands['repo'] = {
    description: 'Открыть GitHub репозиторий',
    action() {
      window.open('https://github.com/lehasex', '_blank');
      return '<span class="line--green">→ github.com/lehasex</span>';
    }
  };

  /* ---------- theme ---------- */
  commands['theme'] = {
    description: 'Сменить акцентный цвет: theme <цвет>',
    usage: 'theme purple|blue|green|red|orange|pink',
    action(args) {
      const themes = {
        purple: '#a78bfa',
        blue:   '#60a5fa',
        green:  '#34d399',
        red:    '#f87171',
        orange: '#fb923c',
        pink:   '#f472b6',
      };
      const name = (args[0] || '').toLowerCase();
      if (!themes[name]) {
        return `<span class="line--info">Доступные темы: ${Object.keys(themes).join(', ')}</span>`;
      }
      document.documentElement.style.setProperty('--accent', themes[name]);
      return `<span class="line--green">Тема изменена на <span style="color:${themes[name]}">${name}</span></span>`;
    }
  };

  /* ========================================================
   *  HELPERS
   * ======================================================== */

  function escapeHtml(str) {
    const el = document.createElement('span');
    el.textContent = str;
    return el.innerHTML;
  }

  function truncate(str, max = 50) {
    return str.length > max ? str.slice(0, max - 1) + '…' : str;
  }

  /* Blood drip helper — random delay & duration per drop
   * dr(type) — drop density: 3=▓(0.75) 2=▒(0.50) 1=░(0.25), default 1 */
  const DROP_CHARS = { 3: '▓', 2: '▒', 1: '░' };
  function dr(type) {
    const t = (0.2 + Math.random() * 2.4).toFixed(2);
    const d = (1.8 + Math.random() * 1.6).toFixed(2);
    const lvl = (type === 3 || type === 2 || type === 1) ? type : 1;
    return `<span class="bd" style="--t:${t}s;--d:${d}s">${DROP_CHARS[lvl]}</span>`;
  }

  function getBanner() {
    const B = 'bl';

    const lines = [
      `<span class="nf-wrap"><span class="nf-logo"><span class="${B}"> ██${dr(3)}      ██████ </span></span></span>`,
      `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">${dr(3)}██${dr(2)}    ${dr(2)}██    ${dr(2)} </span></span></span>`,
      `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">${dr(2)}██${dr(1)}    ${dr(1)} ${dr(3)}██▄   </span></span></span>`,
      `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">${dr(2)}██${dr(1)}      ${dr(2)}   ██${dr(2)}</span></span></span>`,
      `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">${dr(1)}██████${dr(2)}${dr(2)}██████${dr(2)}${dr(2)}</span></span></span>`,
      `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">${dr(1)} ${dr(2)}${dr(3)}  ${dr(1)}${dr(2)} ${dr(2)}${dr(3)}${dr(2)} ${dr(2)} ${dr(1)}</span></span></span>`,
      `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">${dr(1)} ${dr(1)} ${dr(2)}  ${dr(1)}${dr(1)} ${dr(1)}${dr(2)}  ${dr(1)} ${dr(1)}</span></span></span>`,
      `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">  ${dr(1)} ${dr(1)}   ${dr(1)}  ${dr(1)}  ${dr(1)}  </span></span></span>`,
      `<span class="nf-wrap"><span class="nf-logo"><span class="${B}">    ${dr(1)}  ${dr(1)}      ${dr(1)}  </span></span></span>`,
      ``,
      `<span class="line--info">Welcome to <span class="line--green">lehasex.dev</span> — personal terminal v1.0</span>`,
      `<span class="line--info">Type <span class="line--yellow">help</span> to see available commands.</span>`,
      ``,
    ];

    return lines.join('\n');
  }

  /* ========================================================
   *  COMMAND EXECUTION ENGINE
   * ======================================================== */

  function executeCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    history.push(trimmed);
    historyIdx = history.length;

    // Echo command
    printPromptLine(trimmed);

    const parts = trimmed.split(/\s+/);
    const name  = parts[0].toLowerCase();
    const args  = parts.slice(1);

    if (commands[name]) {
      const result = commands[name].action(args);
      if (result !== null && result !== undefined) {
        printOutput(result);
      }
    } else {
      printOutput(`<span class="line--error">terminal: command not found: ${escapeHtml(name)}</span>\n<span class="line--info">Введите <span class="line--yellow">help</span> для списка команд.</span>`);
    }
  }

  /* Print the prompt + command echo */
  function printPromptLine(cmdText) {
    const div = document.createElement('div');
    div.className = 'line line--cmd';
    div.innerHTML =
      '<span class="terminal__prompt">' +
        '<span class="prompt-user">guest</span>' +
        '<span class="prompt-at">@</span>' +
        '<span class="prompt-host">lehasex.dev</span>' +
        '<span class="prompt-colon">:</span>' +
        '<span class="prompt-path">' + escapeHtml(displayPath()) + '</span>' +
        '<span class="prompt-dollar">$</span>' +
      '</span> ' +
      `<span class="cmd-text">${escapeHtml(cmdText)}</span>`;
    output.appendChild(div);
  }

  function printOutput(html) {
    const div = document.createElement('div');
    div.className = 'line';
    div.innerHTML = html;
    output.appendChild(div);
  }

  function scrollToBottom() {
    body.scrollTop = body.scrollHeight;
  }

  /* ========================================================
   *  EVENT LISTENERS
   * ======================================================== */

  /* Submit on Enter */
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = input.value;
      input.value = '';
      executeCommand(val);
      scrollToBottom();
    }

    /* History navigation */
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        input.value = history[historyIdx];
      }
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx < history.length - 1) {
        historyIdx++;
        input.value = history[historyIdx];
      } else {
        historyIdx = history.length;
        input.value = '';
      }
    }

    /* Tab-completion (commands + files/dirs) */
    if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.value;
      const parts = val.split(/\s+/);

      if (parts.length <= 1) {
        // Command completion
        const prefix = val.trim().toLowerCase();
        if (prefix) {
          const matches = Object.keys(commands).filter(c => c.startsWith(prefix));
          if (matches.length === 1) {
            input.value = matches[0] + ' ';
          } else if (matches.length > 1) {
            printPromptLine(val);
            printOutput('<span class="line--info">' + matches.join('  ') + '</span>');
            scrollToBottom();
          }
        }
      } else {
        // File/dir completion for second argument
        const cmd = parts[0].toLowerCase();
        const partial = parts[parts.length - 1] || '';
        // Figure out which directory to look in
        const slashIdx = partial.lastIndexOf('/');
        let dirPart = '';
        let namePart = partial;
        if (slashIdx >= 0) {
          dirPart = partial.slice(0, slashIdx + 1);
          namePart = partial.slice(slashIdx + 1);
        }
        const lookIn = dirPart ? resolvePath(dirPart) : [...cwd];
        const dirNode = resolveNode(lookIn);
        if (dirNode && dirNode.type === 'dir') {
          const matches = Object.keys(dirNode.children).filter(n => n.toLowerCase().startsWith(namePart.toLowerCase()));
          if (matches.length === 1) {
            const match = matches[0];
            const child = dirNode.children[match];
            const suffix = child.type === 'dir' ? '/' : ' ';
            parts[parts.length - 1] = dirPart + match + suffix;
            input.value = parts.join(' ');
          } else if (matches.length > 1) {
            printPromptLine(val);
            printOutput('<span class="line--info">' + matches.join('  ') + '</span>');
            scrollToBottom();
          }
        }
      }
    }

    /* Ctrl+L = clear */
    if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      commands['clear'].action();
    }

    /* Ctrl+C */
    if (e.key === 'c' && e.ctrlKey) {
      e.preventDefault();
      printPromptLine(input.value + '^C');
      input.value = '';
      scrollToBottom();
    }
  });

  /* Click anywhere in terminal body → focus input */
  body.addEventListener('click', () => {
    input.focus();
  });

  /* Mobile: also focus on touch */
  body.addEventListener('touchstart', () => {
    input.focus();
  });

  /* ========================================================
   *  BOOT — show banner
   * ======================================================== */
  printOutput(getBanner());
  scrollToBottom();
  input.focus();

})();
