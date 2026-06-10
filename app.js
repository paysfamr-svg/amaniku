// ===== ANIMEKU V2 - iPhone Style =====
// All features from NanimeX + iOS UI

// ===== DATA STORE =====
const DB = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
    rem(k) { localStorage.removeItem(k); }
};

// ===== ANIME DATABASE =====
const ANIME_DB = [
    {
        id: 1, title: "Demon Slayer", poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300&h=400&fit=crop",
        banner: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=200&fit=crop",
        rating: 9.5, episodes: 24, status: "Ongoing",
        tags: ["Action", "Fantasy", "Supernatural"],
        synopsis: "Tanjiro Kamado menjadi pembasmi iblis setelah keluarganya dibantai dan adiknya berubah menjadi iblis.",
        eps: [
            { n: 1, t: "Cruelty", d: "23:45", thumb: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=150&h=100&fit=crop", vid: "dQw4w9WgXcQ" },
            { n: 2, t: "Trainer Sakonji", d: "23:40", thumb: "https://images.unsplash.com/photo-1541562232579-512a21360020?w=150&h=100&fit=crop", vid: "dQw4w9WgXcQ" },
            { n: 3, t: "Sabito and Makomo", d: "23:50", thumb: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=150&h=100&fit=crop", vid: "dQw4w9WgXcQ" }
        ]
    },
    {
        id: 2, title: "Jujutsu Kaisen", poster: "https://images.unsplash.com/photo-1541562232579-512a21360020?w=300&h=400&fit=crop",
        banner: "https://images.unsplash.com/photo-1541562232579-512a21360020?w=400&h=200&fit=crop",
        rating: 9.3, episodes: 24, status: "Ongoing",
        tags: ["Action", "Supernatural", "School"],
        synopsis: "Yuji Itadori menelan jari terkutuk untuk melindungi teman-temannya.",
        eps: [
            { n: 1, t: "Ryomen Sukuna", d: "23:30", thumb: "https://images.unsplash.com/photo-1541562232579-512a21360020?w=150&h=100&fit=crop", vid: "dQw4w9WgXcQ" }
        ]
    },
    {
        id: 3, title: "One Piece", poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&h=400&fit=crop",
        banner: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=200&fit=crop",
        rating: 9.7, episodes: 1124, status: "Ongoing",
        tags: ["Adventure", "Action", "Fantasy"],
        synopsis: "Monkey D. Luffy bermimpi menjadi Raja Bajak Laut.",
        eps: [
            { n: 1, t: "I'm Luffy!", d: "24:00", thumb: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=150&h=100&fit=crop", vid: "dQw4w9WgXcQ" }
        ]
    },
    {
        id: 4, title: "Attack on Titan", poster: "https://images.unsplash.com/photo-1519638831568-d9897f54ed69?w=300&h=400&fit=crop",
        banner: "https://images.unsplash.com/photo-1519638831568-d9897f54ed69?w=400&h=200&fit=crop",
        rating: 9.6, episodes: 87, status: "Completed",
        tags: ["Action", "Drama", "Mystery"],
        synopsis: "Umat manusia hidup di balik tembok raksasa.",
        eps: [
            { n: 1, t: "To You, 2000 Years", d: "24:10", thumb: "https://images.unsplash.com/photo-1519638831568-d9897f54ed69?w=150&h=100&fit=crop", vid: "dQw4w9WgXcQ" }
        ]
    },
    {
        id: 5, title: "My Hero Academia", poster: "https://images.unsplash.com/photo-1560972550-aba3456b5564?w=300&h=400&fit=crop",
        banner: "https://images.unsplash.com/photo-1560972550-aba3456b5564?w=400&h=200&fit=crop",
        rating: 8.9, episodes: 138, status: "Ongoing",
        tags: ["Action", "School", "Superhero"],
        synopsis: "Izuku Midoriya bermimpi menjadi pahlawan terhebat.",
        eps: [
            { n: 1, t: "Izuku Midoriya: Origin", d: "23:45", thumb: "https://images.unsplash.com/photo-1560972550-aba3456b5564?w=150&h=100&fit=crop", vid: "dQw4w9WgXcQ" }
        ]
    },
    {
        id: 6, title: "Spy x Family", poster: "https://images.unsplash.com/photo-1607604276583-eef5a0b81c6e?w=300&h=400&fit=crop",
        banner: "https://images.unsplash.com/photo-1607604276583-eef5a0b81c6e?w=400&h=200&fit=crop",
        rating: 9.0, episodes: 25, status: "Ongoing",
        tags: ["Comedy", "Action", "Slice of Life"],
        synopsis: "Spy Twilight membangun keluarga palsu.",
        eps: [
            { n: 1, t: "Operation Strix", d: "23:30", thumb: "https://images.unsplash.com/photo-1607604276583-eef5a0b81c6e?w=150&h=100&fit=crop", vid: "dQw4w9WgXcQ" }
        ]
    }
];

// ===== SHOP ITEMS =====
const SHOP = {
    borders: [
        { id: 'b1', name: 'Merah', price: 5000, color: '#FF453A', type: 'border' },
        { id: 'b2', name: 'Biru', price: 5000, color: '#0A84FF', type: 'border' },
        { id: 'b3', name: 'Hijau', price: 5000, color: '#30D158', type: 'border' },
        { id: 'b4', name: 'Ungu', price: 8000, color: '#BF5AF2', type: 'border' },
        { id: 'b5', name: 'Emas', price: 15000, color: '#FFD60A', type: 'border' },
        { id: 'b6', name: 'RGB', price: 25000, color: 'linear-gradient(90deg,#FF453A,#FF9F0A,#FFD60A,#30D158,#0A84FF,#BF5AF2)', type: 'border' }
    ],
    banners: [
        { id: 'ba1', name: 'Api', price: 10000, icon: '🔥', type: 'banner' },
        { id: 'ba2', name: 'Petir', price: 10000, icon: '⚡', type: 'banner' },
        { id: 'ba3', name: 'Gelap', price: 15000, icon: '🌑', type: 'banner' },
        { id: 'ba4', name: 'Sakura', price: 15000, icon: '🌸', type: 'banner' }
    ],
    badges: [
        { id: 'bd1', name: 'Newbie', price: 3000, icon: '🌱', type: 'badge' },
        { id: 'bd2', name: 'Warrior', price: 8000, icon: '⚔️', type: 'badge' },
        { id: 'bd3', name: 'Legend', price: 20000, icon: '👑', type: 'badge' },
        { id: 'bd4', name: 'God', price: 50000, icon: '🔱', type: 'badge' }
    ],
    vip: [
        { id: 'v1', name: 'Bronze', price: 50000, level: 'Bronze', color: '#CD7F32', type: 'vip' },
        { id: 'v2', name: 'Silver', price: 100000, level: 'Silver', color: '#C0C0C0', type: 'vip' },
        { id: 'v3', name: 'Gold', price: 250000, level: 'Gold', color: '#FFD60A', type: 'vip' },
        { id: 'v4', name: 'Diamond', price: 500000, level: 'Diamond', color: '#64D2FF', type: 'vip' },
        { id: 'v5', name: 'Master', price: 1000000, level: 'Master', color: '#FF375F', type: 'vip' }
    ]
};

// ===== LEVEL SYSTEM =====
const LEVELS = [
    { lv: 1, name: 'KARBITAN', min: 0, color: '#8B4513' },
    { lv: 2, name: 'PEMULA', min: 100, color: '#6B8E23' },
    { lv: 3, name: 'AMATIR', min: 300, color: '#4682B4' },
    { lv: 4, name: 'PETARUNG', min: 600, color: '#9370DB' },
    { lv: 5, name: 'JAGOAN', min: 1000, color: '#FF6347' },
    { lv: 6, name: 'PAHLAWAN', min: 1500, color: '#FF8C00' },
    { lv: 7, name: 'LEGENDA', min: 2200, color: '#FFD60A' },
    { lv: 8, name: 'SEPUH', min: 3000, color: '#FF375F' }
];

// ===== STATE =====
let USER = null;
let CUR_ANIME = null;
let CUR_EP = null;
let XP_INT = null;
let PUZZLE = null;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    // Splash
    setTimeout(() => {
        document.querySelector('.splash-fill').style.width = '100%';
    }, 100);
    setTimeout(() => {
        document.getElementById('splash-screen').classList.add('hidden');
        checkAuth();
    }, 2500);

    // Time
    updTime();
    setInterval(updTime, 60000);

    // Render
    renderAnime();
    renderFeed();
});

function updTime() {
    const n = new Date();
    document.getElementById('ios-time').textContent = 
        String(n.getHours()).padStart(2,'0') + ':' + String(n.getMinutes()).padStart(2,'0');
}

function checkAuth() {
    const u = DB.get('currentUser');
    if (u) { USER = u; showApp(); }
    else { document.getElementById('auth-screen').classList.remove('hidden'); }
}

// ===== AUTH =====
function switchAuthTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    document.querySelectorAll('.auth-panel').forEach(p => p.classList.remove('active'));
    document.getElementById(tab + '-panel').classList.add('active');
}

