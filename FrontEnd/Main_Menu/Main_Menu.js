document.addEventListener('DOMContentLoaded', async function () {
    const savedName = localStorage.getItem('userName');
    if (!savedName) { window.location.href = '../Login/Login.html'; return; }
    loadUserInfo();
    fetchLeaderboardAndRender();
    await fetchAndRenderLevels();
});

function formatTime(seconds) {
    if (!seconds || isNaN(seconds) || seconds <= 0) return "0s";
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    let p = [];
    if (h > 0) p.push(`${h}h`);
    if (m > 0 || h > 0) p.push(`${m}m`);
    if (s > 0 || (h === 0 && m === 0)) p.push(`${s}s`);
    return p.join(' ');
}

async function fetchLeaderboardAndRender() {
    try {
        const userId = localStorage.getItem('userId');
        const url = userId ? `http://localhost:3000/api/leaderboard?userId=${userId}` : `http://localhost:3000/api/leaderboard`;
        const res = await fetch(url);
        if (!res.ok) return;
        const body = await res.json();

        const topPlayers = body.topPlayers || [];
        const rankData = body.currentUserRank;

        const miniTop3Container = document.getElementById('mini-leaderboard-top3');
        if (miniTop3Container) {
            miniTop3Container.innerHTML = topPlayers.slice(0, 3).map((u, i) => {
                const rankColors = ['text-yellow-500', 'text-slate-400', 'text-orange-500'];
                const iconColors = rankColors[i] || 'text-gray-400';
                return `
                <div class="flex items-center justify-between bg-[#f8f7f5] dark:bg-[#2d2418] rounded-lg p-2 shadow-sm border ${i === 0 ? 'border-yellow-200' : 'border-transparent'}">
                    <div class="flex items-center gap-2">
                        <span class="font-black ${iconColors} w-4 text-center">${i + 1}</span>
                        <div class="w-8 h-8 rounded-full overflow-hidden bg-white shrink-0"><img src="${u.avatar_url}" class="w-full h-full object-cover"/></div>
                        <span class="font-bold text-sm text-text-main dark:text-white truncate max-w-[80px] md:max-w-[100px]">${u.name}</span>
                    </div>
                    <div class="flex items-center gap-1 bg-white/60 dark:bg-black/20 px-2 py-0.5 rounded-md"><span class="material-symbols-outlined fill text-primary text-xs">star</span><span class="text-xs font-black text-text-main dark:text-white">${u.stars}</span></div>
                </div>`;
            }).join('');
        }

        const miniMeContainer = document.getElementById('mini-leaderboard-me');
        if (miniMeContainer && rankData && rankData.rank) {
            const rankDisplayHeader = document.getElementById('display-rank-header');
            if (rankDisplayHeader) rankDisplayHeader.innerText = `#${rankData.rank}`;

            const avatar = localStorage.getItem('userAvatar');
            miniMeContainer.innerHTML = `
            <div class="flex items-center justify-between bg-primary/10 dark:bg-[#3d3226] rounded-lg p-2 border border-primary/30">
                <div class="flex items-center gap-2">
                    <span class="font-black text-primary w-4 text-center">${rankData.rank}</span>
                    <div class="w-8 h-8 rounded-full overflow-hidden border border-primary bg-white shrink-0"><img src="${avatar}" class="w-full h-full object-cover"/></div>
                    <span class="font-bold text-sm text-primary truncate max-w-[80px] md:max-w-[100px]">You</span>
                </div>
                <div class="flex items-center gap-1 bg-white/60 dark:bg-black/20 px-2 py-0.5 rounded-md"><span class="material-symbols-outlined fill text-primary text-xs">star</span><span class="text-xs font-black text-primary">${rankData.stars}</span></div>
            </div>`;
        }

        const fullPodium = document.getElementById('full-podium-container');
        if (fullPodium && topPlayers.length > 0) {
            const topThreeList = topPlayers.slice(0, 3);
            const rankStyles = {
                1: { height: "h-40 md:h-52", color: "yellow", title: "1", order: "order-2" },
                2: { height: "h-32 md:h-40", color: "slate", title: "2", order: "order-1" },
                3: { height: "h-28 md:h-32", color: "orange", title: "3", order: "order-3" }
            };
            const reordered = [];
            if (topThreeList[1]) reordered.push({ user: topThreeList[1], rank: 2 });
            if (topThreeList[0]) reordered.push({ user: topThreeList[0], rank: 1 });
            if (topThreeList[2]) reordered.push({ user: topThreeList[2], rank: 3 });

            fullPodium.innerHTML = reordered.map(item => `
                <div class="flex flex-col items-center w-1/3 max-w-[180px] z-20 hover:-translate-y-2 transition-transform duration-300 ${item.rank === 1 ? 'mt-0' : 'mt-auto'}">
                    ${item.rank === 1 ? '<span class="material-symbols-outlined fill text-yellow-500 text-3xl md:text-5xl mb-2 drop-shadow-sm">trophy</span>' : ''}
                    <div class="relative ${item.rank === 1 ? 'w-20 h-20 md:w-28 md:h-28' : 'w-16 h-16 md:w-20 md:h-20'} rounded-full border-4 border-${item.rank === 2 ? 'blue' : item.rank === 3 ? 'orange' : 'yellow'}-400 bg-white shadow-sm z-20 mb-[-1.5rem] md:mb-[-2rem]">
                        <img alt="Avatar" class="w-full h-full object-cover rounded-full" src="${item.user.avatar_url}"/>
                        <div class="absolute -top-2 -right-2 bg-${item.rank === 2 ? 'blue' : item.rank === 3 ? 'orange' : 'yellow'}-400 text-white w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center font-black shadow-sm text-xs md:text-sm border-2 border-white">${item.rank}</div>
                    </div>
                    <div class="bg-gradient-to-b from-${item.rank === 2 ? 'blue' : item.rank === 3 ? 'orange' : 'yellow'}-100 to-white dark:to-slate-800 rounded-t-xl w-full ${rankStyles[item.rank].height} flex flex-col items-center justify-end pb-2 md:pb-4 shadow-sm border-t-2 border-white dark:border-slate-700 relative text-center">
                        <h3 class="font-bold text-gray-800 dark:text-gray-200 text-xs md:text-sm truncate w-full px-1">${item.user.name}</h3>
                        <div class="flex items-center gap-1 text-primary relative z-10 mt-1 ${item.rank === 1 ? 'bg-white/50 dark:bg-black/20 px-2 py-0.5 rounded-full' : ''}">
                            <span class="material-symbols-outlined fill text-[10px] md:text-xs">star</span>
                            <span class="font-bold text-[10px] md:text-xs">${item.user.stars}</span>
                        </div>
                        <div class="text-[9px] md:text-[10px] text-gray-500 dark:text-gray-400 mt-1 font-bold z-10 flex items-center justify-center gap-1">
                            <span class="material-symbols-outlined text-[9px] md:text-[10px]">schedule</span> ${formatTime(item.user.total_time)}
                        </div>
                    </div>
                </div>
            `).join('');
        }

        const fullList = document.getElementById('full-ranking-list');
        if (fullList && topPlayers.length > 3) {
            fullList.innerHTML = topPlayers.slice(3).map((user, idx) => `
                <div class="bg-white/90 dark:bg-slate-700/50 rounded-[1.5rem] p-3 md:p-4 flex items-center justify-between shadow-sm hover:-translate-y-1 transition-transform border border-transparent hover:border-orange-200">
                    <div class="flex items-center gap-3 md:gap-4">
                        <div class="w-6 md:w-10 text-center font-black text-lg md:text-xl text-gray-400">${idx + 4}</div>
                        <div class="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden bg-gray-100 border-2 border-white shrink-0">
                            <img alt="Avatar" class="w-full h-full object-cover" src="${user.avatar_url}"/>
                        </div>
                        <div class="flex flex-col">
                            <h4 class="font-bold text-sm md:text-md text-gray-800 dark:text-gray-100 truncate w-24 md:w-32 lg:w-48">${user.name}</h4>
                            <span class="text-[10px] font-bold bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300 px-2 rounded-full uppercase w-fit tracking-wide mt-0.5">Lv.${user.current_level}</span>
                        </div>
                    </div>
                    <div class="flex flex-col items-end gap-1">
                        <div class="flex items-center gap-1 text-primary bg-orange-50 dark:bg-orange-900/20 px-2 py-0.5 md:px-3 md:py-1 rounded-full border border-orange-100 dark:border-orange-800">
                            <span class="material-symbols-outlined fill text-sm md:text-lg">star</span>
                            <span class="font-black text-sm">${user.stars}</span>
                        </div>
                        <div class="flex items-center gap-1 text-gray-500 text-[10px] md:text-xs px-2">
                            <span class="material-symbols-outlined text-[10px] md:text-xs">schedule</span> ${formatTime(user.total_time)}
                        </div>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) { console.error("Leaderboard Error:", error); }
}

function openLeaderboardModal() { document.getElementById('full-leaderboard-modal').classList.remove('hidden'); }
function closeLeaderboardModal() { document.getElementById('full-leaderboard-modal').classList.add('hidden'); }

function loadUserInfo() {
    const savedName = localStorage.getItem('userName') || "Friend";
    const savedAvatar = localStorage.getItem('userAvatar') || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFg_6vjQq2KM57RSaUVM9sGXImwpM17cAUjkVHljliwhmdhw79OwfnAvv_Vs3riJJMlr4jrSR2V9dcrAB0VBaLbn3dgwXDRHfSU5lOBuNB8NCM4K2DtUMEwfv--kHiFCbNzBNfY7Mj79TZ_DRhPuWBj_pB3sAGFVoLlqyTWVtoR5Yhxqk1Sjrj4iCQsVMrCGqKaTDatk9B13myvR5wWR38jG5HiY49z8QMG3LcmmPxEhkN6Gg-QGmKTWUgV9w6_Zu6252Ad4cLeMlX';
    const stars = localStorage.getItem('userStars') || 0;
    const level = localStorage.getItem('userLevel') || 1;

    document.getElementById('display-name-header').innerText = savedName;
    document.getElementById('display-name-main').innerText = savedName;
    document.getElementById('display-stars').innerText = stars;
    document.getElementById('display-level').innerText = level;
    document.getElementById('hero-level-display').innerText = level;

    document.getElementById('header-avatar').style.backgroundImage = `url('${savedAvatar}')`;
    document.getElementById('welcome-mascot').style.backgroundImage = `url('${savedAvatar}')`;

    // Show Admin Panel button if user is admin
    const isAdmin = localStorage.getItem('userRole') === 'admin';
    const adminBtn = document.getElementById('admin-panel-btn');
    if (isAdmin && adminBtn) {
        adminBtn.classList.remove('hidden');
    }
}

function openLogoutModal() { document.getElementById('logout-modal').classList.remove('hidden'); }
function closeLogoutModal() { document.getElementById('logout-modal').classList.add('hidden'); }
function confirmLogoutAction() {
    localStorage.clear();
    window.location.href = '../Login/Login.html';
}

async function fetchAndRenderLevels() {
    try {
        const userId = localStorage.getItem('userId');
        let bestTimes = {};
        if (userId) {
            try {
                const recordsRes = await fetch(`http://localhost:3000/api/user/level-records/${userId}`);
                const recordsData = await recordsRes.json();
                recordsData.forEach(r => bestTimes[r.level_id] = r.best_time);
            } catch (e) { console.error("Error fetching level records:", e); }
        }

        const res = await fetch('http://localhost:3000/api/levels');
        const levels = await res.json();

        levels.sort((a, b) => a.level_id - b.level_id);

        const actualUserLevel = parseInt(localStorage.getItem('userLevel')) || 1;
        const isAdmin = localStorage.getItem('userRole') === 'admin';
        const completedCount = (actualUserLevel > 1) ? actualUserLevel - 1 : 0;

        if (isAdmin) {
            document.getElementById('display-progress').innerText = `Map: Admin Unlocked`;
        } else {
            document.getElementById('display-progress').innerText = `Map: ${completedCount}/${levels.length}`;
        }

        const container = document.getElementById('levels-container');
        container.innerHTML = '';

        levels.forEach((lvl, index) => {
            const levelId = lvl.level_id;
            const name = lvl.level_name || `Level ${levelId}`;
            const icon = lvl.level_icon || "extension";

            const isCompleted = isAdmin ? true : levelId < actualUserLevel;
            const isCurrent = isAdmin ? false : levelId === actualUserLevel;
            const isReversed = (index % 2 !== 0);
            const rowClass = isReversed ? 'flex-row md:flex-row-reverse' : 'flex-row';

            let cardContent = '';

            if (isCompleted) {
                const bestTimeText = bestTimes[levelId] !== undefined ? `<div class="self-start w-fit text-[10px] text-primary font-black mt-1.5 bg-orange-50 dark:bg-orange-900/20 px-2 py-0.5 rounded-full inline-flex items-center gap-1 border border-orange-200 dark:border-orange-800"><span class="material-symbols-outlined text-[10px]">timer</span> Best: ${formatTime(bestTimes[levelId])}</div>` : '';
                cardContent = `
                    <div class="island-hover cursor-pointer w-full md:max-w-sm bg-white dark:bg-[#2d2418] p-4 rounded-2xl shadow-soft border border-[#e6e1db] dark:border-[#3d3226] flex items-center gap-4 opacity-80" onclick="startLevel(${levelId})">
                        <div class="size-16 rounded-xl bg-green-50 text-accent flex items-center justify-center shrink-0">
                            <span class="material-symbols-outlined text-3xl">${icon}</span>
                        </div>
                        <div class="flex flex-col flex-1">
                            <h3 class="text-lg font-bold text-text-main dark:text-white">${levelId}. ${name}</h3>
                            <div class="flex items-center gap-1 text-accent font-bold text-sm"><span class="material-symbols-outlined text-base">replay</span> Practice</div>
                            ${bestTimeText}
                        </div>
                    </div>`;
            } else if (isCurrent) {
                cardContent = `
                    <div class="relative island-hover cursor-pointer w-full md:max-w-sm" onclick="startLevel(${levelId})">
                        <div class="absolute -top-3 -right-3 bg-red-500 text-white text-xs font-black px-2 py-1 rounded-full shadow-md z-10 rotate-12 animate-bounce">PLAY!</div>
                        <div class="bg-white dark:bg-[#2d2418] p-5 rounded-3xl shadow-[0_10px_40px_-10px_rgba(244,157,37,0.3)] border-2 border-primary ring-4 ring-primary/20 flex flex-col gap-4 transform scale-105">
                            <div class="flex items-center gap-4">
                                <div class="size-20 rounded-2xl bg-orange-100 text-primary flex items-center justify-center shrink-0 border-2 border-white shadow-sm">
                                    <span class="material-symbols-outlined text-4xl">${icon}</span>
                                </div>
                                <div class="flex flex-col">
                                    <h3 class="text-2xl font-black text-text-main leading-tight">Level ${levelId}</h3>
                                    <p class="text-sm font-medium text-text-sub">${name}</p>
                                </div>
                            </div>
                            <button class="w-full py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-lg shadow-[0_4px_0_0_#d68212] active:translate-y-[4px] transition-all flex items-center justify-center gap-2"><span class="material-symbols-outlined">play_arrow</span> Play</button>
                        </div>
                    </div>`;
            } else {
                cardContent = `
                    <div class="bg-white/80 grayscale p-4 rounded-2xl shadow-sm border border-white flex items-center gap-4 w-full md:max-w-sm opacity-60 level-locked">
                        <div class="size-16 rounded-xl bg-gray-200 flex items-center justify-center shrink-0">
                            <span class="material-symbols-outlined text-3xl text-gray-400">lock</span>
                        </div>
                        <div>
                            <h3 class="text-lg font-bold text-gray-400">Level ${levelId}</h3>
                            <div class="flex items-center gap-1 text-gray-400 text-sm font-medium bg-gray-100 px-2 py-0.5 rounded-full w-fit mt-1"><span class="material-symbols-outlined text-sm">lock</span> Locked</div>
                        </div>
                    </div>`;
            }

            const connectorHTML = `
                <div class="w-16 h-16 md:w-1/2 flex justify-start ${isReversed ? 'md:justify-end md:pr-12' : 'md:justify-start md:pl-12'} pl-0 shrink-0 relative z-20">
                    <div class="absolute ${isReversed ? 'left-8 md:left-full md:-ml-3' : 'left-8 md:left-0 md:-ml-3'} top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-4 z-30
                        ${isCompleted ? 'bg-accent border-white' : (isCurrent ? 'bg-primary border-white animate-pulse shadow-glow' : 'bg-[#cbd5e1] border-white')}">
                        ${isCompleted ? '<span class="material-symbols-outlined text-[10px] text-white flex items-center justify-center h-full w-full">check</span>' : ''}
                    </div>
                </div>`;

            const row = document.createElement('div');
            row.className = `flex ${rowClass} items-center w-full group`;
            row.innerHTML = connectorHTML + `<div class="flex-1 md:w-1/2 ${isReversed ? 'md:pl-12 pl-4 md:pl-0 flex justify-start' : 'md:pr-12 pl-4 md:pl-0 flex justify-start md:justify-end'}">${cardContent}</div>`;
            container.appendChild(row);
        });
    } catch (error) { console.error(error); }
}

function startLevel(levelId) {
    localStorage.setItem('currentPlayingLevel', levelId);
    localStorage.setItem('levelProgress', 0);
    window.location.href = "../Level_Lesson/Level_Lesson.html";
}
