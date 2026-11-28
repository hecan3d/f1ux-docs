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
        desc: 'Пользовательские структуры struct, плоская раскладка в памяти, доступ по указателю через точку и быстрые линейные арены mem.Arena.',
        snippet: 'let arena = mem.Arena(4096)\nlet buf = arena.alloc[f32](64)'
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
        title: 'Тензоры и вычисления ИИ (ml)',
        desc: 'Многомерные тензоры tensor[f32, D1, D2], проверка размерностей при сборке, SIMD AVX2/FMA, функции активации relu/softmax и сохранение весов.',
        snippet: 'let x = ml.randn([16, 64])\nlet y = ml.relu(x @ w)'
    },
    {
        num: '09',
        file: '09-graphics-io.html',
        title: 'Графика, UI, ввод и звук (gfx)',
        desc: 'Создание окна, GPU-батчинг 2D-примитивов, 3D-камера и .obj меши, встроенный Immediate Mode UI (кнопки, слайдеры), клавиатура, мышь и аудио.',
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
        desc: 'Мостик для системных программистов: раскладка struct, точка вместо ->, mem.Arena, slice[T], enum + match, defer, inline asm и C ABI.',
        snippet: 'defer arena.destroy()\nmatch ev: KeyPress(k, _): ...'
    }
];

function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function initDocs() {
    const path = window.location.pathname;
    const isChapter = path.includes('/chapters/');
    const rootPrefix = isChapter ? '../' : '';
    const chapPrefix = isChapter ? '' : 'chapters/';

    // 1. Рендер бокового меню (Sidebar)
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
                <ul class="nav-list">
                    <li>
                        <a href="${rootPrefix}index.html" class="nav-item ${!isChapter ? 'active' : ''}">
                            <span class="nav-idx">[00]</span> INDEX / ОБЗОР
                        </a>
                    </li>
        `;

        F1UX_CHAPTERS.forEach(ch => {
            const isActive = isChapter && currentFile === ch.file;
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

    // 3. Рендер нижнего пейджера (PREV / INDEX / NEXT) на страницах глав
    const pagerContainer = document.getElementById('pager-container');
    if (pagerContainer && isChapter) {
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
    const pre = btn.closest('.code-box').querySelector('pre');
    navigator.clipboard.writeText(pre.innerText).then(() => {
        const orig = btn.textContent;
        btn.textContent = 'COPIED';
        setTimeout(() => btn.textContent = orig, 1200);
    });
}

document.addEventListener('DOMContentLoaded', initDocs);
