const F1UX_CHAPTERS = [
    {
        num: '01',
        file: '01-intro.html',
        title: 'Введение и структура проекта',
        desc: 'Философия F1ux, устройство компилятора под x86-64, модель без сборщика мусора и назначение файлов .f1x, .f1xh, .f1xproj, .f1xlib.',
        snippet: 'fn main():\n    print("Hello from F1ux x86-64!")'
    },
    {
        num: '02',
        file: '02-types.html',
        title: 'Основные типы данных и переменные',
        desc: 'Правила отступов (4 пробела), объявление переменных let, вывод типов, константы const, скаляры i32/f32/bool, строки и указатели.',
        snippet: 'let count: i32 = 42\nconst PI: f32 = 3.14159'
    },
    {
        num: '03',
        file: '03-operators.html',
        title: 'Арифметика, логика и побитовые операции',
        desc: 'Базовая математика (+, -, *, /, %, **), составное присваивание, сравнения, логика and/or/not, побитовые сдвиги и матричное умножение @.',
        snippet: 'let power = 2 ** 10\nlet c = mat_a @ mat_b'
    },
    {
        num: '04',
        file: '04-control-flow.html',
        title: 'Условия, циклы и управление потоком',
        desc: 'Ветвления if / elif / else, тернарные выражения, циклы по диапазонам (0..10, 0..=10, step), циклы while и управление break/continue.',
        snippet: 'for i in 0..10 step 2:\n    if i == 6: break'
    },
    {
        num: '05',
        file: '05-functions.html',
        title: 'Функции и модульность',
        desc: 'Объявление функций fn, возвращаемые значения, аргументы по умолчанию, именованные вызовы и разделение кода на модули через import.',
        snippet: 'fn add(a: i32, b: i32 = 1) -> i32:\n    return a + b'
    },
    {
        num: '06',
        file: '06-memory.html',
        title: 'Структуры и управление памятью',
        desc: 'Пользовательские структуры struct, плоская раскладка в памяти, доступ по указателю через точку и быстрые линейные арены mem.arena_create.',
        snippet: 'let ar = mem.arena_create(4096)\nlet buf = ar.alloc[f32](64)'
    },
    {
        num: '07',
        file: '07-arrays-math.html',
        title: 'Массивы, срезы и векторы (math)',
        desc: 'Статические массивы arr[T, N], динамические срезы slice[T], векторные типы vec2/vec3/vec4 и матрицы mat4 с перегрузкой операторов.',
        snippet: 'let a = vec3(1.0, 2.0, 3.0)\nlet c = a + vec3(4.0, 5.0, 6.0)'
    },
    {
        num: '08',
        file: '08-tensors-ml.html',
        title: 'Тензоры, LLM / Qwen и вычисления ИИ (ml)',
        desc: 'Тензоры tensor[f32, D1, D2], AVX2/CUDA/ROCm, GGUF Q4_K/Q8_0, rms_norm, rope_neox, KV-кэш, attention_step и BPE-токенизатор.',
        snippet: 'let qh = ml.reshape_2d(q, n_heads, head_dim)\nlet rot = ml.rope_neox(qh, pos, 1000000.0)'
    },
    {
        num: '09',
        file: '09-graphics-io.html',
        title: 'Графика, UI, ввод и звук (gfx)',
        desc: 'Создание окна, GPU-батчинг 2D-примитивов, 3D-камера и .obj меши, встроенный Immediate Mode UI, клавиатура, мышь и аудио.',
        snippet: 'let win = gfx.Window("App", 800, 600)\nwin.clear(gfx.rgb(10, 10, 14))'
    },
    {
        num: '10',
        file: '10-ffi-build.html',
        title: 'FFI, внешние библиотеки и сборка',
        desc: 'Совместимость с C ABI, заголовочные файлы .f1xh для вызова функций из C/C++/Rust, настройка project.f1xproj и кросс-компиляция в CLI.',
        snippet: 'extern "dsp":\n    fn filter(p: ptr[f32], n: i32)'
    },
    {
        num: '11',
        file: '11-diagnostics.html',
        title: 'Ошибки и диагностика (DiagnosticEngine)',
        desc: 'Справочник кодов ошибок компилятора (E001–E004), чтение визуальных указателей ^^^^, проверка тензорных размерностей и команда f1ux check.',
        snippet: 'Error[E002] at main.f1x:4:13:\n  Shape mismatch in \'@\': 64 != 32'
    },
    {
        num: '12',
        file: '12-from-python.html',
        title: 'F1ux для Python-разработчика',
        desc: 'Быстрый мостик из Python: что осталось привычным (отступы, срезы, @), а что устроено иначе (типы, let/const, отсутствие GC и компиляция).',
        snippet: '# Python: def f(x): -> F1ux:\nfn f(x: f32) -> f32: return x * 2.0'
    },
    {
        num: '13',
        file: '13-from-cpp.html',
        title: 'F1ux для C++ / Rust-разработчика',
        desc: 'Мостик для системных программистов: раскладка struct, точка вместо ->, mem.arena_create, slice[T], enum + match, defer, inline asm и C ABI.',
        snippet: 'defer arena.destroy()\nmatch ev: KeyPress(k, _): ...'
    },
    {
        num: '14',
        file: '14-systems.html',
        title: 'Системное программирование (enum, defer, asm)',
        desc: 'Размеченные enum и исчерпывающий match, LIFO defer, comptime const, inline asm, атомики, syscall и флаги --freestanding / --kernel-mode.',
        snippet: 'asm("rdtsc" : "=a"(lo), "=d"(hi))\natomic_cas(&counter, 15, 42)'
    },
    {
        num: '15',
        file: '15-stdlib.html',
        title: 'Стандартная библиотека (io, net, archive, thread)',
        desc: 'Терминальный ввод io.input*, ФС и io.sha256, HTTPS net.http_get / download_file, безопасные архивы archive.*, потоки, строки и os.',
        snippet: 'let hash = io.sha256("pkg.zip", ar)\nnet.download_file(url, "pkg.zip")'
    },
    {
        num: '16',
        file: '16-cookbooks.html',
        title: 'Мини-проекты за 5 минут (Cookbooks)',
        desc: 'Три практических рецепта: 2D мини-игра на gfx + input, загрузчик пакетов (мини-pip) на net + archive и интерактивный ML-чат.',
        snippet: 'if input.key_down(Key.D): px += 280.0 * dt\nlet next_tok = ml.argmax(out)'
    },
    {
        num: '17',
        file: '17-beginners.html',
        title: 'Быстрый старт: синтаксис и основы',
        desc: 'Короткий старт: установка, анатомия программы, & и ptr[T], циклы, частые ошибки, шпаргалка основных методов и чеклист разработки.',
        snippet: 'let ar = mem.arena_create(4096)\ndefer ar.destroy()'
    }
];