function togglePass(id, btn) {
    const inp = document.getElementById(id);
    inp.type = inp.type === 'password' ? 'text' : 'password';
    btn.querySelector('i').classList.toggle('fa-eye');
    btn.querySelector('i').classList.toggle('fa-eye-slash');
}

function doLogin() {
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-password').value;
    if (!email || !pass) { toast('Email dan password wajib diisi!'); return; }

    const users = DB.get('users') || [];
    const u = users.find(x => x.email === email && x.password === pass);
    if (u) {
        USER = u; DB.set('currentUser', u); toast('Login berhasil!'); showApp();
    } else { toast('Email atau password salah!'); }
}

function doRegister() {
    const user = document.getElementById('reg-user').value;
    const email = document.getElementById('reg-email').value;
    const pass = document.getElementById('reg-pass').value;
    const invite = document.getElementById('reg-invite').value;

    if (!user || !email || !pass) { toast('Semua field wajib diisi!'); return; }
    if (pass.length < 6) { toast('Password minimal 6 karakter!'); return; }

    const users = DB.get('users') || [];
    if (users.find(x => x.email === email)) { toast('Email sudah terdaftar!'); return; }

    let role = 'member';
    if (invite === 'ADMIN2024') role = 'admin';

    const newU = {
        id: Date.now(), user, email, password: pass, role,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user}`,
        cover: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=140&fit=crop',
        lv: 1, xp: 0, coins: 1000, watched: 0,
        inv: [], favs: [], history: [], daily: null, created: new Date().toISOString()
    };
    users.push(newU); DB.set('users', users);
    USER = newU; DB.set('currentUser', newU);
    toast('Daftar berhasil! +1.000 Coin');
    showApp();
}

function doOwnerLogin() {
    const code = document.getElementById('owner-code').value;
    if (code === 'OWNER2024') {
        USER = {
            id: 'owner', user: 'Owner', email: 'owner@animeku.id', role: 'owner',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=owner',
            cover: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=140&fit=crop',
            lv: 99, xp: 99999, coins: 999999999, watched: 999, inv: [], favs: []
        };
        DB.set('currentUser', USER);
        toast('Login Owner berhasil!');
        showApp();
    } else { toast('Kode Owner salah!'); }
}

function doLogout() {
    USER = null; DB.rem('currentUser'); location.reload();
}

// ===== APP =====
function showApp() {
    document.getElementById('auth-screen').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    updProfile();
}

function goScreen(screen) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('screen-' + screen).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`.nav-btn[data-page="${screen}"]`).classList.add('active');
    if (screen === 'profile') updProfile();
}

// ===== PROFILE =====
function updProfile() {
    if (!USER) return;
    document.getElementById('h-name').textContent = USER.user;
    document.getElementById('h-avatar').src = USER.avatar;
    document.getElementById('prof-name').textContent = USER.user;
    document.getElementById('prof-avatar').src = USER.avatar;
    if (USER.cover) document.getElementById('prof-cover-img').src = USER.cover;
    document.getElementById('prof-id').textContent = 'ID: #' + String(USER.id).padStart(6,'0');

    const info = getLevel(USER.xp);
    const tag = document.getElementById('prof-tag');
    tag.textContent = info.name;
    tag.style.background = `linear-gradient(135deg,${info.color},${lighten(info.color,30)})`;

    document.getElementById('p-level').textContent = info.lv;
    document.getElementById('p-xp').textContent = fmtNum(USER.xp);
    document.getElementById('p-coins').textContent = fmtNum(USER.coins);
    document.getElementById('p-watched').textContent = USER.watched || 0;

    const next = LEVELS.find(l => l.lv === info.lv + 1);
    const maxXP = next ? next.min : info.min + 1000;
    const pct = Math.min(((USER.xp - info.min) / (maxXP - info.min)) * 100, 100);
    document.getElementById('xp-fill').style.width = pct + '%';
    document.getElementById('xp-text').textContent = `${USER.xp} / ${maxXP} XP`;
}

function getLevel(xp) {
    for (let i = LEVELS.length - 1; i >= 0; i--) {
        if (xp >= LEVELS[i].min) return LEVELS[i];
    }
    return LEVELS[0];
}

function lighten(c, p) { return c; }
function fmtNum(n) {
    if (n >= 1000000) return (n/1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n/1000).toFixed(1) + 'K';
    return String(n);
}

function saveUser() {
    if (!USER) return;
    DB.set('currentUser', USER);
    const users = DB.get('users') || [];
    const i = users.findIndex(u => u.id === USER.id);
    if (i !== -1) { users[i] = USER; DB.set('users', users); }
}

// ===== ANIME RENDER =====
function renderAnime() {
    const trend = document.getElementById('trending-list');
    trend.innerHTML = ANIME_DB.slice(0,4).map(a => cardHTML(a)).join('');

    const latest = document.getElementById('latest-list');
    latest.innerHTML = ANIME_DB.slice(2,6).map(a => cardHTML(a, true)).join('');

    const rec = document.getElementById('recommended-list');
    rec.innerHTML = ANIME_DB.slice(1,5).map(a => cardHTML(a)).join('');
}

function cardHTML(a, grid) {
    const w = grid ? '100%' : '140px';
    return `
        <div class="anime-card" style="width:${w}" onclick="openDetail(${a.id})">
            <div class="card-img">
                <img src="${a.poster}" alt="${a.title}" loading="lazy">
                <span class="card-badge">${a.status}</span>
                <span class="card-rating"><i class="fas fa-star"></i> ${a.rating}</span>
                <span class="card-eps">EP ${a.episodes}</span>
            </div>
            <h4>${a.title}</h4>
            <p>${a.tags[0]}</p>
        </div>
    `;
}

// ===== DETAIL =====
function openDetail(id) {
    const a = ANIME_DB.find(x => x.id === id);
    if (!a) return;
    CUR_ANIME = a;

    document.getElementById('d-poster').src = a.banner;
    document.getElementById('d-title').textContent = a.title;
    document.getElementById('d-rating').innerHTML = `<i class="fas fa-star"></i> ${a.rating}`;
    document.getElementById('d-eps').textContent = a.episodes + ' EP';
    document.getElementById('d-status').textContent = a.status;
    document.getElementById('d-synopsis').textContent = a.synopsis;
    document.getElementById('d-tags').innerHTML = a.tags.map(t => `<span>${t}</span>`).join('');

    document.getElementById('ep-list').innerHTML = a.eps.map(e => `
        <div class="ep-item" onclick="playEp(${e.n})">
            <img src="${e.thumb}" alt="EP${e.n}">
            <div class="ep-info">
                <h4>EP ${e.n} - ${e.t}</h4>
                <p>${e.d}</p>
            </div>
            <i class="fas fa-play-circle"></i>
        </div>
    `).join('');

    openModal('modal-detail');
}

// ===== WATCH =====
function playEp(n) {
    const ep = CUR_ANIME.eps.find(e => e.n === n);
    if (!ep) return;
    CUR_EP = ep;

    document.getElementById('w-title').textContent = 'EP ' + n;
    document.getElementById('w-anime').textContent = CUR_ANIME.title;
    document.getElementById('w-ep').textContent = `Episode ${n} - ${ep.t}`;
    document.getElementById('video-frame').src = `https://www.youtube.com/embed/${ep.vid}?autoplay=1`;

    closeModal('modal-detail');
    openModal('modal-watch');

    // XP Timer
    let sec = 0;
    if (XP_INT) clearInterval(XP_INT);
    XP_INT = setInterval(() => {
        sec++;
        if (USER && sec % 1 === 0) {
            USER.xp = (USER.xp || 0) + 1;
            USER.coins = (USER.coins || 0) + 1;
            USER.watched = (USER.watched || 0) + 1;
            saveUser(); updProfile();
        }
    }, 1000);
}

