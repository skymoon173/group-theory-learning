// 群论学习 - 应用逻辑
let currentSection = null;
let currentChapter = null;

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    buildNavigation();
    showHome();
});

// 构建导航
function buildNavigation() {
    const navList = document.getElementById('nav-list');
    let html = '';

    COURSE_DATA.sections.forEach(section => {
        html += `<div class="nav-section">`;
        html += `<div class="nav-section-title">${section.title}</div>`;
        section.chapters.forEach(chapter => {
            html += `<div class="nav-item" data-section="${section.id}" data-chapter="${chapter.id}" onclick="navigateTo('${section.id}', '${chapter.id}')">
                <span class="material-icons">${section.icon}</span>
                <span>${chapter.title}</span>
            </div>`;
        });
        html += `</div>`;
    });

    navList.innerHTML = html;
}

// 显示首页
function showHome() {
    const contentArea = document.getElementById('content-area');
    document.getElementById('current-title').textContent = '群论学习';

    let html = `<div class="home-hero">
        <h1>群论学习</h1>
        <p>从历史发现问题，创造工具，解决问题——系统学习群论的完整旅程</p>
    </div>`;

    html += `<div class="home-grid">`;

    COURSE_DATA.sections.forEach(section => {
        const chapterCount = section.chapters.length;
        html += `<div class="home-card" onclick="navigateToSection('${section.id}')">
            <div class="card-icon" style="color: ${section.color}">
                <span class="material-icons" style="font-size: 32px">${section.icon}</span>
            </div>
            <h3>${section.title}</h3>
            <p>${getSectionDesc(section.id)}</p>
            <div class="card-count">${chapterCount} 个章节</div>
        </div>`;
    });

    html += `</div>`;

    // 学习路线图
    html += `<h2 style="margin-top: 24px; font-size: 18px; padding-left: 12px; border-left: 3px solid var(--primary);">学习路线</h2>`;
    html += `<div style="margin-top: 16px;">`;

    const roadmap = [
        { title: '1. 多项式方程的求解', desc: '了解群论为什么被发明', section: 'history', chapter: 'polyeq' },
        { title: '2. 群的定义', desc: '掌握群的基本公理', section: 'foundations', chapter: 'group-definition' },
        { title: '3. 子群与陪集', desc: '理解群内部结构', section: 'foundations', chapter: 'subgroups' },
        { title: '4. 正规子群与商群', desc: '学习群的"除法"', section: 'foundations', chapter: 'normal-quotient' },
        { title: '5. 同态与同构', desc: '群之间的映射', section: 'foundations', chapter: 'homomorphism' },
        { title: '6. 群作用', desc: '群如何作用于集合', section: 'advanced', chapter: 'group-actions' },
        { title: '7. 西罗定理', desc: '有限群的强大工具', section: 'advanced', chapter: 'sylow-theorems' },
        { title: '8. 可解群与伽罗瓦理论', desc: '回到方程求解', section: 'advanced', chapter: 'solvable-groups' },
    ];

    roadmap.forEach(item => {
        html += `<div class="home-card" style="padding: 14px 16px; margin-bottom: 8px;" onclick="navigateTo('${item.section}', '${item.chapter}')">
            <h3 style="font-size: 14px; margin-bottom: 2px;">${item.title}</h3>
            <p style="font-size: 12px; margin: 0;">${item.desc}</p>
        </div>`;
    });

    html += `</div>`;

    contentArea.innerHTML = html;
    renderMath(contentArea);
}

function getSectionDesc(id) {
    const descs = {
        history: '从方程求解问题出发，追溯群论诞生的历史脉络',
        foundations: '群论的核心概念：群、子群、商群、同态',
        advanced: '群作用、西罗定理、可解群与伽罗瓦理论',
        applications: '密码学、晶体学、物理学、魔方等领域的群论应用'
    };
    return descs[id] || '';
}

