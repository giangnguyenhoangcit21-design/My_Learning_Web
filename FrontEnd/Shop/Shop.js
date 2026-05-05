const API_URL = 'http://localhost:3000/api/shop';
let pendingPrice = 0;
let pendingUrl = '';

document.addEventListener('DOMContentLoaded', async function () {
    await syncUserData();
    updateUserInfo();
    fetchShopItems();
});

async function syncUserData() {
    const userId = localStorage.getItem('userId');
    if (!userId) return;

    try {
        const res = await fetch(`http://localhost:3000/api/user/${userId}`);
        if (res.ok) {
            const data = await res.json();
            localStorage.setItem('userStars', data.stars);
            localStorage.setItem('userAvatar', data.avatar_url);
            localStorage.setItem('userLevel', data.current_level);
            console.log("Đã đồng bộ sao từ Server:", data.stars);
        }
    } catch (error) {
        console.error("Data Sync Error:", error);
    }
}

function updateUserInfo() {
    const savedName = localStorage.getItem('userName');
    if (savedName) document.getElementById('display-name').innerText = savedName;

    let currentStars = parseInt(localStorage.getItem('userStars'));
    if (isNaN(currentStars)) { currentStars = 0; }
    document.getElementById('display-stars-header').innerText = currentStars;
    document.getElementById('display-stars-balance').innerText = currentStars;

    const savedAvatar = localStorage.getItem('userAvatar') || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFg_6vjQq2KM57RSaUVM9sGXImwpM17cAUjkVHljliwhmdhw79OwfnAvv_Vs3riJJMlr4jrSR2V9dcrAB0VBaLbn3dgwXDRHfSU5lOBuNB8NCM4K2DtUMEwfv--kHiFCbNzBNfY7Mj79TZ_DRhPuWBj_pB3sAGFVoLlqyTWVtoR5Yhxqk1Sjrj4iCQsVMrCGqKaTDatk9B13myvR5wWR38jG5HiY49z8QMG3LcmmPxEhkN6Gg-QGmKTWUgV9w6_Zu6252Ad4cLeMlX';
    document.getElementById('display-avatar').style.backgroundImage = `url('${savedAvatar}')`;
}

async function fetchShopItems() {
    try {
        const res = await fetch(API_URL);
        const items = await res.json();
        const shopGrid = document.getElementById('shop-grid');
        shopGrid.innerHTML = '';

        if (items.length === 0) {
            shopGrid.innerHTML = '<div class="col-span-full text-center">Shop is empty right now!</div>';
            return;
        }

        items.forEach(item => {
            const itemHTML = `
            <div class="shop-item group relative bg-white dark:bg-[#2d2418] rounded-3xl p-4 shadow-soft hover:shadow-glow border-2 border-transparent transition-all duration-300 island-hover" onmouseover="this.style.borderColor='${item.color_main}'" onmouseout="this.style.borderColor='transparent'">
                <div class="relative w-full h-56 rounded-2xl flex items-center justify-center overflow-hidden mb-4" style="background-color: ${item.color_bg};"><div class="absolute inset-0 opacity-20" style="background-image: radial-gradient(${item.color_main} 2px, transparent 2px); background-size: 20px 20px;"></div><div class="relative z-10 text-center"><img src="${item.image_url}" class="w-40 h-40 drop-shadow-lg group-hover:scale-110 transition-transform duration-300 float-animation"></div><div class="absolute top-3 right-3 bg-white/90 dark:bg-black/50 backdrop-blur px-3 py-1 rounded-full text-xs font-bold border" style="color: ${item.color_main}; border-color: ${item.color_main}33;">${item.tag}</div></div>
                <div class="px-2 pb-2"><div class="flex justify-between items-start mb-2"><div><h3 class="text-2xl font-black text-text-main dark:text-white transition-colors" onmouseover="this.style.color='${item.color_main}'" onmouseout="this.style.color=''">${item.name}</h3><p class="text-sm font-medium text-text-sub dark:text-[#b09e85]">${item.description}</p></div></div><div class="mt-6 flex items-center justify-between gap-4"><div class="flex items-center gap-1 text-primary font-black text-xl"><span class="material-symbols-outlined">star</span><span>${item.price}</span></div><button onclick="requestBuy(${item.price}, '${item.image_url}')" class="buy-btn flex-1 bg-primary hover:bg-primary-dark text-white rounded-xl py-3 px-4 font-bold shadow-[0_4px_0_0_#d68212] active:shadow-none active:translate-y-[4px] transition-all flex items-center justify-center gap-2 cursor-pointer" data-url="${item.image_url}"><span class="material-symbols-outlined">lock_open</span><span>Unlock</span></button></div></div>
            </div>`;
            shopGrid.innerHTML += itemHTML;
        });
        checkOwnedItems();
    } catch (error) { document.getElementById('shop-grid').innerText = "Cannot connect to Shop Server!"; }
}

function checkOwnedItems() {
    let ownedItems = JSON.parse(localStorage.getItem('ownedItems')) || [];
    const buttons = document.querySelectorAll('.buy-btn');
    buttons.forEach(btn => {
        const url = btn.getAttribute('data-url');
        if (ownedItems.includes(url)) disableItem(btn);
    });
}

function disableItem(btn) {
    btn.disabled = true;
    btn.innerHTML = '<span class="material-symbols-outlined">check_circle</span> <span>OWNED</span>';
    btn.classList.remove('bg-primary', 'hover:bg-primary-dark', 'text-white', 'shadow-[0_4px_0_0_#d68212]', 'active:translate-y-[4px]');
    btn.classList.add('bg-gray-400', 'text-gray-100', 'cursor-not-allowed');
    const card = btn.closest('.shop-item');
    if (card) card.classList.add('item-owned');
}

function requestBuy(price, url) {
    let currentStars = parseInt(localStorage.getItem('userStars')) || 0;
    if (currentStars >= price) {
        pendingPrice = parseInt(price);
        pendingUrl = url;
        document.getElementById('confirm-price').innerText = price;
        document.getElementById('confirm-modal').classList.remove('hidden');
    } else {
        document.getElementById('error-price').innerText = price;
        document.getElementById('error-modal').classList.remove('hidden');
    }
}

async function processPurchase() {
    const userId = localStorage.getItem('userId');

    try {
        const res = await fetch('http://localhost:3000/api/shop/buy', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: userId, cost: pendingPrice, itemUrl: pendingUrl })
        });
        const data = await res.json();

        if (res.ok) {
            let currentStars = parseInt(localStorage.getItem('userStars')) - pendingPrice;
            localStorage.setItem('userStars', currentStars);

            let ownedItems = JSON.parse(localStorage.getItem('ownedItems')) || [];
            ownedItems.push(pendingUrl);
            localStorage.setItem('ownedItems', JSON.stringify(ownedItems));

            await fetch('http://localhost:3000/api/shop/equip', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: userId, avatarUrl: pendingUrl })
            });
            localStorage.setItem('userAvatar', pendingUrl);

            document.getElementById('confirm-modal').classList.add('hidden');
            document.getElementById('success-modal').classList.remove('hidden');
        } else {
            alert(data.message);
        }
    } catch (err) { alert("Error connecting to Shop Server!"); }
}

function finishTransaction() { window.location.reload(); }
function closeModal(modalId) { document.getElementById(modalId).classList.add('hidden'); }