function startWatch() { playEp(1); }

function closeWatch() {
    closeModal('modal-watch');
    document.getElementById('video-frame').src = '';
    if (XP_INT) { clearInterval(XP_INT); XP_INT = null; }
}

function toggleFav() {
    const btn = document.querySelector('.btn-fav');
    btn.classList.toggle('active');
    toast(btn.classList.contains('active') ? 'Ditambahkan ke favorit!' : 'Dihapus dari favorit!');
}

// ===== SEARCH =====
function doSearch() {
    const q = document.getElementById('search-inp').value.toLowerCase();
    const res = document.getElementById('search-results');
    if (!q) { res.innerHTML = '<div class="empty-search"><i class="fas fa-search"></i><p>Cari anime favoritmu</p></div>'; return; }

    const found = ANIME_DB.filter(a => a.title.toLowerCase().includes(q) || a.tags.some(t => t.toLowerCase().includes(q)));
    if (found.length === 0) {
        res.innerHTML = '<div class="empty-search"><i class="fas fa-search"></i><p>Anime tidak ditemukan</p></div>';
    } else {
        res.innerHTML = '<div class="grid-2" style="padding:0;">' + found.map(a => cardHTML(a, true)).join('') + '</div>';
    }
}

function clearSearch() {
    document.getElementById('search-inp').value = '';
    document.getElementById('search-results').innerHTML = '<div class="empty-search"><i class="fas fa-search"></i><p>Cari anime favoritmu</p></div>';
}

