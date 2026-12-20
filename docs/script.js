// ============================================================
// Site pages: edit this list to add, remove or rename pages.
// `id` must match the `data-page` attribute on that page's <body>.
// ============================================================
const SITE_PAGES = [
    { id: 'about',        label: 'About',        href: 'index.html' },
    { id: 'news',         label: 'News',         href: 'news.html' },
    { id: 'publications', label: 'Publications', href: 'publications.html' },
    { id: 'demos',        label: 'Demos',        href: 'demos.html' },
    { id: 'timeline',     label: 'Timeline',     href: 'timeline.html' },
];

// Shared header + banner, injected into <div id="site-chrome"></div> on every page
// so the nav only has to be maintained in one place.
function renderSiteChrome() {
    const mount = document.getElementById('site-chrome');
    if (!mount) return;

    const currentPage = document.body.dataset.page || 'about';
    const isHome = currentPage === 'about';

    const navLinks = SITE_PAGES.map(p => {
        const active = p.id === currentPage;
        return `<a href="${p.href}" data-page="${p.id}"${active ? ' class="active" aria-current="page"' : ''}>${p.label}</a>`;
    }).join('\n                ');

    mount.outerHTML = `
    <header id="main-header" class="group">
        <div class="header-grid">
            <nav class="mobile-nav-menu header-nav sm:flex sm:flex-row sm:items-center" id="navigation-menu">
                ${navLinks}
            </nav>
            <div class="header-controls flex items-center gap-3">
                <button id="theme-toggle" class="flex h-7 w-7 items-center justify-center rounded-md border border-accent-2/20 bg-accent-2/10 p-1 transition-colors hover:bg-accent-2/20" aria-label="Switch to dark theme">
                    <svg class="sun-icon h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"></path>
                    </svg>
                    <svg class="moon-icon h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
                    </svg>
                </button>
                <button id="toggle-navigation-menu" class="flex h-7 w-7 items-center justify-center rounded-md border border-accent-2/20 bg-accent-2/10 p-1 transition-colors hover:bg-accent-2/20 sm:hidden" aria-expanded="false" aria-label="Toggle navigation menu">
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                    </svg>
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
        </div>
    </header>

    <!-- Banner: full size on the home page, compact on the others.
         Drop your image at assets/banner.jpg (wide, ~2400x800); if missing, a green gradient is used. -->
    <section class="site-banner${isHome ? '' : ' site-banner--compact'}" id="top" aria-label="Introduction">
        <img src="assets/banner.jpg" alt="" class="site-banner-img" onerror="this.remove()">
        <div class="site-banner-overlay"></div>
        <div class="site-banner-content">
            <p class="site-banner-eyebrow">PhD Student · UC Berkeley</p>
            <${isHome ? 'h1' : 'p'} class="site-banner-title"><a href="index.html" class="site-banner-home">Nick Cipolla</a></${isHome ? 'h1' : 'p'}>
            ${isHome ? '<p class="site-banner-tagline">Applying machine learning to observational and experimental astrochemistry.</p>' : ''}
        </div>
    </section>`;
}

// Theme management
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        // Set initial theme
        this.setTheme(this.theme);
        
        // Add event listener to theme toggle button
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    setTheme(theme) {
        this.theme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Update theme toggle button aria-label
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.setAttribute('aria-label', 
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            );
            // Update icon visibility explicitly to avoid any flash
            const sun = themeToggle.querySelector('.sun-icon');
            const moon = themeToggle.querySelector('.moon-icon');
            if (sun && moon) {
                if (theme === 'dark') {
                    sun.style.display = 'block';
                    moon.style.display = 'none';
                } else {
                    sun.style.display = 'none';
                    moon.style.display = 'block';
                }
            }
        }
    }

    toggleTheme() {
        const newTheme = this.theme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }
}

// Mobile navigation management
class MobileNavigation {
    constructor() {
        this.menuOpen = false;
        this.init();
    }