// 导航到章节
function navigateTo(sectionId, chapterId) {
    const section = COURSE_DATA.sections.find(s => s.id === sectionId);
    const chapter = section.chapters.find(c => c.id === chapterId);

    currentSection = sectionId;
    currentChapter = chapterId;

    // 更新导航高亮
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === sectionId && item.dataset.chapter === chapterId) {
            item.classList.add('active');
        }
    });

    // 更新标题
    document.getElementById('current-title').textContent = chapter.title;

    // 渲染内容
    const contentArea = document.getElementById('content-area');
    let html = `<div class="article">`;
    html += `<h1>${chapter.title}</h1>`;
    html += `<div class="subtitle">${chapter.subtitle}</div>`;
    html += chapter.content;

    // 添加导航按钮
    const prevNext = getPrevNext(sectionId, chapterId);
    html += `<div class="nav-buttons">`;
    if (prevNext.prev) {
        html += `<div class="nav-btn" onclick="navigateTo('${prevNext.prev.section}', '${prevNext.prev.chapter}')">
            <span class="label">上一节</span>${prevNext.prev.title}
        </div>`;
    } else {
        html += `<div class="nav-btn" onclick="showHome()">
            <span class="label">返回</span>首页
        </div>`;
    }
    if (prevNext.next) {
        html += `<div class="nav-btn" onclick="navigateTo('${prevNext.next.section}', '${prevNext.next.chapter}')">
            <span class="label">下一节</span>${prevNext.next.title}
        </div>`;
    } else {
        html += `<div class="nav-btn" onclick="showHome()">
            <span class="label">返回</span>首页
        </div>`;
    }
    html += `</div>`;
    html += `</div>`;

    contentArea.innerHTML = html;
    renderMath(contentArea);

    // 关闭侧边栏（移动端）
    closeSidebar();
    window.scrollTo(0, 0);
}

// 导航到章节首页
function navigateToSection(sectionId) {
    const section = COURSE_DATA.sections.find(s => s.id === sectionId);
    if (section && section.chapters.length > 0) {
        navigateTo(sectionId, section.chapters[0].id);
    }
}

// 获取前后章节
function getPrevNext(sectionId, chapterId) {
    let allChapters = [];
    COURSE_DATA.sections.forEach(s => {
        s.chapters.forEach(c => {
            allChapters.push({ section: s.id, chapter: c.id, title: c.title });
        });
    });

    const idx = allChapters.findIndex(c => c.section === sectionId && c.chapter === chapterId);
    return {
        prev: idx > 0 ? allChapters[idx - 1] : null,
        next: idx < allChapters.length - 1 ? allChapters[idx + 1] : null
    };
}

// 渲染数学公式
function renderMath(element) {
    if (typeof renderMathInElement === 'function') {
        renderMathInElement(element, {
            delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false }
            ],
            throwOnError: false
        });
    }
}

// 侧边栏控制
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
}

// 搜索功能
function toggleSearch() {
    const panel = document.getElementById('search-panel');
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden')) {
        document.getElementById('search-input').focus();
    }
}

function handleSearch(query) {
    const results = document.getElementById('search-results');
    if (!query || query.length < 2) {
        results.innerHTML = '';
        return;
    }

    let html = '';
    const q = query.toLowerCase();

    COURSE_DATA.sections.forEach(section => {
        section.chapters.forEach(chapter => {
            const textContent = chapter.content.replace(/<[^>]*>/g, '').toLowerCase();
            if (chapter.title.toLowerCase().includes(q) || textContent.includes(q)) {
                const preview = textContent.substring(
                    Math.max(0, textContent.indexOf(q) - 30),
                    textContent.indexOf(q) + 50
                );
                html += `<div class="search-result-item" onclick="navigateTo('${section.id}', '${chapter.id}')">
                    <div class="title">${chapter.title}</div>
                    <div class="preview">...${preview}...</div>
                </div>`;
            }
        });
    });

    results.innerHTML = html || '<p style="color: var(--text-dim); padding: 8px;">未找到相关内容</p>';
}

// 可折叠内容
document.addEventListener('click', function(e) {
    const header = e.target.closest('.collapsible-header');
    if (header) {
        header.parentElement.classList.toggle('open');
    }
});
