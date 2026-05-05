document.addEventListener("DOMContentLoaded", fetchLeaderboard);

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

async function fetchLeaderboard() {
    try {
        const res = await fetch("http://localhost:3000/api/leaderboard");
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();
        const topPlayers = data.topPlayers || data;
        renderPodium(topPlayers.slice(0, 3));
        if (topPlayers.length > 3) renderList(topPlayers.slice(3));
    } catch (error) {
        console.error("Failed to fetch leaderboard:", error);
    }
}

function renderPodium(topThreeList) {
    const container = document.getElementById("podium-container");
    container.innerHTML = "";

    const rankStyles = {
        1: { height: "h-44", color: "yellow", title: "1", order: "order-2" },
        2: { height: "h-32", color: "slate", title: "2", order: "order-1" },
        3: { height: "h-24", color: "orange", title: "3", order: "order-3" }
    };

    const reordered = [];
    if (topThreeList[1]) reordered.push({ user: topThreeList[1], rank: 2 });
    if (topThreeList[0]) reordered.push({ user: topThreeList[0], rank: 1 });
    if (topThreeList[2]) reordered.push({ user: topThreeList[2], rank: 3 });

    reordered.forEach(item => {
        const style = rankStyles[item.rank];
        const timeFormatted = formatTime(item.user.total_time);

        container.innerHTML += `
            <div class="flex flex-col items-center w-1/3 max-w-[180px] animate-float ${item.rank === 1 ? 'z-20' : 'z-10'} hover:-translate-y-2 transition-transform duration-300">
                ${item.rank === 1 ? '<span class="material-symbols-outlined fill text-primary text-5xl mb-2 drop-shadow-sm">trophy</span>' : ''}
                <div class="relative ${item.rank === 1 ? 'w-24 h-24 md:w-32 md:h-32' : 'w-20 h-20 md:w-24 md:h-24'} rounded-full border-4 border-${style.color}-300 bg-surface shadow-soft z-20 mb-[-2rem]">
                    <img alt="Avatar" class="w-full h-full object-cover rounded-full" src="${item.user.avatar_url}"/>
                    <div class="absolute -top-3 -right-3 bg-${style.color}-300 text-${style.color}-800 w-8 h-8 rounded-full flex items-center justify-center font-black shadow-sm text-sm border-2 border-white">${style.title}</div>
                </div>
                <div class="bg-gradient-to-b from-${style.color}-200 to-${style.color}-100 rounded-t-xl w-full ${style.height} flex flex-col items-center justify-end pb-4 shadow-soft border-t-2 border-white relative overflow-hidden text-center">
                    <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMCwwLDAsMC4wNSkiLz48L3N2Zz4=')] opacity-50"></div>
                    <h3 class="font-bold text-${style.color}-900 relative z-10 text-sm md:text-base">${item.user.name}</h3>
                    <div class="flex items-center gap-1 text-primary relative z-10 mt-1 ${item.rank === 1 ? 'bg-white/50 px-3 py-1 rounded-full' : ''}">
                        <span class="material-symbols-outlined fill text-sm">star</span>
                        <span class="font-bold text-sm">${item.user.stars}</span>
                    </div>
                    <div class="text-[10px] md:text-xs text-${style.color}-800 mt-1 font-bold z-10 px-2 py-0.5 rounded-full bg-${style.color}-300/40 border border-${style.color}-400/50 backdrop-blur-sm shadow-sm flex items-center justify-center gap-1">
                        <span class="material-symbols-outlined text-[10px] md:text-xs">schedule</span>
                        ${timeFormatted}
                    </div>
                </div>
            </div>
        `;
    });
}

function renderList(listSegment) {
    const container = document.getElementById("ranking-list-container");
    container.innerHTML = "";

    listSegment.forEach((user, idx) => {
        const actualRank = idx + 4;
        const timeFormatted = formatTime(user.total_time);

        container.innerHTML += `
            <div class="bg-white rounded-[1.5rem] p-4 flex items-center justify-between shadow-soft hover:-translate-y-1 transition-transform duration-300 border-2 border-transparent hover:border-primary-container">
                <div class="flex items-center gap-4">
                    <div class="w-10 text-center font-black text-xl text-outline-variant">${actualRank}</div>
                    <div class="w-14 h-14 rounded-full overflow-hidden bg-surface-container border-2 border-surface-container-high shrink-0">
                        <img alt="Avatar" class="w-full h-full object-cover" src="${user.avatar_url}"/>
                    </div>
                    <div>
                        <h4 class="font-bold text-lg text-on-background">${user.name}</h4>
                        <span class="text-xs font-bold bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full uppercase tracking-wide">Level ${user.current_level}</span>
                    </div>
                </div>
                <div class="flex flex-col items-end gap-1">
                    <div class="flex items-center gap-1 text-primary bg-primary-container px-3 py-1 rounded-full">
                        <span class="material-symbols-outlined fill text-lg">star</span>
                        <span class="font-black">${user.stars}</span>
                    </div>
                    <div class="flex items-center gap-1 text-on-surface-variant text-sm border border-outline-variant rounded-full px-2 py-0.5 bg-surface-variant">
                        <span class="material-symbols-outlined text-sm text-primary">schedule</span>
                        <span class="font-medium text-xs">${timeFormatted}</span>
                    </div>
                </div>
            </div>
        `;
    });
}
