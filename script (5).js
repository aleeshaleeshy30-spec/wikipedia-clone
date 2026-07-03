let currentUser = null;
let articles = [
    { id: 1, title: "Artificial Intelligence", content: "Artificial intelligence (AI) is intelligence demonstrated by machines...", category: "Technology" },
    { id: 2, title: "Mount Everest", content: "Mount Everest is Earth's highest mountain above sea level...", category: "Geography" },
    { id: 3, title: "Python Programming", content: "Python is a high-level, interpreted programming language...", category: "Technology" }
];

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById(section + '-section').classList.remove('hidden');
    
    if (section === 'home') renderFeatured();
    if (section === 'explore') renderExplore();
}

function renderFeatured() {
    const container = document.getElementById('featured-articles');
    container.innerHTML = articles.slice(0, 3).map(article => `
        <div onclick="viewArticle(${article.id})" class="bg-white rounded-3xl p-6 shadow cursor-pointer">
            <h3 class="font-semibold text-xl">${article.title}</h3>
            <p class="text-sm text-gray-500 mt-2">${article.category}</p>
        </div>
    `).join('');
}

function renderExplore() {
    const container = document.getElementById('explore-grid');
    container.innerHTML = articles.map(article => `
        <div onclick="viewArticle(${article.id})" class="bg-white rounded-3xl p-6 shadow cursor-pointer">
            <h3 class="font-semibold">${article.title}</h3>
            <p class="text-sm text-gray-500">${article.category}</p>
        </div>
    `).join('');
}

function viewArticle(id) {
    const article = articles.find(a => a.id === id);
    if (!article) return;
    
    document.getElementById('article-title').textContent = article.title;
    document.getElementById('article-content').innerHTML = `<p>${article.content}</p>`;
    showSection('article');
}

function backToHome() {
    showSection('home');
}

function showCreateArticle() {
    if (!currentUser) {
        alert("Please log in to create articles");
        showLoginModal();
        return;
    }
    document.getElementById('create-modal').classList.remove('hidden');
    document.getElementById('create-modal').classList.add('flex');
}

function createArticle() {
    const title = document.getElementById('new-title').value;
    const content = document.getElementById('new-content').value;
    
    if (title && content) {
        articles.unshift({
            id: Date.now(),
            title: title,
            content: content,
            category: "New"
        });
        alert("✅ Article published successfully!");
        document.getElementById('create-modal').classList.add('hidden');
        document.getElementById('create-modal').classList.remove('flex');
        renderFeatured();
    }
}

function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-modal').classList.add('flex');
}

function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function login() {
    currentUser = "WikiEditor";
    document.getElementById('login-btn').innerHTML = `👋 ${currentUser}`;
    closeLoginModal();
    alert("✅ Logged in successfully!");
}

function searchArticles() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const filtered = articles.filter(a => a.title.toLowerCase().includes(query));
    const container = document.getElementById('explore-grid');
    container.innerHTML = filtered.map(article => `
        <div onclick="viewArticle(${article.id})" class="bg-white rounded-3xl p-6 shadow cursor-pointer">
            <h3 class="font-semibold">${article.title}</h3>
        </div>
    `).join('');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showSection('home');
});