document.addEventListener('DOMContentLoaded', () => {
    const role = localStorage.getItem('userRole');
    if (role !== 'admin') {
        alert("Access Denied! Admins only.");
        window.location.href = "../Login/Login.html";
    }
    generateForms();
    fetchStats();
});

let editModeLevelId = null;

function switchTab(tab) {
    const btnLevel = document.getElementById('tab-levels-btn');
    const btnShop = document.getElementById('tab-shop-btn');
    const secLevel = document.getElementById('section-levels');
    const secShop = document.getElementById('section-shop');
    const title = document.getElementById('main-title');
    const btnCreateLvl = document.getElementById('btn-create-level');
    const btnCreateShop = document.getElementById('btn-create-shop');

    const activeClass = "bg-orange-500 text-white shadow-[0_4px_0_0_#d68212] rounded-full scale-105".split(" ");
    const inactiveClass = "text-slate-500 dark:text-slate-400 hover:text-orange-500".split(" ");

    if (tab === 'levels') {
        btnLevel.classList.add(...activeClass);
        btnLevel.classList.remove(...inactiveClass);
        btnShop.classList.add(...inactiveClass);
        btnShop.classList.remove(...activeClass);

        secLevel.classList.remove('hidden');
        secLevel.classList.add('flex');
        secShop.classList.add('hidden');
        secShop.classList.remove('flex');

        title.innerText = "Level Management";
        btnCreateLvl.classList.remove('hidden');
        btnCreateShop.classList.add('hidden');
    } else {
        btnShop.classList.add(...activeClass);
        btnShop.classList.remove(...inactiveClass);
        btnLevel.classList.add(...inactiveClass);
        btnLevel.classList.remove(...activeClass);

        secShop.classList.remove('hidden');
        secShop.classList.add('flex');
        secLevel.classList.add('hidden');
        secLevel.classList.remove('flex');

        title.innerText = "Shop Management";
        btnCreateShop.classList.remove('hidden');
        btnCreateLvl.classList.add('hidden');
    }
}

function openCreateLevel() {
    editModeLevelId = null;
    document.getElementById('level-form').reset();
    document.getElementById('level-id').readOnly = false;
    generateForms();
    showModal('modal-level');
}

async function editLevel(id) {
    try {
        const res = await fetch('http://localhost:3000/api/levels/' + id);
        if (!res.ok) throw new Error("Failed to load");
        const data = await res.json();

        editModeLevelId = data.levelId;
        document.getElementById('level-id').value = data.levelId;
        document.getElementById('level-name').value = data.levelName;
        document.getElementById('level-icon').value = data.levelIcon;
        previewIcon(data.levelIcon);

        generateForms();

        data.questions.forEach((q, index) => {
            const i = index + 1;
            const block = document.querySelector('.question-block[data-index="' + i + '"]');
            if (!block) return;

            block.querySelector('.inp-img').value = q.imageUrl;
            updatePreview(i, q.imageUrl);
            block.querySelector('.inp-question').value = q.questionText;

            q.options.forEach((opt, optIndex) => {
                block.querySelector('.inp-opt-' + optIndex).value = opt.text;
                if (opt.isCorrect === 1) {
                    block.querySelector('input[name="q' + i + '-correct"][value="' + optIndex + '"]').checked = true;
                }
            });
        });

        showModal('modal-level');
    } catch (e) {
        alert("Error loading level details!");
        console.error(e);
    }
}

function showModal(id) { document.getElementById(id).classList.remove('hidden'); }
function hideModal(id) { document.getElementById(id).classList.add('hidden'); }
function previewIcon(val) { document.getElementById('icon-preview').innerText = val || 'extension'; }

async function fetchStats() {
    try {
        const lvls = await fetch('http://localhost:3000/api/levels').then(r => r.json());
        const shop = await fetch('http://localhost:3000/api/shop').then(r => r.json());
        allShopItems = shop;
        document.getElementById('stat-levels').innerText = lvls.length;
        document.getElementById('stat-shop').innerText = shop.length;
        renderLevels(lvls);
        renderShop(shop);
    } catch (e) { console.error(e); }
}

