// Платформы: из этого объекта берутся названия для бейджей
const PLATFORMS = {
    steam: 'Steam',
    gog: 'GOG',
    epic: 'Epic Games'
};

// Каталог игр. hot: true — игра попадает в «Горячие предложения» на главной
const GAMES = [
    { id: 1,  title: 'Neon Drift',      platform: 'gog',   genre: 'Гонки',       year: 2024, price: 1.99,  cover: 'img/neon drift.png',      hot: true },
    { id: 2,  title: 'Elden Ring',      platform: 'steam', genre: 'RPG',         year: 2022, price: 59.99, cover: 'img/elden ring.webp',      hot: true },
    { id: 3,  title: 'Star Vault',      platform: 'epic',  genre: 'Стратегия',   year: 2022, price: 24.99,  cover: 'img/star vault.jpg',      hot: true },
    { id: 4,  title: 'Arc Raiders',     platform: 'steam', genre: 'Экшен',       year: 2025, price: 39.99,  cover: 'img/arc raiders.jpg',     hot: true }
];
