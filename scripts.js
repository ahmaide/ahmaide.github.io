/* --- 1. Theme Logic (Same as before) --- */
function toggleTheme() {
    const body = document.body;
    const isDark = body.getAttribute('data-theme') !== 'light';
    const newTheme = isDark ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    const toggleSwitch = document.getElementById('theme-toggle');

    if (savedTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
        if(toggleSwitch) toggleSwitch.checked = true;
    } else {
        document.body.setAttribute('data-theme', 'dark');
    }

    /* --- Contact Form Logic (Same as before) --- */
    const form = document.getElementById('contact-form');
    const notification = document.getElementById('notification');

    if (form) {
        form.addEventListener('submit', async function(event) {
            event.preventDefault();
            const formData = new FormData(form);
            try {
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });
                if (response.ok) {
                    form.reset();
                    showNotification();
                } else {
                    alert("Oops! There was a problem sending your message.");
                }
            } catch (error) {
                alert("Oops! There was a problem sending your message.");
            }
        });
    }

    function showNotification() {
        notification.classList.add('show');
        setTimeout(() => { notification.classList.remove('show'); }, 4000);
    }
});


function addProject(project, gridId) {
    const grid = document.getElementById(gridId || 'projects-grid');
    if (!grid) return;

    const card = document.createElement('div');
    card.className = 'project-card glass-card reveal';

    const imgContainer = document.createElement('div');
    imgContainer.className = 'card-image';
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = project.title;
    img.loading = 'lazy';
    img.onerror = function() {
        this.onerror = null;
        imgContainer.classList.add('no-image');
        this.remove();
    };
    imgContainer.appendChild(img);

    const content = document.createElement('div');
    content.className = 'card-content';

    const h3 = document.createElement('h3');
    h3.textContent = project.title;

    const p = document.createElement('p');
    p.textContent = project.description;

    const toolsContainer = document.createElement('div');
    toolsContainer.className = 'tech-tags';
    (project.tools || '').split(',').filter(t => t.trim()).forEach(tool => {
        const span = document.createElement('span');
        span.textContent = tool.trim();
        toolsContainer.appendChild(span);
    });

    const linksContainer = document.createElement('div');
    linksContainer.className = 'card-links';
    (project.links || []).forEach(link => {
        linksContainer.appendChild(createLinkBtn(link.url, link.icon, link.label));
    });

    content.appendChild(h3);
    content.appendChild(p);
    content.appendChild(toolsContainer);
    content.appendChild(linksContainer);

    card.appendChild(imgContainer);
    card.appendChild(content);
    grid.appendChild(card);
    observeReveal(card);
}

function createLinkBtn(url, iconClass, text) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.className = 'project-btn';
    const icon = document.createElement('i');
    icon.className = iconClass;
    a.appendChild(icon);
    a.appendChild(document.createTextNode(' ' + text));
    return a;
}

/* --- Scroll reveal: content stays visible if JavaScript or the observer is unavailable --- */
let revealObserver = null;
if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('reveal-enabled');
    revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
}

function observeReveal(el) {
    if (revealObserver) revealObserver.observe(el); else el.classList.add('visible');
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.reveal').forEach(observeReveal);
});
