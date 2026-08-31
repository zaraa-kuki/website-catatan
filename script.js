// 1. Logika Interaksi Dropdown
const dropdownButtons = document.querySelectorAll('.dropdown-btn');

dropdownButtons.forEach(button => {
    button.addEventListener('click', function(event) {
        event.stopPropagation();
        
        const targetId = this.getAttribute('data-target');
        const targetMenu = document.getElementById(targetId);

        // Tutup menu lain yang sedang terbuka
        document.querySelectorAll('.dropdown-box').forEach(menu => {
            if (menu !== targetMenu) menu.classList.add('hidden');
        });

        // Buka/tutup menu yang diklik
        targetMenu.classList.toggle('hidden');
    });
});

// Klik di luar area dropdown untuk menutup semua menu
window.addEventListener('click', function() {
    document.querySelectorAll('.dropdown-box').forEach(menu => {
        menu.classList.add('hidden');
    });
});


// 2. Logika Buka/Tutup Mini App (Iframe)
function openMiniApp(url, titleName) {
    const panel = document.getElementById('mini-app-panel');
    const frame = document.getElementById('app-frame');
    const title = document.getElementById('panel-title');
    
    frame.src = url;
    title.innerText = titleName;
    panel.classList.remove('hidden');
    
    // Tutup menu grid-nya setelah diklik
    document.getElementById('app-menu').classList.add('hidden');
}

function closeMiniApp() {
    const panel = document.getElementById('mini-app-panel');
    const frame = document.getElementById('app-frame');
    
    panel.classList.add('hidden');
    frame.src = ""; // Stop video/audio pas ditutup
}