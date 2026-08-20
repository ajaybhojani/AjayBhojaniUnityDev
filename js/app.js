/**
 * Ajay Bhojani - Senior Unity Developer Portfolio Interactive Engine
 * Handles rendering, filter states, modal project detail views, AI workflow rendering, and config bindings.
 */

document.addEventListener('DOMContentLoaded', () => {
    initConfigurationBindings();
    renderAIWorkflowSection();
    renderLifecycleSteps();
    renderIndieGames();
    renderProjectsGallery('All');
    renderServicesGrid();
    setupCategoryFilters();
    setupModalListeners();
    setupMobileNav();
});

/**
 * Bind central profile config to dynamic DOM elements
 */
function initConfigurationBindings() {
    const p = window.profile || {};

    // Hero bindings
    const heroTitle = document.getElementById('hero-title');
    const heroSubtitle = document.getElementById('hero-subtitle');
    const heroDesc = document.getElementById('hero-description');

    if (heroTitle) heroTitle.textContent = p.heroTitle || 'Senior Unity3D Game Developer';
    if (heroSubtitle) heroSubtitle.textContent = p.heroSubtitle || 'Indie Game Developer • Freelancer • Game Publisher';
    if (heroDesc) heroDesc.textContent = p.heroDescription || '10+ years of experience building, publishing and optimizing mobile, multiplayer and cross-platform games.';

    // Universal LinkedIn link update
    const linkedinElements = document.querySelectorAll('.bind-linkedin');
    linkedinElements.forEach(el => {
        el.href = p.linkedinUrl || 'https://www.linkedin.com/in/ajay-bhojani-20652a74';
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
    });

    // Universal Unity website link update
    const unityElements = document.querySelectorAll('.bind-unity');
    unityElements.forEach(el => {
        el.href = p.unityUrl || 'https://unity.com/';
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
    });

    // Email mailto binding
    const emailElements = document.querySelectorAll('.bind-email');
    emailElements.forEach(el => {
        el.href = `mailto:${p.email || 'bhojaniajay@gmail.com'}`;
    });
}

/**
 * Render AI Game Development & Creative Workflow Section
 */
function renderAIWorkflowSection() {
    const flowContainer = document.getElementById('ai-workflow-flow-container');
    const toolsContainer = document.getElementById('ai-tools-grid-container');

    if (flowContainer && window.aiWorkflowSteps) {
        flowContainer.innerHTML = window.aiWorkflowSteps.map(step => `
            <div class="ai-flow-step">
                <div class="ai-step-badge">${step.step}</div>
                <div class="ai-step-title">${escapeHTML(step.title || step.stage)}</div>
                <div class="ai-step-desc">${escapeHTML(step.desc)}</div>
            </div>
        `).join('');
    }

    if (toolsContainer && window.aiToolsConfig) {
        const tools = Object.values(window.aiToolsConfig);
        toolsContainer.innerHTML = tools.map(t => `
            <div class="ai-tool-card">
                <div class="ai-tool-header">
                    <span class="ai-tool-category">${escapeHTML(t.category)}</span>
                </div>
                <h4 class="ai-tool-name">${escapeHTML(t.name)}</h4>
                <p class="ai-tool-desc">${escapeHTML(t.desc)}</p>
                <a href="${escapeHTML(t.url)}" target="_blank" rel="noopener noreferrer" class="ai-tool-link">
                    Official Website <i class="fas fa-external-link-alt"></i>
                </a>
            </div>
        `).join('');
    }
}

/**
 * Render complete game lifecycle steps
 */
function renderLifecycleSteps() {
    const container = document.getElementById('lifecycle-flow-container');
    if (!container || !window.lifecycleSteps) return;

    container.innerHTML = window.lifecycleSteps.map(step => `
        <div class="lifecycle-card">
            <div class="lifecycle-num">${step.number}</div>
            <div class="lifecycle-stage">${escapeHTML(step.stage)}</div>
            <div class="lifecycle-desc">${escapeHTML(step.desc)}</div>
        </div>
    `).join('');
}

/**
 * Render Featured Indie Games Section
 * Filters projects where isIndie is true
 */
