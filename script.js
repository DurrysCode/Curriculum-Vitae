
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
            },
            colors: {
                brand: {
                    50: '#eef2ff',
                    100: '#e0e7ff',
                    500: '#6366f1',
                    600: '#4f46e5',
                    700: '#4338ca',
                    900: '#312e81',
                }
            }
        }
    }
};

(function () {
      const TECH_LIST = [
        { id: 'Java', label: 'Java', category: 'Backend' },
        { id: 'Python', label: 'Python', category: 'Lenguaje' },
        { id: 'C++', label: 'C++', category: 'Sistemas / POO' },
        { id: 'React', label: 'React', category: 'Frontend' },
        { id: 'SQL', label: 'SQL / Oracle', category: 'Base de Datos' },
        { id: 'Mongo DB', label: 'Mongo DB', category: 'Base de Datos' },
        { id: 'Node JS', label: 'Node JS', category: 'Backend' },
        { id: 'Express', label: 'Express', category: 'Backend' }
      ];

      const PROJECTS = [
        {
          id: 'asignaciones-java',
          year: '2025',
          title: 'Sistema Web de Gestión de Asignaciones Académicas',
          stackLabel: 'Java + SQL',
          tags: ['Java', 'SQL', 'Oracle'],
          summary: 'Aplicación web para administración de asignaciones universitarias con autenticación, cursos, estudiantes, cálculo automático de nota final y conexión a Oracle.',
          details: 'Desarrollé una aplicación web para la administración de asignaciones universitarias con autenticación, manejo de cursos, estudiantes y carga de notas. El sistema integra CRUD completo para usuarios, cursos y asignaciones, cálculo automático de nota final, validación de reglas académicas (reprobación, recuperación, restricciones por curso en proceso) y conexión a base de datos Oracle con acceso estructurado y orientado a objetos.',
          highlights: [
            'CRUD completo para usuarios, cursos y asignaciones',
            'Cálculo automático de nota final y validación de reglas académicas',
            'Conexión a base de datos Oracle con acceso estructurado y POO'
          ]
        },
        {
          id: 'plantas-hongos',
          year: '2024',
          title: 'Juego Digital “Plantas y Hongos”',
          stackLabel: 'C++',
          tags: ['C++'],
          summary: 'Juego de cartas digital por turnos para 2–4 jugadores con recolección de plantas, cartas especiales, sistema de turnos y reglas de victoria.',
          details: 'Implementé una versión digital de un juego de cartas por turnos donde los jugadores compiten recolectando plantas y usando cartas especiales como hongos, fungicidas y trucos. Incluye sistema de turnos, reglas de victoria, manejo interactivo de cartas y soporte para 2–4 jugadores.',
          highlights: [
            'Soporte multijugador local para 2–4 jugadores',
            'Cartas especiales (hongos, fungicidas y trucos)',
            'Motor de turnos y validación automática de victoria'
          ]
        },
        {
          id: 'gestion-prestamos',
          year: '2024',
          title: 'Sistema de Gestión de Préstamos',
          stackLabel: 'C++',
          tags: ['C++'],
          summary: 'Sistema modular orientado a objetos para administrar préstamos bancarios con cálculo de intereses, abonos, manejo de excepciones y gestión de memoria.',
          details: 'Desarrollé un sistema modular orientado a objetos para administrar préstamos bancarios, incluyendo cálculo de intereses, registro de abonos, validación de datos y manejo de excepciones. El proyecto incorporó diagramas de análisis y diseño, uso de clases con encapsulamiento, destructores para liberar memoria y prevención de errores como pagos duplicados.',
          highlights: [
            'Diagramas de análisis y diseño orientado a objetos',
            'Encapsulamiento, destructores y manejo de excepciones',
            'Prevención de pagos duplicados y validación de abonos'
          ]
        },
        {
          id: 'generador-contenido',
          year: '2023',
          title: 'Generador de Contenido',
          stackLabel: 'JavaScript · React + OpenAI API',
          tags: ['React', 'JavaScript', 'OpenAI API'],
          summary: 'Aplicación web con React y GPT - OpenAI API que genera documentos Word a partir de un tema y permite descargarlos con un clic.',
          details: 'En esta aplicación web se trabajó con React y GPT - OpenAI API. Con estas tecnologías se logró hacer que genere un documento Word con solo poner el tema deseado, y también se pueda descargar con tan solo hacer clic en un botón.',
          highlights: [
            'Integración con GPT - OpenAI API',
            'Interfaz interactiva desarrollada en React',
            'Exportación y descarga directa en formato Word'
          ]
        },
        {
          id: 'todo-list-mern',
          year: '2022',
          title: 'To Do List',
          stackLabel: 'JavaScript · Stack MERN',
          tags: ['Mongo DB', 'Express', 'React', 'Node JS', 'JavaScript'],
          summary: 'Aplicación web de lista de tareas desarrollada con el stack MERN (MongoDB, Express, React y Node.js).',
          details: 'En esta aplicación web se logró crear un to do list utilizando desarrollo MERN, integrando frontend en React con backend en Node.js, Express y persistencia en MongoDB.',
          highlights: [
            'Arquitectura completa MERN (MongoDB, Express, React, Node.js)',
            'Gestión interactiva de tareas'
          ]
        }
      ];

      const CERTS = [
        {
          id: 'cert-python',
          title: 'Fundamentos de Python 1',
          issuer: 'Cisco Networking Academy · Python Institute',
          recipient: 'Gabriel Cuyan',
          date: '07 Sep 2025',
          tags: ['Python'],
          details: 'Certificado otorgado por completar con éxito el curso "Fundamentos de Python 1", ofrecido por Networking Academy a través del programa Cisco Networking Academy, firmado por Lynn Bloomer (Directora, Cisco Networking Academy).'
        },
        {
          id: 'titulo-kinal',
          title: 'Título: Perito en Computación',
          issuer: 'Ministerio de Educación de Guatemala · Centro Educativo Técnico Laboral “Kinal”',
          recipient: 'Ruddy Gabriel Cuyán Leiva',
          date: '19 Dic 2023',
          tags: ['Kinal', 'Educación'],
          details: 'Título oficial de la República de Guatemala otorgado por el Ministerio de Educación tras aprobar las evaluaciones de ley el 6 de octubre de 2023 en el Centro Educativo Técnico Laboral “Kinal” (Jornada Vespertina). Dado en la República de Guatemala el 19 de diciembre de 2023.'
        },
        {
          id: 'cert-ccna',
          title: 'CCNAv7: Introduction to Networks',
          issuer: 'Cisco Networking Academy',
          recipient: 'Ruddy Gabriel Cuyan Leiva',
          date: '19 Aug 2021',
          tags: ['Redes', 'Cisco'],
          details: 'Certificado otorgado por completar satisfactoriamente el curso "CCNAv7: Introduction to Networks" a través del programa Cisco Networking Academy, firmado por Lynn Bloomer (Director, Cisco Networking Academy).'
        },
        {
          id: 'cert-get-connected',
          title: 'Get Connected',
          issuer: 'Cisco Networking Academy',
          recipient: 'Ruddy Gabriel Cuyan Leiva',
          date: '04 Mar 2021',
          tags: ['Cisco'],
          details: 'Certificado otorgado por completar satisfactoriamente el curso "Get Connected" a través del programa Cisco Networking Academy, firmado por Lynn Bloomer (Director, Cisco Networking Academy).'
        }
      ];

      const FILTER_TABS = [
        { id: 'all', label: 'Todos' },
        { id: '2025', label: '2025' },
        { id: '2024', label: '2024' },
        { id: '2023', label: '2023' },
        { id: '2022', label: '2022' }
      ];

      let state = {
        activeFilter: 'all',
        selectedTech: null,
        searchQuery: ''
      };

      // Theme initialization
      const htmlEl = document.documentElement;
      const themeToggleBtn = document.getElementById('theme-toggle');
      const themeIcon = document.getElementById('theme-icon');

      function applyTheme(isDark) {
        if (isDark) {
          htmlEl.classList.add('dark');
          themeIcon.setAttribute('data-lucide', 'sun');
        } else {
          htmlEl.classList.remove('dark');
          themeIcon.setAttribute('data-lucide', 'moon');
        }
        try { localStorage.setItem('cv_theme', isDark ? 'dark' : 'light'); } catch (e) {}
        if (window.lucide) lucide.createIcons();
      }

      try {
        const saved = localStorage.getItem('cv_theme');
        if (saved === 'dark') applyTheme(true);
      } catch (e) {}

      themeToggleBtn.addEventListener('click', () => {
        applyTheme(!htmlEl.classList.contains('dark'));
      });

      // Print button
      document.getElementById('print-btn').addEventListener('click', () => {
        window.print();
      });

      // Mobile menu
      const mobileBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
      document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
      });

      // Toast helper
      let toastTimer = null;
      function showToast(msg) {
        const toast = document.getElementById('toast');
        document.getElementById('toast-msg').textContent = msg;
        toast.classList.remove('hidden');
        toast.classList.add('flex');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toast.classList.add('hidden');
          toast.classList.remove('flex');
        }, 2500);
      }

      // Copy buttons
      function copyText(text, label) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            showToast(`${label} copiado: ${text}`);
          }).catch(() => fallbackCopy(text, label));
        } else {
          fallbackCopy(text, label);
        }
      }

      function fallbackCopy(text, label) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast(`${label} copiado: ${text}`);
        } catch (e) {
          showToast(`Dato: ${text}`);
        }
        document.body.removeChild(ta);
      }

      document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          copyText(btn.dataset.copy, btn.dataset.label || 'Dato');
        });
      });

      // Render Tech Pills
      function renderTechPills() {
        const container = document.getElementById('tech-pills');
        const clearBtn = document.getElementById('clear-tech-filter');
        clearBtn.classList.toggle('hidden', !state.selectedTech);

        container.innerHTML = TECH_LIST.map(tech => {
          const active = state.selectedTech === tech.id;
          return `
            <button type="button" data-tech="${tech.id}" class="tech-pill px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              active
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500'
            }">
              ${tech.label}
            </button>
          `;
        }).join('');

        container.querySelectorAll('.tech-pill').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.tech;
            state.selectedTech = state.selectedTech === id ? null : id;
            renderAll();
          });
        });
      }

      document.getElementById('clear-tech-filter').addEventListener('click', () => {
        state.selectedTech = null;
        renderAll();
      });

      // Render Filter Tabs
      function renderFilterTabs() {
        const container = document.getElementById('project-filters');
        container.innerHTML = FILTER_TABS.map(tab => {
          const active = state.activeFilter === tab.id;
          return `
            <button type="button" data-filter="${tab.id}" class="filter-tab px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              active
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }">
              ${tab.label}
            </button>
          `;
        }).join('');

        container.querySelectorAll('.filter-tab').forEach(btn => {
          btn.addEventListener('click', () => {
            state.activeFilter = btn.dataset.filter;
            renderProjects();
            renderFilterTabs();
          });
        });
      }

      // Render Projects
      function renderProjects() {
        const container = document.getElementById('projects-list');
        const countLabel = document.getElementById('projects-count-label');
        const q = state.searchQuery.trim().toLowerCase();

        const filtered = PROJECTS.filter(p => {
          const matchesYear = state.activeFilter === 'all' || p.year === state.activeFilter;
          const matchesTech = !state.selectedTech || p.tags.includes(state.selectedTech);
          const matchesQuery = !q ||
            p.title.toLowerCase().includes(q) ||
            p.details.toLowerCase().includes(q) ||
            p.tags.some(t => t.toLowerCase().includes(q)) ||
            p.year.includes(q);
          return matchesYear && matchesTech && matchesQuery;
        });

        countLabel.textContent = filtered.length === PROJECTS.length
          ? `Mostrando ${filtered.length} proyectos (2022–2025)`
          : `Mostrando ${filtered.length} de ${PROJECTS.length} proyectos`;

        if (filtered.length === 0) {
          container.innerHTML = `
            <div class="p-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-2">
              <p class="text-sm text-slate-500 dark:text-slate-400">No hay proyectos que coincidan con el filtro actual.</p>
              <button type="button" id="reset-filters-inline" class="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Restablecer filtros</button>
            </div>
          `;
          document.getElementById('reset-filters-inline').addEventListener('click', () => {
            state.activeFilter = 'all';
            state.selectedTech = null;
            state.searchQuery = '';
            document.getElementById('project-search').value = '';
            renderAll();
          });
          return;
        }

        container.innerHTML = filtered.map(p => `
          <article class="card-hover p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 hover:border-indigo-300 dark:hover:border-indigo-700 print-break-inside-avoid">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div class="flex items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded-md text-xs font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">${p.year}</span>
                  <span class="text-xs font-medium text-slate-500 dark:text-slate-400">${p.stackLabel}</span>
                </div>
                <h3 class="mt-2 text-base font-bold text-slate-900 dark:text-white">${p.title}</h3>
              </div>
              <button type="button" data-project-id="${p.id}" class="open-project-btn no-print inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition">
                Ver detalle
                <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
              </button>
            </div>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${p.summary}</p>
            <div class="mt-3 flex flex-wrap gap-1.5">
              ${p.tags.map(tag => `<span class="px-2 py-0.5 rounded-md text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">${tag}</span>`).join('')}
            </div>
          </article>
        `).join('');

        container.querySelectorAll('.open-project-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const proj = PROJECTS.find(x => x.id === btn.dataset.projectId);
            if (proj) openProjectModal(proj);
          });
        });

        if (window.lucide) lucide.createIcons();
      }

      // Render Certificates
      function renderCerts() {
        const container = document.getElementById('certs-grid');
        container.innerHTML = CERTS.map(c => {
          const highlighted = state.selectedTech && c.tags.includes(state.selectedTech);
          return `
            <button type="button" data-cert-id="${c.id}" class="cert-card card-hover text-left p-4 rounded-xl border transition print-break-inside-avoid ${
              highlighted
                ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/30 ring-2 ring-indigo-500/20'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 hover:border-indigo-300 dark:hover:border-indigo-700'
            }">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">${c.date}</span>
                <i data-lucide="external-link" class="w-3.5 h-3.5 text-slate-400 no-print"></i>
              </div>
              <h3 class="mt-1.5 font-bold text-sm text-slate-900 dark:text-white">${c.title}</h3>
              <p class="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">${c.issuer}</p>
            </button>
          `;
        }).join('');

        container.querySelectorAll('.cert-card').forEach(btn => {
          btn.addEventListener('click', () => {
            const cert = CERTS.find(x => x.id === btn.dataset.certId);
            if (cert) openCertModal(cert);
          });
        });

        if (window.lucide) lucide.createIcons();
      }

      // Modal logic
      const modal = document.getElementById('detail-modal');
      function openProjectModal(p) {
        document.getElementById('modal-badge').textContent = `Proyecto · ${p.year}`;
        document.getElementById('modal-title').textContent = p.title;
        document.getElementById('modal-subtitle').textContent = p.stackLabel;
        document.getElementById('modal-body').innerHTML = `
          <p>${p.details}</p>
          <div class="pt-2">
            <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Aspectos clave</div>
            <ul class="space-y-1.5 text-sm">
              ${p.highlights.map(h => `<li class="flex items-start gap-2"><span class="text-indigo-600 dark:text-indigo-400 font-bold">•</span><span>${h}</span></li>`).join('')}
            </ul>
          </div>
        `;
        document.getElementById('modal-tags').innerHTML = p.tags.map(t => `<span class="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${t}</span>`).join('');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }

      function openCertModal(c) {
        document.getElementById('modal-badge').textContent = `Documento Oficial · ${c.date}`;
        document.getElementById('modal-title').textContent = c.title;
        document.getElementById('modal-subtitle').textContent = `${c.issuer} · Otorgado a: ${c.recipient}`;
        document.getElementById('modal-body').innerHTML = `<p>${c.details}</p>`;
        document.getElementById('modal-tags').innerHTML = c.tags.map(t => `<span class="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${t}</span>`).join('');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }

      function closeModal() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }

      document.getElementById('modal-close').addEventListener('click', closeModal);
      document.getElementById('modal-close-btn').addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
      });

      // Search input
      document.getElementById('project-search').addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderProjects();
      });

      function renderAll() {
        renderTechPills();
        renderFilterTabs();
        renderProjects();
        renderCerts();
        if (window.lucide) lucide.createIcons();
      }

      renderAll();
    })();