// Script untuk Undangan Digital - Settu Morphosis
// Buat ulang dari awal - Clean code

document.addEventListener('DOMContentLoaded', function() {
    console.log('Settu Morphosis Invitation - Initialized 🎉');
    
    // Inisialisasi
    initInvitation();
    setupOpenButton();
});

// Fungsi Inisialisasi
function initInvitation() {
    // Ambil nama tamu dari URL parameter jika ada
    const urlParams = new URLSearchParams(window.location.search);
    const guestName = urlParams.get('name');
    
    if (guestName) {
        const nameElement = document.getElementById('guestName');
        if (nameElement) {
            nameElement.textContent = decodeURIComponent(guestName);
        }
    }
    
    // Log untuk debugging
    console.log('Guest name:', guestName || 'Mr. Prabowo (default)');
}

// Setup Open Invitation Button
function setupOpenButton() {
    const openBtn = document.getElementById('openInvitationBtn');
    const coverPage = document.getElementById('coverPage');
    const mainPage = document.getElementById('mainPage');
    
    if (openBtn) {
        openBtn.addEventListener('click', function() {
            console.log('Open Invitation clicked');
            
            // Fade out cover page
            coverPage.style.transition = 'opacity 0.8s ease';
            coverPage.style.opacity = '0';
            
            setTimeout(() => {
                coverPage.style.display = 'none';
                mainPage.classList.remove('hidden');
                mainPage.classList.add('active');
                
                // Scroll to top
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 800);
        });
    }
}