    init() {
        const mobileButton = document.getElementById('toggle-navigation-menu');
        const header = document.getElementById('main-header');
        
        if (mobileButton && header) {
            mobileButton.addEventListener('click', () => {
                this.toggleMenu(header, mobileButton);
            });
        }

        // Close menu when clicking on navigation links (mobile)
        const navLinks = document.querySelectorAll('#navigation-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (this.menuOpen && header && mobileButton) {
                    this.toggleMenu(header, mobileButton);
                }
            });
        });

        // Close menu when clicking outside (mobile)
        document.addEventListener('click', (e) => {
            if (this.menuOpen && 
                !e.target.closest('#main-header') && 
                header && mobileButton) {
                this.toggleMenu(header, mobileButton);
            }
        });

        // Handle touch events for better mobile interaction
        document.addEventListener('touchstart', (e) => {
            if (this.menuOpen && 
                !e.target.closest('#main-header') && 
                header && mobileButton) {
                this.toggleMenu(header, mobileButton);
            }
        }, { passive: true });

        // Handle escape key to close menu
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.menuOpen && header && mobileButton) {
                this.toggleMenu(header, mobileButton);
            }
        });
    }

    toggleMenu(header, button) {
        this.menuOpen = !this.menuOpen;
        
        if (this.menuOpen) {
            header.classList.add('menu-open');
            document.body.classList.add('menu-open');
            // Prevent background scrolling on mobile
            document.body.style.overflow = 'hidden';
        } else {
            header.classList.remove('menu-open');
            document.body.classList.remove('menu-open');
            // Restore background scrolling
            document.body.style.overflow = '';
        }
        
        button.setAttribute('aria-expanded', this.menuOpen.toString());
    }
}

// Smooth scrolling for navigation links
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        // Handle navigation link clicks
        const navLinks = document.querySelectorAll('a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Compute dynamic offset based on actual header height
                    const header = document.getElementById('main-header');
                    const headerHeight = header ? Math.ceil(header.getBoundingClientRect().height) : 0;
                    const extraMargin = 8; // small breathing room below the header
                    const targetRect = targetElement.getBoundingClientRect();
                    const targetPosition = window.pageYOffset + targetRect.top - (headerHeight + extraMargin);
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update URL without triggering scroll
                    history.pushState(null, null, targetId);
                }
            });
        });
    }
}

// Active navigation link highlighting is now done in renderSiteChrome(),
// based on the <body data-page="..."> of the current page.

// Header state: reveal the small name once the banner's big name is out of view,
// and add a subtle shadow once the page has scrolled.
class HeaderState {
    constructor() {
        this.header = document.getElementById('main-header');
        this.banner = document.querySelector('.site-banner');
        if (!this.header) return;

        if (this.banner && 'IntersectionObserver' in window) {
            const title = this.banner.querySelector('.site-banner-title') || this.banner;
            const observer = new IntersectionObserver(([entry]) => {
                this.header.classList.toggle('show-title', !entry.isIntersecting);
            }, { rootMargin: `-${this.header.offsetHeight}px 0px 0px 0px` });
            observer.observe(title);
        } else {
            this.header.classList.add('show-title');
        }

        const onScroll = () => this.header.classList.toggle('is-scrolled', window.scrollY > 8);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }
}

// Performance optimization: Lazy load images if any are added
class LazyImageLoader {
    constructor() {
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        observer.unobserve(img);
                    }
                });
            });

            const lazyImages = document.querySelectorAll('img[data-src]');
            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }
}

// Markdown content loader
class MarkdownLoader {
    constructor() {
        this.sections = ['about', 'news', 'publications', 'demos', 'timeline'];
        // How many news items to show on the home page
        this.recentNewsCount = 4;
        this.init();
    }

    init() {
        // Load all markdown sections
        this.sections.forEach(section => {
            this.loadMarkdown(section);
        });
        this.loadRecentNews();
    }

    // Home page: show the latest few items from news.md with a link to the full page
    async loadRecentNews() {
        const contentElement = document.getElementById('recent-news-content');
        if (!contentElement) return;
        try {
            const response = await fetch('news.md');
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const temp = document.createElement('div');
            temp.innerHTML = this.parseMarkdown(await response.text());
            const items = Array.from(temp.querySelectorAll('li'))
                .slice(0, this.recentNewsCount)
                .map(li => li.outerHTML)
                .join('\n');
            contentElement.innerHTML = `
                <h2 class="title">Recent News</h2>
                <ul>${items}</ul>
                <p><a href="news.html" class="cactus-link">See all news →</a></p>`;
            if (typeof window.applyBHoverEffect === 'function') {
                window.applyBHoverEffect(contentElement);
            }
        } catch (error) {
            console.warn('Could not load recent news:', error.message);
            contentElement.closest('section')?.remove();
        }
    }