function renderIndieGames() {
    const container = document.getElementById('indie-games-container');
    if (!container || !window.projects) return;

    const indieProjects = window.projects.filter(p => p.isIndie === true);

    container.innerHTML = indieProjects.map(game => `
        <div class="game-card-indie" data-id="${game.id}">
            <div class="game-card-media">
                ${game.logoIcon ? `
                    <div class="project-icon-badge">
                        <img src="${game.logoIcon}" alt="${escapeHTML(game.title)} Icon" class="project-icon-img" />
                    </div>
                ` : ''}
                <img src="${game.image}" alt="${escapeHTML(game.title)}" class="game-card-img" onerror="this.src='assets/images/candy_loader_cover.png'" />
                <span class="game-status-badge ${getStatusClass(game.status)}">${escapeHTML(game.status)}</span>
            </div>
            <div class="game-card-body">
                <h3 class="game-title">${escapeHTML(game.title)}</h3>
                <div class="game-meta">
                    <span><i class="fas fa-gamepad"></i> ${escapeHTML(game.genre || 'Indie Game')}</span>
                    <span>•</span>
                    <span><i class="fas fa-mobile-alt"></i> ${(game.platform || []).join(', ')}</span>
                </div>
                <p class="game-description">${escapeHTML(game.description)}</p>
                
                <div class="game-tech-stack">
                    ${(game.technologies || []).map(t => `<span class="tech-tag">${escapeHTML(t)}</span>`).join('')}
                </div>

                <div class="game-card-actions">
                    ${renderProjectButtons(game)}
                    <button class="btn btn-secondary btn-sm" onclick="openProjectModal('${game.id}')">
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Helper to compute status badge styling
 */
function getStatusClass(status) {
    if (!status) return 'status-published';
    const s = status.toLowerCase();
    if (s.includes('published')) return 'status-published';
    if (s.includes('development')) return 'status-indevelopment';
    if (s.includes('prototype')) return 'status-prototype';
    return 'status-published';
}

/**
 * Render Projects Gallery based on category filter
 */
function renderProjectsGallery(filterCategory = 'All') {
    const container = document.getElementById('projects-gallery-container');
    if (!container || !window.projects) return;

    // Exclude Indie Games (isIndie === true) to prevent duplication with the Indie Games section
    let filteredList = window.projects.filter(p => p.isIndie !== true);

    if (filterCategory !== 'All') {
        filteredList = filteredList.filter(p => {
            if (Array.isArray(p.category)) {
                return p.category.includes(filterCategory);
            }
            return p.category === filterCategory;
        });
    }

    if (filteredList.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
                <i class="fas fa-folder-open" style="font-size: 3rem; margin-bottom: 16px; color: var(--primary-cyan);"></i>
                <h3>No projects found under category "${escapeHTML(filterCategory)}"</h3>
            </div>
        `;
        return;
    }

    container.innerHTML = filteredList.map(project => `
        <div class="project-card" onclick="openProjectModal('${project.id}')">
            <div class="project-thumb">
                ${project.logoIcon ? `
                    <div class="project-icon-badge">
                        <img src="${project.logoIcon}" alt="${escapeHTML(project.title)} Icon" class="project-icon-img" />
                    </div>
                ` : ''}
                <img src="${project.image}" alt="${escapeHTML(project.title)}" onerror="this.src='assets/images/candy_loader_cover.png'" />
                <span class="project-category-badge">${Array.isArray(project.category) ? project.category[0] : project.category}</span>
            </div>
            <div class="project-content">
                <h3 class="project-title">${escapeHTML(project.title)}</h3>
                <p class="project-desc">${escapeHTML(project.description)}</p>
                
                <div class="game-tech-stack" style="margin-bottom: 12px;">
                    ${(project.technologies || []).slice(0, 3).map(t => `<span class="tech-tag">${escapeHTML(t)}</span>`).join('')}
                </div>

                <div class="project-actions" onclick="event.stopPropagation()">
                    ${renderProjectButtons(project)}
                    <button class="btn btn-outline-cyan btn-sm" onclick="openProjectModal('${project.id}')">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Render Services Grid
 */
function renderServicesGrid() {
    const container = document.getElementById('services-grid-container');
    if (!container || !window.services) return;

    container.innerHTML = window.services.map(s => `
        <div class="service-card">
            <div class="service-icon">
                ${s.logo ? `<img src="${s.logo}" alt="${escapeHTML(s.title)}" style="width: 36px; height: 36px; object-fit: contain;" />` : `<i class="fas ${s.icon}"></i>`}
            </div>
            <h4 class="service-title">${escapeHTML(s.title)}</h4>
            <p class="service-desc">${escapeHTML(s.desc)}</p>
        </div>
    `).join('');
}

/**
 * Setup filter buttons logic
 */
function setupCategoryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            renderProjectsGallery(category);
        });
    });
}

/**
 * Render Project Link Buttons Dynamically (Hides empty URLs)
 */
function renderProjectButtons(project) {
    let html = '';

    if (project.googlePlayUrl && project.googlePlayUrl.trim() !== '') {
        html += `<a href="${escapeHTML(project.googlePlayUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm"><i class="fab fa-google-play"></i> Google Play</a>`;
    }
    if (project.appStoreUrl && project.appStoreUrl.trim() !== '') {
        html += `<a href="${escapeHTML(project.appStoreUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm"><i class="fab fa-app-store-ios"></i> App Store</a>`;
    }
    if (project.projectUrl && project.projectUrl.trim() !== '') {
        html += `<a href="${escapeHTML(project.projectUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><i class="fas fa-external-link-alt"></i> View Project</a>`;
    }
    if (project.videoUrl && project.videoUrl.trim() !== '' && project.videoUrl !== project.youtubeUrl) {
        html += `<a href="${escapeHTML(project.videoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm"><i class="fas fa-video"></i> Watch Video</a>`;
    }
    if (project.youtubeUrl && project.youtubeUrl.trim() !== '') {
        html += `<a href="${escapeHTML(project.youtubeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm"><i class="fab fa-youtube"></i> Watch Gameplay</a>`;
    }
    if (project.githubUrl && project.githubUrl.trim() !== '') {
        html += `<a href="${escapeHTML(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm"><i class="fab fa-github"></i> View GitHub</a>`;
    }

    return html;
}

