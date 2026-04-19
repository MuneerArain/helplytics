export function initTheme() {
  const saved = localStorage.getItem('hh-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
}

export function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('hh-theme', next);
  const btn = document.querySelector('.theme-toggle');
  if (btn) btn.textContent = next === 'dark' ? '☀️' : '🌙';
}

export function getThemeIcon() {
  return (localStorage.getItem('hh-theme') || 'light') === 'dark' ? '☀️' : '🌙';
}

export function showToast(msg, type = 'success') {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.className = `toast ${type}`;
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => t.classList.remove('show'), 3000);
}

export function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem('hh-user') || 'null'); } catch { return null; }
}

export function setCurrentUser(user) {
  localStorage.setItem('hh-user', JSON.stringify(user));
}

export function clearCurrentUser() {
  localStorage.removeItem('hh-user');
}

// Detect if we are in root (index.html) or inside pages/ folder
function basePath() {
  const path = window.location.pathname;
  // if path ends with /pages/something.html we are in pages/
  if (path.includes('/pages/')) return '../';
  return './';
}

export function requireAuth() {
  const user = getCurrentUser();
  if (!user) {
    const base = basePath();
    window.location.href = base + 'pages/auth.html';
    return null;
  }
  return user;
}

export function buildNav(activePage) {
  const user = getCurrentUser();
  const themeIcon = getThemeIcon();
  const base = basePath();

  const links = user ? [
    { href: base + 'pages/dashboard.html',    label: 'Dashboard',    id: 'dashboard' },
    { href: base + 'pages/explore.html',      label: 'Explore',      id: 'explore' },
    { href: base + 'pages/leaderboard.html',  label: 'Leaderboard',  id: 'leaderboard' },
    { href: base + 'pages/notifications.html',label: 'Notifications', id: 'notifications' },
    { href: base + 'pages/ai-center.html',    label: 'AI Center',    id: 'ai-center' },
    { href: base + 'pages/profile.html',      label: 'Profile',      id: 'profile' },
  ] : [
    { href: base + 'index.html',              label: 'Home',         id: 'home' },
    { href: base + 'pages/auth.html',         label: 'Login',        id: 'auth' },
    { href: base + 'pages/auth.html',         label: 'Sign Up',      id: 'signup' },
  ];

  const linksHTML = links.map(l =>
    `<li><a href="${l.href}" class="${activePage === l.id ? 'active' : ''}">${l.label}</a></li>`
  ).join('');

  const logoHref = user ? base + 'pages/dashboard.html' : base + 'index.html';

  return `
    <nav>
      <a href="${logoHref}" class="nav-logo">
        <div class="nav-logo-icon">H</div>
        HelpHub AI
      </a>
      <ul class="nav-links">${linksHTML}</ul>
      <button class="theme-toggle" onclick="window.__toggleTheme()" title="Toggle theme">${themeIcon}</button>
    </nav>
  `;
}

export function avatarColor(name) {
  const colors = ['#e85d5d','#e8935d','#d4a32a','#5da858','#2ab09e','#5d7de8','#9e5de8','#e85da8'];
  let h = 0;
  for (let i = 0; i < (name||'').length; i++) h = (h * 31 + name.charCodeAt(i)) % colors.length;
  return colors[h];
}

export function avatarInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(' ');
  return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
}

export function timeAgo(ts) {
  if (!ts) return '';
  const date = ts.toDate ? ts.toDate() : new Date(ts);
  const diff = Date.now() - date.getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'Just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h/24)}d ago`;
}

export function urgencyTag(urgency) {
  const map = { High: 'tag-red', Medium: 'tag-yellow', Low: 'tag-green' };
  return `<span class="tag ${map[urgency] || ''}">${urgency}</span>`;
}

export function statusTag(status) {
  const map = { Open: 'tag-blue', Solved: 'tag-green', Closed: '' };
  return `<span class="tag ${map[status] || ''}">${status}</span>`;
}

export function aiSuggestCategory(title, description) {
  const text = (title + ' ' + description).toLowerCase();
  if (/figma|design|ui|ux|poster|graphic|color|layout|visual/.test(text)) return 'Design';
  if (/javascript|react|vue|angular|node|css|html|web|frontend|backend|api/.test(text)) return 'Web Development';
  if (/python|data|analysis|pandas|sql|ml|machine learning|ai/.test(text)) return 'Data & AI';
  if (/interview|career|job|resume|internship|hiring/.test(text)) return 'Career';
  if (/math|physics|chemistry|biology|science|study|homework/.test(text)) return 'Academics';
  return 'Community';
}

export function aiDetectUrgency(title, description) {
  const text = (title + ' ' + description).toLowerCase();
  if (/urgent|asap|today|tonight|deadline|tomorrow|emergency|now|immediately/.test(text)) return 'High';
  if (/soon|this week|few days|quickly/.test(text)) return 'Medium';
  return 'Low';
}

export function aiSuggestTags(title, description) {
  const text = (title + ' ' + description).toLowerCase();
  const tagMap = {
    'JavaScript': /javascript|js\b|node/,
    'React': /react/,
    'HTML/CSS': /html|css|responsive|layout/,
    'Python': /python/,
    'Figma': /figma/,
    'UI/UX': /ui|ux|design|interface/,
    'Portfolio': /portfolio/,
    'Career': /career|job|interview|internship/,
    'Debugging': /bug|debug|error|fix/,
    'Data Analysis': /data|pandas|sql|analysis/,
    'Interview Prep': /interview|mock/,
    'Community': /community|event|volunteer/
  };
  return Object.entries(tagMap).filter(([, rx]) => rx.test(text)).map(([tag]) => tag).slice(0, 4);
}

export function aiRewriteSuggestion(title, description) {
  if (!description || description.length < 20) return null;
  return `I'm working on ${title.toLowerCase()} and need targeted help. ${description.trim()} Any guidance, feedback, or mentorship would be valuable.`;
}