function renderLevels(lvls) {
    const grid = document.getElementById('levels-grid'); grid.innerHTML = '';
    lvls.forEach(l => {
        grid.innerHTML += `<div class="bg-surface rounded-xl p-6 shadow-soft flex flex-col gap-6 island-hover border-2 border-transparent hover:border-primary-container transition-all duration-300">
          <div class="flex justify-between items-start">
            <span class="bg-tertiary-container text-on-tertiary-container font-bold text-xs px-3 py-1 rounded-full">ID: #LVL-${l.level_id}</span>
            <div class="flex gap-2">
              <button onclick="editLevel(${l.level_id})" class="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-slate-500 hover:bg-primary-container hover:text-primary transition-colors mr-1">
                <span class="material-symbols-outlined text-sm">edit</span>
              </button>
              <button onclick="deleteLevel(${l.level_id})" class="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-slate-500 hover:bg-error-container hover:text-error transition-colors">
                <span class="material-symbols-outlined text-sm">delete</span>
              </button>
            </div>
          </div>
          <div class="flex items-center gap-5">
            <div class="w-20 h-20 rounded-[1.5rem] bg-surface-container-high flex items-center justify-center text-primary shadow-inner">
              <span class="material-symbols-outlined text-4xl" data-weight="fill">${l.level_icon || 'extension'}</span>
            </div>
            <div>
              <h4 class="text-xl font-black text-on-surface">${l.level_name}</h4>
            </div>
          </div>
        </div>`;
    });
}

function renderShop(shopItems) {
    const grid = document.getElementById('shop-grid'); grid.innerHTML = '';
    shopItems.forEach(s => {
        grid.innerHTML += `<div class="bg-surface rounded-xl p-6 shadow-soft flex flex-col gap-6 island-hover border-2 border-transparent hover:border-primary-container transition-all duration-300">
          <div class="flex justify-between items-start">
            <span class="bg-secondary-container text-on-secondary-container font-bold text-xs px-3 py-1 rounded-full">ID: #SHOP-${s.id}</span>
            <div class="flex gap-2">
              <button onclick="editShopItem(${s.id})" class="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-slate-500 hover:bg-primary-container hover:text-primary transition-colors mr-1">
                <span class="material-symbols-outlined text-sm">edit</span>
              </button>
              <button onclick="deleteShopItem(${s.id})" class="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-slate-500 hover:bg-error-container hover:text-error transition-colors">
                <span class="material-symbols-outlined text-sm">delete</span>
              </button>
            </div>
          </div>
          <div class="flex items-center gap-5">
            <div class="w-20 h-20 rounded-[1.5rem] flex items-center justify-center shadow-inner" style="background-color:${s.color_bg}"><img src="${s.image_url}" class="h-12"></div>
            <div>
              <h4 class="text-xl font-black text-on-surface">${s.name}</h4>
              <p class="text-on-surface-variant text-sm font-bold">⭐ ${s.price}</p>
            </div>
          </div>
        </div>`;
    });
}

let allShopItems = [];
let confirmCallback = null;

function showConfirm(msg, callback) {
    document.getElementById('confirm-msg').innerText = msg;
    confirmCallback = callback;
    document.getElementById('modal-confirm').classList.remove('hidden');
}
function closeConfirm() {
    document.getElementById('modal-confirm').classList.add('hidden');
    confirmCallback = null;
}
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('confirm-btn-yes').addEventListener('click', () => {
        if (confirmCallback) confirmCallback();
        closeConfirm();
    });
});

function deleteLevel(id) { showConfirm('Delete this level?', async () => { await fetch('http://localhost:3000/api/admin/delete-level/' + id, { method: 'DELETE' }); fetchStats(); }); }
function deleteShopItem(id) { showConfirm('Delete this item?', async () => { await fetch('http://localhost:3000/api/admin/delete-shop-item/' + id, { method: 'DELETE' }); fetchStats(); }); }

function generateForms() {
    const container = document.getElementById('questions-container');
    container.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
        container.innerHTML += `<div class="question-block bg-white rounded-3xl p-8 shadow-sm border border-gray-100 relative group hover:border-primary/50 transition-colors" data-index="${i}">
                <div class="absolute -top-4 -left-4 w-10 h-10 bg-gray-800 text-white rounded-full flex items-center justify-center font-black border-4 border-background-light shadow-sm text-lg">${i}</div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="col-span-1">
                        <label class="block text-xs font-bold text-gray-400 uppercase mb-2">Image URL</label>
                        <div class="w-full h-40 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden mb-2 relative"><img id="preview-${i}" src="" class="h-full object-contain hidden"><span class="material-symbols-outlined text-gray-300 text-4xl absolute" id="icon-${i}">image</span></div>
                        <input type="url" class="inp-img w-full bg-gray-50 border-gray-200 rounded-xl text-sm font-bold focus:border-primary focus:ring-primary" placeholder="Paste image link..." oninput="updatePreview(${i}, this.value)" required>
                    </div>
                    <div class="col-span-2 space-y-4">
                        <div><label class="block text-xs font-bold text-gray-400 uppercase mb-1">Question Text</label><input type="text" class="inp-question w-full bg-gray-50 border-gray-200 rounded-xl font-bold text-lg focus:border-primary focus:ring-primary" placeholder="Question ?" required></div>
                        <div class="bg-gray-50 rounded-xl p-4 border border-gray-100"><label class="block text-xs font-bold text-gray-400 uppercase mb-3">Answers (Check the correct one)</label><div class="space-y-2">
                            ${[0, 1, 2].map(optIndex => `<div class="flex items-center gap-3"><input type="radio" name="q${i}-correct" value="${optIndex}" ${optIndex === 0 ? 'checked' : ''} class="w-5 h-5 text-primary border-gray-300 focus:ring-primary cursor-pointer"><input type="text" class="inp-opt-${optIndex} flex-1 bg-white border-gray-200 rounded-lg text-sm font-bold focus:border-primary focus:ring-primary" placeholder="Option ${optIndex + 1}" required></div>`).join('')}
                        </div></div>
                    </div>
                </div>
            </div>`;
    }
}

