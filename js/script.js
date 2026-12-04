const grid = document.getElementById('hot-grid');

grid.innerHTML = GAMES.filter(g => g.hot).map(g => `
<article class="game-card">
    <img src="${g.cover}" alt="Обложка игры ${g.title}">
    <h3>${g.title}</h3>
    <p class="meta">${g.genre} · ${g.year}</p>
    <span class="badge">${PLATFORMS[g.platform]}</span>
    <div class="price-row"><strong>${g.price} $</strong></div>
    <button class="btn" data-add="${g.id}">В корзину</button>
</article>`).join('');

grid.onclick = e => {
    const id = e.target.dataset.add;
    if (id) localStorage.cart = JSON.stringify([...JSON.parse(localStorage.cart || '[]'), +id]);
};