    async loadMarkdown(section) {
        const contentElement = document.getElementById(`${section}-content`);
        if (!contentElement) return;

        // Try multiple path strategies for better compatibility
        const pathsToTry = [
            `./${section}.md`,           // Relative to current directory
            `${section}.md`,             // Direct relative path
            `/${section}.md`             // Absolute from root (for some GitHub Pages setups)
        ];

        let lastError = null;
        
        for (const fullPath of pathsToTry) {
            try {
                console.log(`Trying to fetch: ${fullPath}`);
                const response = await fetch(fullPath);
                if (response.ok) {
                    const markdown = await response.text();
                    const html = this.parseMarkdown(markdown);
                    contentElement.innerHTML = html;
                    // Apply hover effect to new content
                    if (typeof window.applyBHoverEffect === 'function') {
                        window.applyBHoverEffect(contentElement);
                    }
                    console.log(`Successfully loaded ${section} from: ${fullPath}`);
                    return; // Success, exit early
                } else {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
            } catch (error) {
                console.warn(`Failed to load ${section} from ${fullPath}:`, error.message);
                lastError = error;
                // Continue to next path
            }
        }

        // If we get here, all paths failed
        console.error(`Error loading ${section} content - all paths failed:`, lastError);
        console.log(`Current location: ${window.location.href}`);
        contentElement.innerHTML = `
            <div class="error-message">
                <p>Sorry, unable to load ${section} content at this time.</p>
                <p><small>Last error: ${lastError?.message || 'Unknown error'}</small></p>
                <p><small>Tried paths: ${pathsToTry.join(', ')}</small></p>
            </div>
        `;
        // Apply hover effect to error content
        if (typeof window.applyBHoverEffect === 'function') {
            window.applyBHoverEffect(contentElement);
        }
    }

    parseMarkdown(markdown) {
        let html = markdown;

        // Step 1: Extract and protect block-level HTML so paragraph logic doesn't mangle it.
        // This handles <iframe>, <div>, <section>, etc. and preserves them exactly as-is.
        const blocks = [];
        html = html.replace(/(<(?:iframe|div|section|article|blockquote|pre|table)[^>]*>[\s\S]*?<\/(?:iframe|div|section|article|blockquote|pre|table)>)/gi, (match) => {
            const placeholder = `\x00BLOCK${blocks.length}\x00`;
            blocks.push(match);
            return placeholder;
        });

        // Convert headers
        html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
        html = html.replace(/^## (.*$)/gim, '<h2 class="title">$1</h2>');
        html = html.replace(/^# (.*$)/gim, '<h1 class="title">$1</h1>');

        // Convert bold text
        html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

        // Convert italic text
        html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

        // Convert links
        html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="cactus-link">$1</a>');

        // Convert unordered lists
        html = html.replace(/^\s*- (.+)$/gm, '<li>$1</li>');
        html = html.replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1</ul>');

        // Convert paragraphs (split by double newlines)
        const paragraphs = html.split(/\n\s*\n/);
        html = paragraphs.map(p => {
            p = p.trim();
            if (!p) return '';

            // Skip placeholders and anything already wrapped in HTML tags
            if (p.startsWith('\x00BLOCK')) return p;
            if (/<[a-z][\s\S]*>/i.test(p)) return p;

            return `<p>${p}</p>`;
        }).join('\n\n');

        // Clean up nested tags
        html = html.replace(/<ul>\s*(<li>.*?<\/li>)\s*<\/ul>/gs, '<ul>$1</ul>');
        html = html.replace(/<li><\/li>/g, '');

        // Convert horizontal rules
        html = html.replace(/^---$/gm, '<hr>');

        // Step 2: Restore protected block HTML
        html = html.replace(/\x00BLOCK(\d+)\x00/g, (_, i) => blocks[parseInt(i)]);

        return html;
    }
}

// Hover effect for letter 'b' and 'B'
(function() {
    function applyBHoverEffect(root) {
        const targetRoot = root || document.body;
        if (!targetRoot) return;

        const walker = document.createTreeWalker(
            targetRoot,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode(node) {
                    const value = node.nodeValue;
                    if (!value || (value.indexOf('b') === -1 && value.indexOf('B') === -1)) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    const parent = node.parentNode;
                    if (!parent) return NodeFilter.FILTER_REJECT;
                    const tag = parent.nodeName;
                    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') {
                        return NodeFilter.FILTER_REJECT;
                    }
                    if (parent.classList && parent.classList.contains('hover-b')) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );

        const nodesToProcess = [];
        let current;
        while ((current = walker.nextNode())) {
            nodesToProcess.push(current);
        }

        nodesToProcess.forEach((textNode) => {
            const text = textNode.nodeValue;
            const fragment = document.createDocumentFragment();
            let buffer = '';

            for (let i = 0; i < text.length; i++) {
                const ch = text[i];
                if (ch === 'b' || ch === 'B') {
                    if (buffer) {
                        fragment.appendChild(document.createTextNode(buffer));
                        buffer = '';
                    }
                    const span = document.createElement('span');
                    span.className = 'hover-b';
                    span.textContent = ch;
                    fragment.appendChild(span);
                } else {
                    buffer += ch;
                }
            }

            if (buffer) {
                fragment.appendChild(document.createTextNode(buffer));
            }

            if (textNode.parentNode) {
                textNode.parentNode.replaceChild(fragment, textNode);
            }
        });
    }

    window.applyBHoverEffect = applyBHoverEffect;
})();

// Bee spawning when clicking on a 'b'/'B'
(function() {
    function spawnBeeFromElement(el) {
        const rect = el.getBoundingClientRect();
        const startX = rect.left + rect.width / 2;
        const startY = rect.top + rect.height / 2;

        const bee = document.createElement('div');
        bee.className = 'flying-bee';
        bee.textContent = '🐝';
        bee.style.left = startX + 'px';
        bee.style.top = startY + 'px';

        // Random off-screen direction
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.max(window.innerWidth, window.innerHeight) + 200;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;
        bee.style.setProperty('--dx', dx + 'px');
        bee.style.setProperty('--dy', dy + 'px');

        document.body.appendChild(bee);

        const cleanup = () => {
            if (bee && bee.parentNode) bee.parentNode.removeChild(bee);
        };
        bee.addEventListener('animationend', cleanup, { once: true });
        setTimeout(cleanup, 4000);
    }

    document.addEventListener('click', (e) => {
        const target = e.target;
        if (target && target.classList && target.classList.contains('hover-b')) {
            spawnBeeFromElement(target);
        }
    });
})();

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Build the shared header/banner first so the components below can find them
    renderSiteChrome();

    // Initialize all components
    new ThemeManager();
    new MobileNavigation();
    new SmoothScroll();
    new HeaderState();

    new LazyImageLoader();
    new MarkdownLoader();
    
    // Apply hover effect to all 'b' letters on initial content
    if (typeof window.applyBHoverEffect === 'function') {
        window.applyBHoverEffect(document.body);
    }

    // Initialize party hat explosion feature
    new PartyHatExplosion();
    
    // Add loading state management
    document.body.classList.add('loaded');
    
    // Console message for developers
    console.log('🌵 Portfolio site loaded successfully!');
    console.log('🎉 Click the logo for a party surprise!');
    console.log('Built with inspiration from astro-theme-cactus');
});

// Handle page visibility changes (pause animations when not visible)
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
        document.body.classList.add('paused');
    } else {
        document.body.classList.remove('paused');
    }
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Handle keyboard navigation for theme toggle
    if (e.key === 't' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.click();
        }
    }
});