const F1UX_SEARCH_INDEX = [
    { key: 'E001', file: '11-diagnostics.html', title: 'Error[E001] — Lexer / Parser', sub: 'Ошибки отступов (4 пробела), табы, пропущенное :' },
    { key: 'E002', file: '11-diagnostics.html', title: 'Error[E002] — Tensor Shape Mismatch', sub: 'Несовпадение размерностей в @ (matmul)' },
    { key: 'E003', file: '11-diagnostics.html', title: 'Error[E003] — Type & Non-exhaustive match', sub: 'Неверный тип или необработанный вариант enum' },
    { key: 'E004', file: '11-diagnostics.html', title: 'Error[E004] — Undeclared Symbol', sub: 'Необъявленная переменная или выходная переменная asm' },

    { key: 'enum match', file: '14-systems.html', title: 'enum & match (исчерпывающий)', sub: 'Алгебраические типы и деструктуризация вариантов' },
    { key: 'defer', file: '14-systems.html', title: 'defer (LIFO cleanup)', sub: 'Детерминированное освобождение ресурсов при выходе из блока' },
    { key: 'comptime const', file: '14-systems.html', title: 'comptime const', sub: 'Вычисление таблиц и чистых функций на этапе компиляции' },
    { key: 'asm rdtsc', file: '14-systems.html', title: 'asm(...) — x86-64 inline assembly', sub: 'GNU-style шаблон, операнды и ограничения' },
    { key: 'atomic_load atomic_store atomic_add atomic_cas', file: '14-systems.html', title: 'atomic_load / store / add / cas', sub: 'Атомарные операции lock-free поверх ptr[i64]' },
    { key: 'syscall --freestanding --kernel-mode -nostdlib @section', file: '14-systems.html', title: 'syscall / --freestanding / --kernel-mode', sub: 'Прямые системные вызовы Linux x86-64 и сборка без libc' },

    { key: 'mem.arena_create alloc reset destroy used', file: '06-memory.html', title: 'mem.arena_create / ar.alloc[T]', sub: 'Линейные арены памяти и выравнивание @align/@packed' },

    { key: 'ml.set_device ml.has_cuda ml.has_rocm ml.device', file: '08-tensors-ml.html', title: 'ml.set_device("auto") / ml.device()', sub: 'Выбор CUDA / ROCm / CPU (AVX2 / SSE2 / Scalar)' },
    { key: 'ml.load_safetensors', file: '08-tensors-ml.html', title: 'ml.load_safetensors(path, name)', sub: 'Загрузка весов F32 / BF16 / F16 из .safetensors' },
    { key: 'ml.dequant_q8_0 ml.dequant_q4_k ml.dequant_q6_k ml.matmul_q8_0 ml.matmul_q4_k ml.matmul_q6_k', file: '08-tensors-ml.html', title: 'ml.dequant_q* / ml.matmul_q*', sub: 'GGUF Q8_0 / Q4_K / Q6_K распаковка и fused matmul' },
    { key: 'ml.rms_norm ml.rope ml.rope_neox ml.reshape_2d ml.silu', file: '08-tensors-ml.html', title: 'ml.rms_norm / ml.rope / ml.rope_neox', sub: 'Нормализация и поворотное кодирование (Qwen: reshape_2d!)' },
    { key: 'ml.kv_cache_update ml.attention_step', file: '08-tensors-ml.html', title: 'ml.kv_cache_update / ml.attention_step', sub: 'KV-кэш и Grouped-Query Attention (GQA)' },
    { key: 'ml.tokenizer_load ml.tokenizer_encode ml.tokenizer_decode', file: '08-tensors-ml.html', title: 'ml.tokenizer_load / encode / decode', sub: 'BPE-токенизатор из tokenizer.json' },

    { key: 'io.input io.input_word io.input_i32 io.input_i64 io.input_f32 io.input_f64 io.has_next', file: '15-stdlib.html', title: 'io.input* / io.has_next()', sub: 'Гибридный терминальный ввод (строки и токены)' },
    { key: 'io.mkdir io.is_dir io.remove io.remove_tree io.remove_tree_in io.copy_file io.list_dir io.sha256 io.last_error', file: '15-stdlib.html', title: 'io.mkdir / remove_tree / sha256 / last_error', sub: 'Файловая система, рекурсивное удаление и SHA-256' },
    { key: 'net.http_get net.download_file net.tcp_connect net.tcp_listen net.last_error', file: '15-stdlib.html', title: 'net.http_get / net.download_file / tcp_*', sub: 'HTTPS (лимит 16 MB), атомарная загрузка .part и сокеты' },
    { key: 'archive.pack archive.extract archive.last_error', file: '15-stdlib.html', title: 'archive.pack / archive.extract', sub: 'Архивы .zip/.tar.gz с защитой от Zip Slip, симлинков и бомб' },
    { key: 'thread.spawn thread.join thread.cpu_count thread.mutex_create strings.split os.args', file: '15-stdlib.html', title: 'thread.* / strings.* / os.*', sub: 'Многопоточность, мьютексы, строки и аргументы ОС' },

    { key: 'gfx.Window win.draw_rect win.text win.present input.key_down input.mouse_pos audio.play', file: '09-graphics-io.html', title: 'gfx.Window / input.* / audio.*', sub: '2D/3D GPU-батчинг, Immediate UI, клавиатура, мышь и звук' },
    { key: 'cookbook 2d game mini pip ml chat', file: '16-cookbooks.html', title: 'Мини-проекты за 5 минут (Cookbooks)', sub: '2D-игра, мини-pip (net+sha256+archive) и ML-чат' },
    { key: 'быстрый старт новичок beginner синтаксис основы шпаргалка чеклист fn let const ptr reset', file: '17-beginners.html', title: 'Быстрый старт: синтаксис, основы и шпаргалка', sub: 'Установка, первая программа, &/ptr[T], частые ошибки и чеклист' },
    { key: 'lib mem arena_create alloc reset destroy', file: 'libs/mem.html', title: 'Библиотека mem — Арены и память', sub: 'Справочник модуля mem: arena_create, alloc[T], used, reset, destroy' },
    { key: 'lib io input input_word input_i32 read_file write_file mkdir sha256', file: 'libs/io.html', title: 'Библиотека io — Ввод и файловая система', sub: 'Справочник модуля io: терминальный ввод, ФС, remove_tree, sha256' },
    { key: 'lib math abs min max clamp sqrt sin cos tan dot cross normalize', file: 'libs/math.html', title: 'Библиотека math — Скалярная и векторная математика', sub: 'Справочник модуля math: тригонометрия, dot, cross, length, normalize' },
    { key: 'lib ml tensor zeros randn rms_norm rope_neox attention_step tokenizer', file: 'libs/ml.html', title: 'Библиотека ml — Тензоры, SIMD и LLM', sub: 'Справочник модуля ml: GPU/CPU, квантование GGUF, KV-кэш и токенизатор' },
    { key: 'lib gfx Window draw_rect draw_circle draw_line text present rgb Color', file: 'libs/gfx.html', title: 'Библиотека gfx — Окно и 2D/3D графика', sub: 'Справочник модуля gfx: Window, примитивы, цвета, текст и цикл кадра' },
    { key: 'lib input key_down key_pressed mouse_pos mouse_delta mouse_wheel Key Mouse', file: 'libs/input.html', title: 'Библиотека input — Клавиатура и мышь', sub: 'Справочник модуля input: клавиши Key.*, кнопки Mouse.* и координаты' },
    { key: 'lib audio load play Sound', file: 'libs/audio.html', title: 'Библиотека audio — Звук', sub: 'Справочник модуля audio: загрузка и воспроизведение аудио' },
    { key: 'lib strings contains starts_with trim split parse_i64 parse_f32', file: 'libs/strings.html', title: 'Библиотека strings — Работа со строками', sub: 'Справочник модуля strings: поиск, trim, split и парсинг чисел' },
    { key: 'lib thread spawn join cpu_count sleep_ms mutex_create mutex_lock', file: 'libs/thread.html', title: 'Библиотека thread — Потоки и мьютексы', sub: 'Справочник модуля thread: spawn, join, cpu_count, sleep_ms и mutex' },
    { key: 'lib net tcp_connect tcp_listen http_get download_file last_error', file: 'libs/net.html', title: 'Библиотека net — Сеть и HTTPS', sub: 'Справочник модуля net: TCP-сокеты, http_get (16 MB) и download_file' },
    { key: 'lib archive pack extract last_error zip tar.gz', file: 'libs/archive.html', title: 'Библиотека archive — Архивы .zip и .tar.gz', sub: 'Справочник модуля archive: упаковка и безопасная распаковка' },
    { key: 'lib os args env exit', file: 'libs/os.html', title: 'Библиотека os — Аргументы и окружение', sub: 'Справочник модуля os: os.args(), os.env(), os.exit()' }
];