function updatePreview(index, url) {
    const img = document.getElementById(`preview-${index}`);
    const icon = document.getElementById(`icon-${index}`);
    if (url) { img.src = url; img.classList.remove('hidden'); icon.classList.add('hidden'); }
    else { img.classList.add('hidden'); icon.classList.remove('hidden'); }
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('level-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const levelId = document.getElementById('level-id').value;
        const levelName = document.getElementById('level-name').value;
        const levelIcon = document.getElementById('level-icon').value;
        const blocks = document.querySelectorAll('.question-block');
        const questions = [];
        blocks.forEach((block, index) => {
            const i = index + 1;
            const questionText = block.querySelector('.inp-question').value;
            const imageUrl = block.querySelector('.inp-img').value;
            const correctIndex = parseInt(block.querySelector(`input[name="q${i}-correct"]:checked`).value);
            const options = [
                { text: block.querySelector('.inp-opt-0').value, isCorrect: correctIndex === 0 ? 1 : 0 },
                { text: block.querySelector('.inp-opt-1').value, isCorrect: correctIndex === 1 ? 1 : 0 },
                { text: block.querySelector('.inp-opt-2').value, isCorrect: correctIndex === 2 ? 1 : 0 }
            ];
            questions.push({ questionText, imageUrl, options });
        });

        const url = editModeLevelId
            ? 'http://localhost:3000/api/admin/edit-level/' + editModeLevelId
            : 'http://localhost:3000/api/admin/add-level';
        const method = editModeLevelId ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method: method, headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ levelId, levelName, levelIcon, questions })
            });
            if (res.ok) { showToast(editModeLevelId ? "Level updated!" : "Level created!"); hideModal('modal-level'); fetchStats(); }
            else alert("Error saving level!");
        } catch (err) { alert("Server Connection Error!"); }
    });

    document.getElementById('shop-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const itemData = {
            name: document.getElementById('shop-name').value,
            price: document.getElementById('shop-price').value,
            imageUrl: document.getElementById('shop-image').value,
            description: document.getElementById('shop-desc').value,
            tag: document.getElementById('shop-tag').value,
            colorBg: document.getElementById('shop-color-bg').value,
            colorMain: document.getElementById('shop-color-main').value
        };
        const url = editModeShopId
            ? 'http://localhost:3000/api/admin/edit-shop-item/' + editModeShopId
            : 'http://localhost:3000/api/admin/add-shop-item';
        const method = editModeShopId ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method: method, headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(itemData)
            });
            if (res.ok) { showToast(editModeShopId ? "Item Updated!" : "Shop Item Added!"); hideModal('modal-shop'); fetchStats(); }
            else alert("Error saving item");
        } catch (err) { alert("Server Error"); }
    });
});

let editModeShopId = null;
function showModalShop() {
    editModeShopId = null;
    document.getElementById('shop-form').reset();
    previewShopImage('');
    showModal('modal-shop');
}

function editShopItem(id) {
    const item = allShopItems.find(s => s.id === id);
    if (!item) return;
    editModeShopId = item.id;
    document.getElementById('shop-name').value = item.name;
    document.getElementById('shop-price').value = item.price;
    document.getElementById('shop-image').value = item.image_url;
    document.getElementById('shop-desc').value = item.description;
    document.getElementById('shop-tag').value = item.tag;
    document.getElementById('shop-color-bg').value = item.color_bg;
    document.getElementById('shop-color-main').value = item.color_main;
    previewShopImage(item.image_url);
    showModal('modal-shop');
}

function previewShopImage(url) {
    const img = document.getElementById('shop-img-preview');
    const icon = document.getElementById('shop-icon-placeholder');
    if (url) { img.src = url; img.classList.remove('hidden'); icon.classList.add('hidden'); }
    else { img.classList.add('hidden'); icon.classList.remove('hidden'); }
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    if (msg) document.getElementById('toast-msg').innerText = msg;
    toast.classList.remove('translate-y-40');
    setTimeout(() => toast.classList.add('translate-y-40'), 3000);
}