// Party Hat Explosion Feature
class PartyHatExplosion {
    constructor() {
        this.isAnimating = false;
        this.init();
    }

    init() {
        // Find the logo link and add click handler
        const logoLink = document.querySelector('#main-header a[href="#"]');
        if (logoLink) {
            logoLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.triggerExplosion();
            });
        }
    }

    triggerExplosion() {
        // Check if user prefers reduced motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            // Just do a simple pulse for users who prefer reduced motion
            const logoSvg = document.querySelector('#main-header svg');
            if (logoSvg) {
                logoSvg.classList.add('logo-party-pulse');
                setTimeout(() => {
                    logoSvg.classList.remove('logo-party-pulse');
                }, 600);
            }
            return;
        }
        
        // Get logo position for explosion origin
        const logoSvg = document.querySelector('#main-header svg');
        if (!logoSvg) return;
        
        const logoRect = logoSvg.getBoundingClientRect();
        const centerX = logoRect.left + logoRect.width / 2;
        const centerY = logoRect.top + logoRect.height / 2;
        const explosionId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        
        // Add pulse animation to logo
        logoSvg.classList.add('logo-party-pulse');
        
        // Create party hats explosion
        this.createPartyHats(centerX, centerY, explosionId);
        
        // Create sparkles
        this.createSparkles(centerX, centerY, explosionId);
        
        // Clean up after animation
        setTimeout(() => {
            logoSvg.classList.remove('logo-party-pulse');
            // Clean up any remaining elements for this explosion only
            this.cleanupExplosionElements(explosionId);
        }, 2500);
    }

    cleanupExplosionElements(explosionId) {
        // Remove any remaining party hats for this explosion
        const remainingHats = document.querySelectorAll(`.party-hat[data-explosion="${explosionId}"]`);
        remainingHats.forEach(hat => {
            if (hat.parentNode) {
                hat.parentNode.removeChild(hat);
            }
        });
        
        // Remove any remaining sparkles for this explosion
        const remainingSparkles = document.querySelectorAll(`.party-sparkle[data-explosion="${explosionId}"]`);
        remainingSparkles.forEach(sparkle => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        });
    }

    createPartyHats(centerX, centerY, explosionId) {
        const hatCount = 12; // Number of party hats to create
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'];
        
        for (let i = 0; i < hatCount; i++) {
            const hat = document.createElement('div');
            hat.className = 'party-hat';
            hat.setAttribute('data-explosion', explosionId);
            
            // Create party hat SVG
            hat.innerHTML = this.getPartyHatSVG(colors[i % colors.length]);
            
            // Calculate explosion direction
            const angle = (360 / hatCount) * i;
            const radian = (angle * Math.PI) / 180;
            const distance = 150 + Math.random() * 100; // Random distance between 150-250px
            
            const targetX = centerX + Math.cos(radian) * distance;
            const targetY = centerY + Math.sin(radian) * distance;
            
            // Set initial position
            hat.style.left = centerX + 'px';
            hat.style.top = centerY + 'px';
            
            // Add to DOM
            document.body.appendChild(hat);
            
            // Trigger animation with slight delay for staggered effect
            setTimeout(() => {
                hat.classList.add('exploding');
                hat.style.left = targetX + 'px';
                hat.style.top = targetY + 'px';
                hat.style.transition = 'left 2s cubic-bezier(0.25, 0.46, 0.45, 0.94), top 2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            }, i * 50);
            
            // Clean up after animation
            setTimeout(() => {
                if (hat.parentNode) {
                    hat.parentNode.removeChild(hat);
                }
            }, 2500);
        }
    }

    createSparkles(centerX, centerY, explosionId) {
        const sparkleCount = 20;
        
        for (let i = 0; i < sparkleCount; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'party-sparkle';
            sparkle.setAttribute('data-explosion', explosionId);
            
            // Random colors for sparkles
            const hue = Math.random() * 360;
            sparkle.style.background = `hsl(${hue}, 70%, 60%)`;
            
            // Calculate explosion direction
            const angle = Math.random() * 360;
            const radian = (angle * Math.PI) / 180;
            const distance = 80 + Math.random() * 120;
            
            const targetX = centerX + Math.cos(radian) * distance;
            const targetY = centerY + Math.sin(radian) * distance;
            
            // Set initial position
            sparkle.style.left = centerX + 'px';
            sparkle.style.top = centerY + 'px';
            
            // Add to DOM
            document.body.appendChild(sparkle);
            
            // Trigger animation with slight delay
            setTimeout(() => {
                sparkle.classList.add('exploding');
                sparkle.style.left = targetX + 'px';
                sparkle.style.top = targetY + 'px';
                sparkle.style.transition = 'left 1.5s ease-out, top 1.5s ease-out';
            }, i * 30);
            
            // Clean up after animation
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 2000);
        }
    }

    getPartyHatSVG(color) {
        return `
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <!-- Party hat triangle -->
                <path d="M50 10 L20 80 L80 80 Z" fill="${color}" stroke="#333" stroke-width="2"/>
                <!-- Hat brim -->
                <ellipse cx="50" cy="80" rx="30" ry="8" fill="#333"/>
                <!-- Decorative stripes -->
                <path d="M25 35 L75 35" stroke="white" stroke-width="2" opacity="0.8"/>
                <path d="M30 50 L70 50" stroke="white" stroke-width="2" opacity="0.8"/>
                <path d="M35 65 L65 65" stroke="white" stroke-width="2" opacity="0.8"/>
                <!-- Pom-pom on top -->
                <circle cx="50" cy="10" r="6" fill="white" stroke="#333" stroke-width="1"/>
                <circle cx="50" cy="10" r="3" fill="${color}"/>
            </svg>
        `;
    }
}

// Add reduced motion support
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    document.documentElement.style.setProperty('scroll-behavior', 'auto');
}

// Listen for changes in motion preference
prefersReducedMotion.addEventListener('change', () => {
    if (prefersReducedMotion.matches) {
        document.documentElement.style.setProperty('scroll-behavior', 'auto');
    } else {
        document.documentElement.style.setProperty('scroll-behavior', 'smooth');
    }
});
// Resize the demo iframe to fit its content (the demo posts { iframeHeight } to the parent)
window.addEventListener('message', (e) => {
    if (e.data && e.data.iframeHeight) {
        const iframe = document.querySelector('#demos-content iframe');
        if (iframe) iframe.style.height = e.data.iframeHeight + 'px';
    }
});