function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildSearchItems(query, chapPrefix) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    const seen = new Set();

    F1UX_CHAPTERS.forEach(ch => {
        const hay = `${ch.num} ${ch.title} ${ch.desc}`.toLowerCase();
        if (hay.includes(q)) {
            seen.add(ch.file + ':' + ch.title);
            results.push({
                href: chapPrefix + ch.file,
                title: `[${ch.num}] ${ch.title}`,
                sub: ch.desc.slice(0, 72) + '...'
            });
        }
    });

    F1UX_SEARCH_INDEX.forEach(item => {
        const hay = `${item.key} ${item.title} ${item.sub}`.toLowerCase();
        if (hay.includes(q)) {
            const id = item.file + ':' + item.title;
            if (!seen.has(id)) {
                seen.add(id);
                results.push({
                    href: chapPrefix + item.file,
                    title: item.title,
                    sub: item.sub
                });
            }
        }
    });

    return results.slice(0, 12);
}

function initDocs() {
    const path = window.location.pathname;
    const isLib = path.includes('/chapters/libs/');
    const isChapter = path.includes('/chapters/');
    const rootPrefix = isLib ? '../../' : (isChapter ? '../' : '');
    const chapPrefix = isLib ? '../' : (isChapter ? '' : 'chapters/');

    // 1. Рендер бокового меню (Sidebar) + мгновенный поиск
    const aside = document.getElementById('sidebar');
    if (aside) {
        const currentFile = path.split('/').pop() || 'index.html';
        let navHTML = `
            <div>
                <a href="${rootPrefix}index.html" class="brand-box">
                    <div class="brand-title">
                        <span>F1UX // DOCS</span>
                        <span class="status-dot"></span>
                    </div>
                    <div class="brand-sub">x86-64 Native Language Spec v1.1</div>
                </a>
                <div class="search-box">
                    <input type="text" id="doc-search" class="search-input" placeholder="Поиск: E002, ml., io., defer..." autocomplete="off">
                    <div id="search-results" class="search-results"></div>
                </div>
                <ul class="nav-list">
                    <li>
                        <a href="${rootPrefix}index.html" class="nav-item ${!isChapter ? 'active' : ''}">
                            <span class="nav-idx">[00]</span> INDEX / ОБЗОР
                        </a>
                    </li>
        `;

        F1UX_CHAPTERS.forEach(ch => {
            const isActive = isChapter && !isLib && currentFile === ch.file;
            navHTML += `
                <li>
                    <a href="${chapPrefix}${ch.file}" class="nav-item ${isActive ? 'active' : ''}">
                        <span class="nav-idx">[${ch.num}]</span> ${ch.title}
                    </a>
                </li>
            `;
        });

        navHTML += `
                </ul>
            </div>
            <div class="sidebar-footer">
                TARGET: X86-64 (ELF / PE / MACH-O)<br>
                SIMD: AVX2 / FMA // ZERO-GC
            </div>
        `;
        aside.innerHTML = navHTML;

        const searchInput = document.getElementById('doc-search');
        const searchBox = document.getElementById('search-results');
        if (searchInput && searchBox) {
            searchInput.addEventListener('input', () => {
                const q = searchInput.value;
                if (!q.trim()) {
                    searchBox.classList.remove('open');
                    searchBox.innerHTML = '';
                    return;
                }
                const matches = buildSearchItems(q, chapPrefix);
                if (matches.length === 0) {
                    searchBox.innerHTML = '<div class="search-empty">Ничего не найдено</div>';
                } else {
                    searchBox.innerHTML = matches.map(m => `
                        <a href="${m.href}" class="search-item">
                            <div class="search-item-title">${escapeHtml(m.title)}</div>
                            <div class="search-item-sub">${escapeHtml(m.sub)}</div>
                        </a>
                    `).join('');
                }
                searchBox.classList.add('open');
            });
            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    searchInput.value = '';
                    searchBox.classList.remove('open');
                    searchBox.innerHTML = '';
                }
            });
        }
    }

    // 2. Рендер карточек на главной странице (index.html)
    const gridContainer = document.getElementById('grid-container');
    if (gridContainer) {
        gridContainer.innerHTML = '';
        F1UX_CHAPTERS.forEach(ch => {
            const card = document.createElement('a');
            card.className = 'chapter-card';
            card.href = `chapters/${ch.file}`;
            const snippetHtml = ch.snippet
                ? `<div class="card-snippet">${escapeHtml(ch.snippet)}</div>`
                : '';
            card.innerHTML = `
                <div>
                    <div class="card-top">
                        <span>[CHAPTER ${ch.num}]</span>
                        <span class="card-arrow">→</span>
                    </div>
                    <h3>${ch.title}</h3>
                    <p>${ch.desc}</p>
                    ${snippetHtml}
                </div>
            `;
            gridContainer.appendChild(card);
        });
    }

    // 3. Кнопка COPY на всех блоках кода и диагностики (.diag-box)
    document.querySelectorAll('.diag-bar').forEach(bar => {
        if (!bar.querySelector('.copy-btn')) {
            const btn = document.createElement('button');
            btn.className = 'copy-btn';
            btn.textContent = 'COPY';
            btn.onclick = function () { copyCode(this); };
            bar.appendChild(btn);
        }
    });

    // 4. Рендер нижнего пейджера (PREV / INDEX / NEXT) на страницах глав
    const pagerContainer = document.getElementById('pager-container');
    if (pagerContainer && isChapter && !isLib) {
        const currentFile = path.split('/').pop();
        const idx = F1UX_CHAPTERS.findIndex(c => c.file === currentFile);
        if (idx !== -1) {
            const prev = idx > 0 ? F1UX_CHAPTERS[idx - 1] : null;
            const next = idx < F1UX_CHAPTERS.length - 1 ? F1UX_CHAPTERS[idx + 1] : null;

            pagerContainer.innerHTML = `
                <div class="pager">
                    <a href="${prev ? prev.file : '#'}" class="${prev ? '' : 'disabled'}">
                        ${prev ? `← [${prev.num}] ${prev.title}` : '← START'}
                    </a>
                    <a href="../index.html">INDEX [00]</a>
                    <a href="${next ? next.file : '#'}" class="${next ? '' : 'disabled'}">
                        ${next ? `[${next.num}] ${next.title} →` : 'END →'}
                    </a>
                </div>
            `;
        }
    }
}

function copyCode(btn) {
    const box = btn.closest('.code-box, .diag-box');
    if (!box) return;
    const pre = box.querySelector('pre');
    if (!pre) return;
    navigator.clipboard.writeText(pre.innerText).then(() => {
        const orig = btn.textContent;
        btn.textContent = 'COPIED';
        setTimeout(() => btn.textContent = orig, 1200);
    });
}

document.addEventListener('DOMContentLoaded', initDocs);