function filterCat(cat, btn) {
    document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    // Filter logic here
}

function showAll(type) { toast('Lihat semua ' + type); }

// ===== DAILY REWARDS =====
function claimDaily() {
    if (!USER) return;
    const today = new Date().toDateString();
    if (USER.daily === today) { toast('Sudah diklaim hari ini!'); return; }

    USER.coins += 1000; USER.daily = today;
    saveUser(); updProfile();
    document.getElementById('reward-btn').textContent = 'Sudah';
    document.getElementById('reward-btn').disabled = true;
    toast('+1.000 Coin! Hadiah harian berhasil!');
}

// ===== FEED =====
function renderFeed() {
    const posts = DB.get('feed') || [
        { id: 1, user: 'AnimeLover', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anime', time: '2 jam lalu', text: 'Demon Slayer episode terbaru keren banget! 🔥', likes: 42, liked: false },
        { id: 2, user: 'WibuSejati', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wibu', time: '5 jam lalu', text: 'Siapa yang nungguin One Piece episode baru? 🏴‍☠️', likes: 128, liked: false },
        { id: 3, user: 'MangaReader', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manga', time: '1 hari lalu', text: 'Jujutsu Kaisen season 3 bakal rilis kapan ya? 🤔', likes: 67, liked: false }
    ];

    document.getElementById('feed-list').innerHTML = posts.map(p => `
        <div class="feed-post">
            <div class="feed-head">
                <img src="${p.avatar}" alt="${p.user}">
                <div class="feed-head-info">
                    <h4>${p.user}</h4>
                    <span>${p.time}</span>
                </div>
            </div>
            <div class="feed-body">${p.text}</div>
            <div class="feed-actions">
                <button class="feed-act ${p.liked ? 'liked' : ''}" onclick="likePost(${p.id})">
                    <i class="fas fa-heart"></i> ${p.likes}
                </button>
                <button class="feed-act"><i class="fas fa-comment"></i> 0</button>
                <button class="feed-act"><i class="fas fa-share"></i></button>
            </div>
        </div>
    `).join('');
}

function likePost(id) { toast('Like ditambahkan!'); }

function openPostModal() { openModal('modal-post'); }

function doPost() {
    const text = document.getElementById('post-text').value.trim();
    if (!text) return;
    const posts = DB.get('feed') || [];
    posts.unshift({
        id: Date.now(), user: USER?.user || 'User',
        avatar: USER?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
        time: 'Baru saja', text, likes: 0, liked: false
    });
    DB.set('feed', posts);
    renderFeed();
    document.getElementById('post-text').value = '';
    closeModal('modal-post');
    toast('Post berhasil!');
}

// ===== SHOP =====
function openShop() {
    document.getElementById('shop-coin').textContent = fmtNum(USER?.coins || 0);
    switchShopTab('borders', document.querySelector('.s-tab'));
    openModal('modal-shop');
}

function switchShopTab(cat, btn) {
    document.querySelectorAll('.s-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    const items = SHOP[cat] || [];
    const inv = USER?.inv || [];

    document.getElementById('shop-grid').innerHTML = items.map(it => {
        const owned = inv.includes(it.id);
        const preview = it.color ? 
            `style="background:${it.color};border-radius:50%;width:50px;height:50px;"` : 
            `style="font-size:30px;"`;
        return `
            <div class="shop-item ${owned ? 'owned' : ''}" onclick="buyItem('${it.id}',${it.price})">
                <div class="s-preview" ${preview}>${it.icon || ''}</div>
                <h4>${it.name}</h4>
                <span class="s-price">${owned ? '✓ Dimiliki' : fmtNum(it.price) + ' Coin'}</span>
            </div>
        `;
    }).join('');
}

function buyItem(id, price) {
    if (!USER) return;
    if (USER.inv?.includes(id)) { toast('Sudah dimiliki!'); return; }
    if (USER.coins < price) { toast('Coin tidak cukup!'); return; }

    USER.coins -= price; USER.inv = USER.inv || []; USER.inv.push(id);
    addHistory('out', price, 'Beli item shop');
    saveUser(); updProfile();
    document.getElementById('shop-coin').textContent = fmtNum(USER.coins);
    switchShopTab(document.querySelector('.s-tab.active')?.dataset?.tab || 'borders', document.querySelector('.s-tab.active'));
    toast('Pembelian berhasil!');
}

// ===== WALLET =====
function openWallet() {
    document.getElementById('wl-amount').textContent = fmtNum(USER?.coins || 0);
    renderWalletHistory();
    openModal('modal-wallet');
}

function renderWalletHistory() {
    const hist = DB.get('walletHistory') || [
        { type: 'in', amount: 1000, desc: 'Bonus daftar', time: '2 hari lalu' },
        { type: 'out', amount: 5000, desc: 'Beli Border Merah', time: '1 hari lalu' },
        { type: 'in', amount: 1000, desc: 'Hadiah harian', time: 'Hari ini' }
    ];

    document.getElementById('wl-list').innerHTML = hist.map(h => `
        <div class="wl-row">
            <i class="fas fa-arrow-${h.type === 'in' ? 'down' : 'up'} ${h.type}"></i>
            <span>${h.desc}</span>
            <span class="amount ${h.type}">${h.type === 'in' ? '+' : '-'}${fmtNum(h.amount)}</span>
        </div>
    `).join('');
}

function addHistory(type, amount, desc) {
    const hist = DB.get('walletHistory') || [];
    hist.unshift({ type, amount, desc, time: 'Baru saja' });
    DB.set('walletHistory', hist);
}

function doTopUp() {
    const amt = prompt('Jumlah coin:');
    if (amt && !isNaN(amt)) {
        USER.coins += parseInt(amt); addHistory('in', parseInt(amt), 'Top Up');
        saveUser(); updProfile();
        document.getElementById('wl-amount').textContent = fmtNum(USER.coins);
        renderWalletHistory();
        toast('+' + fmtNum(amt) + ' Coin!');
    }
}

function doTransfer() {
    const to = prompt('Username tujuan:');
    const amt = prompt('Jumlah:');
    if (to && amt && !isNaN(amt)) {
        if (USER.coins < parseInt(amt)) { toast('Coin tidak cukup!'); return; }
        USER.coins -= parseInt(amt); addHistory('out', parseInt(amt), 'Transfer ke ' + to);
        saveUser(); updProfile();
        document.getElementById('wl-amount').textContent = fmtNum(USER.coins);
        renderWalletHistory();
        toast('Transfer berhasil!');
    }
}

// ===== PUZZLE =====
function openPuzzle() { openModal('modal-puzzle'); }

function startPuzzle(diff) {
    const size = diff === 'easy' ? 3 : 4;
    const total = size * size;
    let pieces = [];
    for (let i = 1; i < total; i++) pieces.push(i);
    pieces.push(null);

    // Shuffle
    for (let i = pieces.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
    }

    PUZZLE = { pieces, size, diff, reward: diff === 'easy' ? 5000 : 20000 };
    renderPuzzle();
}

function renderPuzzle() {
    if (!PUZZLE) return;
    const board = document.getElementById('puzzle-board');
    board.style.gridTemplateColumns = `repeat(${PUZZLE.size}, 70px)`;
    board.innerHTML = PUZZLE.pieces.map((n, i) => `
        <div class="p-piece ${n === null ? 'empty' : ''}" onclick="movePiece(${i})">${n || ''}</div>
    `).join('');
}

function movePiece(i) {
    if (!PUZZLE) return;
    const { pieces, size } = PUZZLE;
    const empty = pieces.indexOf(null);
    const row = Math.floor(i / size), col = i % size;
    const er = Math.floor(empty / size), ec = empty % size;

    if ((Math.abs(row - er) === 1 && col === ec) || (Math.abs(col - ec) === 1 && row === er)) {
        [pieces[i], pieces[empty]] = [pieces[empty], pieces[i]];
        renderPuzzle();
        checkWin();
    }
}

function checkWin() {
    const { pieces, reward } = PUZZLE;
    const win = pieces.slice(0, -1).every((n, i) => n === i + 1);
    if (win) {
        USER.coins += reward; addHistory('in', reward, 'Hadiah Puzzle');
        saveUser(); updProfile();
        toast('🎉 Puzzle selesai! +' + fmtNum(reward) + ' Coin!');
        PUZZLE = null;
        setTimeout(() => closeModal('modal-puzzle'), 2000);
    }
}

// ===== OWNER PANEL =====
function openOwnerPanel() {
    if (USER?.role !== 'owner') { toast('Akses ditolak!'); return; }
    const users = DB.get('users') || [];
    document.getElementById('o-users').textContent = users.length;
    document.getElementById('o-anime').textContent = ANIME_DB.length;
    openModal('modal-owner');
}

function openUpload() {
    closeModal('modal-owner');
    openModal('modal-upload');
}

function addEpForm() {
    const div = document.createElement('div');
    div.className = 'ep-form';
    div.innerHTML = `
        <input type="text" placeholder="Judul Episode" class="ep-title-inp">
        <input type="text" placeholder="URL Video (YouTube)" class="ep-url-inp">
    `;
    document.getElementById('ep-forms').appendChild(div);
}

function doUpload() {
    const title = document.getElementById('up-title').value;
    const poster = document.getElementById('up-poster').value;
    if (!title) { toast('Judul wajib diisi!'); return; }

    const newAnime = {
        id: Date.now(), title,
        poster: poster || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300&h=400&fit=crop',
        banner: poster || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=200&fit=crop',
        rating: parseFloat(document.getElementById('up-rating').value) || 8.0,
        episodes: 1, status: 'Ongoing',
        tags: document.getElementById('up-tags').value.split(',').map(t => t.trim()).filter(t => t),
        synopsis: document.getElementById('up-synopsis').value || 'Belum ada sinopsis.',
        eps: []
    };

    document.querySelectorAll('.ep-form').forEach(form => {
        const t = form.querySelector('.ep-title-inp').value;
        const u = form.querySelector('.ep-url-inp').value;
        if (t) {
            newAnime.eps.push({
                n: newAnime.eps.length + 1, t, d: '24:00',
                thumb: newAnime.poster, vid: u || 'dQw4w9WgXcQ'
            });
        }
    });

    ANIME_DB.push(newAnime);
    renderAnime();
    closeModal('modal-upload');
    toast('Anime berhasil diupload!');
}

function openUsers() { toast('Kelola User - Owner Only'); }
function openEvents() { toast('Kelola Event - Owner Only'); }
function openLevels() { toast('Edit Level - Owner Only'); }

// ===== SETTINGS =====
function openSettings() { openModal('modal-settings'); }
function openEditProfile() {
    document.getElementById('edit-name').value = USER?.user || '';
    document.getElementById('edit-email').value = USER?.email || '';
    document.getElementById('edit-avatar').src = USER?.avatar || '';
    openModal('modal-edit');
}
function saveProfile() {
    const name = document.getElementById('edit-name').value;
    if (name) { USER.user = name; USER.avatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`; }
    saveUser(); updProfile(); closeModal('modal-edit'); toast('Profil diperbarui!');
}
function changeAvatar() {
    const seed = prompt('Seed avatar (nama):', USER?.user || 'user');
    if (seed) { USER.avatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`; document.getElementById('edit-avatar').src = USER.avatar; }
}
function changePass() {
    const newPass = prompt('Password baru (min 6):');
    if (newPass && newPass.length >= 6) { USER.password = newPass; saveUser(); toast('Password diganti!'); }
}
function deleteAccount() {
    if (confirm('Yakin hapus akun?')) {
        const users = DB.get('users') || [];
        DB.set('users', users.filter(u => u.id !== USER.id));
        doLogout();
    }
}
function openHistory() { toast('Riwayat ditonton'); }
function openAbout() { alert('Animeku v2.0\nPlatform Streaming Anime\nDibuat dengan ❤️'); }
function openNotif() { toast('3 notifikasi baru!'); }

// ===== MODALS =====
function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) {
    document.getElementById(id).classList.remove('active');
    if (id === 'modal-watch') closeWatch();
}

// Close on backdrop click
document.querySelectorAll('.modal').forEach(m => {
    m.addEventListener('click', (e) => {
        if (e.target === m) closeModal(m.id);
    });
});

// ===== TOAST =====
function toast(msg) {
    const t = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'o' && e.ctrlKey) { e.preventDefault(); openOwnerPanel(); }
});

// ===== EXPORT =====
window.switchAuthTab = switchAuthTab;
window.togglePass = togglePass;
window.doLogin = doLogin;
window.doRegister = doRegister;
window.doOwnerLogin = doOwnerLogin;
window.doLogout = doLogout;
window.goScreen = goScreen;
window.openDetail = openDetail;
window.playEp = playEp;
window.startWatch = startWatch;
window.closeWatch = closeWatch;
window.toggleFav = toggleFav;
window.doSearch = doSearch;
window.clearSearch = clearSearch;
window.filterCat = filterCat;
window.showAll = showAll;
window.claimDaily = claimDaily;
window.likePost = likePost;
window.openPostModal = openPostModal;
window.doPost = doPost;
window.openShop = openShop;
window.switchShopTab = switchShopTab;
window.buyItem = buyItem;
window.openWallet = openWallet;
window.doTopUp = doTopUp;
window.doTransfer = doTransfer;
window.openPuzzle = openPuzzle;
window.startPuzzle = startPuzzle;
window.movePiece = movePiece;
window.openOwnerPanel = openOwnerPanel;
window.openUpload = openUpload;
window.addEpForm = addEpForm;
window.doUpload = doUpload;
window.openUsers = openUsers;
window.openEvents = openEvents;
window.openLevels = openLevels;
window.openSettings = openSettings;
window.openEditProfile = openEditProfile;
window.saveProfile = saveProfile;
window.changeAvatar = changeAvatar;
window.changePass = changePass;
window.deleteAccount = deleteAccount;
window.openHistory = openHistory;
window.openAbout = openAbout;
window.openNotif = openNotif;
window.openModal = openModal;
window.closeModal = closeModal;
window.toast = toast;
