// ===== OpenClaw Tools Documentation - Navigation & Search Script =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== Navigation =====
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const categoryCards = document.querySelectorAll('.category-card');
    const toolItems = document.querySelectorAll('.tool-item');
    
    function showPage(pageId) {
        pages.forEach(page => page.classList.remove('active'));
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageId) {
                link.classList.add('active');
            }
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Update URL hash
        history.replaceState(null, null, '#' + pageId);
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showPage(this.dataset.page);
        });
    });
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            showPage(this.dataset.page);
        });
    });
    
    toolItems.forEach(item => {
        item.addEventListener('click', function() {
            showPage(this.dataset.page);
        });
    });
    
    // ===== URL Hash =====
    function handleHash() {
        const hash = window.location.hash.slice(1);
        if (hash) showPage(hash);
    }
    window.addEventListener('hashchange', handleHash);
    handleHash();
    
    // ===== Search =====
    const searchModal = document.getElementById('search-modal');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    
    const toolsData = [
        { name: 'exec', page: 'exec', desc: 'Shell 命令执行', section: 'exec-tool' },
        { name: 'process', page: 'exec', desc: '后台进程管理', section: 'process-tool' },
        { name: 'apply_patch', page: 'exec', desc: '结构化补丁', section: 'apply-patch-tool' },
        { name: 'elevated', page: 'security', desc: '提权模式', section: 'elevated-tool' },
        { name: 'exec-approvals', page: 'security', desc: '命令审批', section: 'exec-approvals-tool' },
        { name: 'diffs', page: 'file', desc: '差异对比渲染', section: 'diffs-tool' },
        { name: 'pdf', page: 'file', desc: 'PDF 文档分析', section: 'pdf-tool' },
        { name: 'web_search', page: 'web', desc: '网络搜索', section: 'web-search-tool' },
        { name: 'web_fetch', page: 'web', desc: '网页抓取', section: 'web-fetch-tool' },
        { name: 'thinking', page: 'smart', desc: '思考级别', section: 'thinking-tool' },
        { name: 'lobster', page: 'smart', desc: '工作流引擎', section: 'lobster-tool' },
        { name: 'loop-detection', page: 'smart', desc: '循环检测', section: 'loop-detection-tool' },
        { name: 'reactions', page: 'messaging', desc: '消息反应', section: 'reactions-tool' },
        { name: 'message', page: 'messaging', desc: '消息发送', section: 'message-tool' },
    ];
    
    function openSearch() {
        searchModal.classList.add('active');
        searchInput.focus();
        searchInput.value = '';
        searchResults.innerHTML = '';
    }
    
    window.openSearch = openSearch;
    
    function closeSearch() {
        searchModal.classList.remove('active');
    }
    
    window.closeSearch = closeSearch;
    
    searchModal.addEventListener('click', function(e) {
        if (e.target === searchModal) closeSearch();
    });
    
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        if (!query) {
            searchResults.innerHTML = '';
            return;
        }
        
        const results = toolsData.filter(t => 
            t.name.toLowerCase().includes(query) || 
            t.desc.toLowerCase().includes(query)
        );
        
        if (results.length === 0) {
            searchResults.innerHTML = '<div class="search-no-results">未找到匹配的工具</div>';
            return;
        }
        
        searchResults.innerHTML = results.map(r => `
            <div class="search-result-item" onclick="goToTool('${r.page}', '${r.section}')">
                <div class="result-name">${r.name}</div>
                <div class="result-page">${r.desc} → ${r.page}</div>
            </div>
        `).join('');
    });
    
    window.goToTool = function(pageId, sectionId) {
        closeSearch();
        showPage(pageId);
        setTimeout(() => {
            const section = document.getElementById(sectionId);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        }, 300);
    };
    
    // ===== Keyboard =====
    document.addEventListener('keydown', function(e) {
        // Cmd/Ctrl+K for search
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            openSearch();
        }
        
        // Escape to close search
        if (e.key === 'Escape' && searchModal.classList.contains('active')) {
            closeSearch();
        }
        
        // Arrow navigation
        if (!searchModal.classList.contains('active')) {
            const pages = Array.from(document.querySelectorAll('.page'));
            const currentPage = document.querySelector('.page.active');
            const idx = pages.indexOf(currentPage);
            
            if (e.key === 'ArrowRight') {
                const next = pages[(idx + 1) % pages.length];
                showPage(next.id);
            } else if (e.key === 'ArrowLeft') {
                const prev = pages[(idx - 1 + pages.length) % pages.length];
                showPage(prev.id);
            } else if (e.key === 'Home') {
                showPage('overview');
            }
        }
    });
    
    // Add keyboard hint
    const hint = document.createElement('div');
    hint.className = 'keyboard-hint';
    hint.innerHTML = '⌘K 搜索 | ← → 切换 | ⌘P 打印 | Home 首页';
    document.body.appendChild(hint);
    
    // Print function
    window.printPage = function() {
        window.print();
    };
    
    // Cmd/Ctrl+P for print
    document.addEventListener('keydown', function(e) {
        if ((e.metaKey || e.ctrlKey) && e.key === 'p') {
            e.preventDefault();
            printPage();
        }
    });
    
    // Collapsible sections
    document.querySelectorAll('.collapsible-header').forEach(header => {
        header.addEventListener('click', function() {
            this.classList.toggle('collapsed');
            this.nextElementSibling.classList.toggle('collapsed');
        });
    });
    
    console.log('🦞 OpenClaw Tools Documentation loaded - v3.0');
});