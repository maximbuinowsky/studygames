// Корзина и избранное (хранятся в localStorage)
function getList(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveList(key, list) {
    localStorage.setItem(key, JSON.stringify(list));
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = getList('cart').length;
    }
}

function addToCart(id) {
    const cart = getList('cart');
    cart.push(id);
    saveList('cart', cart);
    updateCartCount();
}

function toggleFavorite(id) {
    const favorites = getList('favorites');
    const index = favorites.indexOf(id);
    if (index === -1) {
        favorites.push(id);
    } else {
        favorites.splice(index, 1);
    }
    saveList('favorites', favorites);
}

// Горячие предложения: карточки из GAMES
function showHotGames() {
    const grid = document.getElementById('hot-grid');
    if (!grid) return;

    const favorites = getList('favorites');
    let html = '';

    for (const game of GAMES) {
        if (!game.hot) continue;
        const heart = favorites.includes(game.id) ? '♥' : '♡';

        html += `
            <article class="game-card">
                <img src="${game.cover}" alt="Обложка игры ${game.title}">
                <h3>${game.title}</h3>
                <p class="meta">${game.genre} · ${game.year}</p>
                <span class="badge">${PLATFORMS[game.platform]}</span>
                <div class="price-row">
                    <strong>${game.price} $</strong>
                    <button class="heart" data-heart="${game.id}" aria-label="В избранное">${heart}</button>
                </div>
                <button class="btn" data-add="${game.id}">В корзину</button>
            </article>`;
    }
    grid.innerHTML = html;
}

const hotGrid = document.getElementById('hot-grid');
if (hotGrid) {
    hotGrid.addEventListener('click', function (event) {
        const add = event.target.dataset.add;
        const heart = event.target.dataset.heart;

        if (add) {
            addToCart(Number(add));
        }
        if (heart) {
            toggleFavorite(Number(heart));
            event.target.textContent = event.target.textContent === '♡' ? '♥' : '♡';
        }
    });
}

// Бургер-меню
const burger = document.getElementById('burger');
const mainNav = document.getElementById('main-nav');
if (burger && mainNav) {
    burger.addEventListener('click', function () {
        mainNav.classList.toggle('open');
    });
}

// Поиск с подсказками
const searchInput = document.getElementById('search-input');
const suggestions = document.getElementById('suggestions');

if (searchInput && suggestions) {
    searchInput.addEventListener('input', function () {
        const text = searchInput.value.trim().toLowerCase();
        suggestions.innerHTML = '';
        if (text === '') return;

        for (const game of GAMES) {
            if (game.title.toLowerCase().includes(text)) {
                suggestions.innerHTML +=
                    `<li><a href="catalog.html?q=${game.title}">${game.title}</a></li>`;
            }
        }
    });
}

// Запуск
updateCartCount();
showHotGames();