/**
 * Project Detail Modal Handler
 */
function openProjectModal(projectId) {
    const project = window.projects.find(p => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById('project-modal');
    const modalContent = document.getElementById('modal-dynamic-content');

    const categories = Array.isArray(project.category) ? project.category : [project.category];
    const cleanCategories = categories.filter(c => c !== 'Published Games' && c !== 'Published' && c !== 'Indie Games');
    const categoriesText = cleanCategories.length > 0 ? cleanCategories.join(', ') : categories[0];
    const platformsText = Array.isArray(project.platform) ? project.platform.join(', ') : project.platform;
    const techText = (project.technologies || []).join(', ');

    // Deduplicate screenshots against main cover image and duplicates
    const validScreenshots = (project.screenshots || []).filter((s, idx, self) => 
        s && s !== project.image && self.indexOf(s) === idx
    );

    modalContent.innerHTML = `
        <div class="modal-header">
            <h2 class="modal-title" style="display: flex; align-items: center; gap: 12px;">
                ${project.logoIcon ? `<img src="${project.logoIcon}" style="width: 36px; height: 36px; object-fit: contain;" />` : ''}
                ${escapeHTML(project.title)}
            </h2>
            <div class="modal-subtitle">
                <span><i class="fas fa-tag"></i> ${escapeHTML(categoriesText)}</span>
                <span>•</span>
                <span><i class="fas fa-user-tag"></i> ${escapeHTML(project.role || 'Senior Unity Developer')}</span>
                <span>•</span>
                <span><i class="fas fa-mobile-alt"></i> ${escapeHTML(platformsText)}</span>
            </div>
        </div>

        <img src="${project.image}" alt="${escapeHTML(project.title)}" class="modal-cover" onerror="this.src='assets/images/candy_loader_cover.png'" />

        <div class="modal-section-title">Project Overview</div>
        <p class="section-description" style="font-size: 1rem;">${escapeHTML(project.description)}</p>

        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin: 20px 0;">
            <div class="stat-item">
                <div class="stat-label">Development Status</div>
                <div style="font-weight: 700; color: var(--primary-cyan); margin-top: 4px;">${escapeHTML(project.status || 'Published')}</div>
            </div>
            <div class="stat-item">
                <div class="stat-label">Technologies</div>
                <div style="font-weight: 700; color: #fff; margin-top: 4px; font-size: 0.85rem;">${escapeHTML(techText)}</div>
            </div>
        </div>

        ${project.clientName ? `
            <div class="pillar-quote" style="margin: 16px 0;">
                <i class="fas fa-shield-alt"></i> Confidentiality Note: Developed for ${escapeHTML(project.clientName)}. Client details protected under NDA.
            </div>
        ` : ''}

        <div class="modal-section-title">My Technical Contributions</div>
        <ul class="modal-bullets">
            ${(project.contribution || [
                "Architected Unity C# core gameplay systems",
                "Implemented UI canvas and player interactions",
                "Optimized asset loading, draw calls, and memory profiling",
                "Integrated monetization networks and analytics"
            ]).map(item => `<li>${escapeHTML(item)}</li>`).join('')}
        </ul>

        ${(validScreenshots.length > 0) ? `
            <div class="modal-section-title">Project Screenshots</div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-bottom: 20px;">
                ${validScreenshots.map(s => `<img src="${s}" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; border: 1px solid var(--border-glass);" />`).join('')}
            </div>
        ` : ''}

        <div class="modal-section-title">External Links & Media</div>
        <div class="modal-links-grid">
            ${renderProjectButtons(project) || '<p style="color: var(--text-muted); font-size: 0.9rem;">No public external links configured for this entry.</p>'}
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function setupModalListeners() {
    const modal = document.getElementById('project-modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeProjectModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProjectModal();
        }
    });
}

/**
 * Mobile Navigation Toggle
 */
function setupMobileNav() {
    const toggle = document.getElementById('mobile-nav-toggle');
    const menu = document.getElementById('nav-menu');
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            menu.classList.toggle('active');
        });
    }
}

/**
 * HTML Escaper Utility
 */
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, function(m) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        }[m];
    });
}

// Make openProjectModal global
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
