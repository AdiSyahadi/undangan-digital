// Script untuk Undangan Digital - Sitta Morphoses
// Enhanced with Luxury UI/UX Effects

document.addEventListener('DOMContentLoaded', function() {
    console.log('✨ Sitta Morphoses Invitation - Luxury Edition Initialized');
    
    // Hide preloader after page load
    hidePreloader();
    
    // Inisialisasi semua fitur
    initInvitation();
    setupOpenButton();
    setupSaveTheDate();
    setupRSVP();
    setupScrollAnimations();
    setupScrollProgress();
    setupParallaxEffect();
    setupHapticFeedback();
    preventPullToRefresh();
    setupBackgroundMusic();
    
    console.log('✅ All luxury features loaded');
});

// ========== PRELOADER MANAGEMENT ==========
function hidePreloader() {
    const preloader = document.getElementById('luxuryPreloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
            console.log('✅ Preloader hidden');
        }, 2500); // Tampilkan preloader minimal 2.5 detik untuk animasi smooth
    }
}

// ========== HAPTIC FEEDBACK (Mobile) ==========
function triggerHaptic(intensity = 'medium') {
    if ('vibrate' in navigator) {
        const patterns = {
            light: 10,
            medium: 20,
            heavy: 30
        };
        navigator.vibrate(patterns[intensity] || 20);
        console.log(`📳 Haptic feedback: ${intensity}`);
    }
}

function setupHapticFeedback() {
    // Tambah haptic ke semua button
    const buttons = document.querySelectorAll('button, .btn, .open-btn, .map-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => triggerHaptic('light'));
    });
    
    // Haptic pada link
    const links = document.querySelectorAll('a[href^="http"], a[href^="tel"], a[href^="mailto"]');
    links.forEach(link => {
        link.addEventListener('click', () => triggerHaptic('light'));
    });
    
    console.log('✅ Haptic feedback enabled on interactive elements');
}

// ========== PREVENT PULL-TO-REFRESH ==========
function preventPullToRefresh() {
    let startY = 0;
    
    document.addEventListener('touchstart', function(e) {
        startY = e.touches[0].pageY;
    }, { passive: true });
    
    document.addEventListener('touchmove', function(e) {
        const y = e.touches[0].pageY;
        // Cegah pull-to-refresh hanya di top of page
        if (window.scrollY === 0 && y > startY) {
            e.preventDefault();
        }
    }, { passive: false });
    
    console.log('✅ Pull-to-refresh prevention enabled');
}

// ========== CONFETTI EFFECT ==========
function createConfetti() {
    const colors = ['#C9A961', '#FFD700', '#FFFFFF', '#FFA500'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        document.body.appendChild(confetti);
        
        // Hapus setelah animasi selesai
        setTimeout(() => confetti.remove(), 5000);
    }
    
    console.log('🎉 Confetti effect triggered');
}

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
    console.log('👤 Guest name:', guestName || 'Mr. Prabowo (default)');
}

// Setup Open Invitation Button dengan ripple effect
function setupOpenButton() {
    const openBtn = document.getElementById('openInvitationBtn');
    const coverPage = document.getElementById('coverPage');
    const mainPage = document.getElementById('mainContent');
    
    console.log('🔍 Debug setupOpenButton:', {
        openBtn: openBtn ? 'FOUND' : 'NOT FOUND',
        coverPage: coverPage ? 'FOUND' : 'NOT FOUND',
        mainPage: mainPage ? 'FOUND' : 'NOT FOUND'
    });
    
    if (!openBtn || !coverPage || !mainPage) {
        console.error('⚠️ Required elements not found:', { openBtn: !!openBtn, coverPage: !!coverPage, mainPage: !!mainPage });
        return;
    }
    
    if (openBtn) {
        // Add ripple effect on click
        openBtn.addEventListener('click', function(e) {
            console.log('🎊 Opening invitation with elegant transition...');
            
            try {
                // Create ripple element
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                this.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
                
                // Trigger confetti effect
                createConfetti();
                
                // Trigger haptic feedback
                triggerHaptic('heavy');
                
                // Fade out cover page
                coverPage.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                coverPage.style.opacity = '0';
                coverPage.style.transform = 'scale(1.05)';
                
                setTimeout(() => {
                    coverPage.style.display = 'none';
                    mainPage.classList.remove('hidden');
                    mainPage.classList.add('active');
                    
                    // Scroll to top
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    
                    console.log('✅ Invitation opened successfully!');
                }, 800);
            } catch (error) {
                console.error('❌ Error in open button click:', error);
            }
        });
        
        console.log('✅ Open button listener attached');
    }
}

// ============================================
// SCROLL ANIMATIONS (Intersection Observer)
// ============================================

function setupScrollAnimations() {
    console.log('🎬 Setting up scroll animations...');
    
    // Konfigurasi Intersection Observer
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                console.log('✨ Animated:', entry.target.className);
            }
        });
    }, observerOptions);
    
    // Tambahkan class animation ke elements
    const animateElements = [
        { selector: '.details-section', animation: 'fade-in-up' },
        { selector: '.venue-section', animation: 'fade-in-scale' },
        { selector: '.about-section', animation: 'slide-in-left' },
        { selector: '.qr-section', animation: 'fade-in-up' },
        { selector: '.dresscode-section', animation: 'fade-in-scale' },
        { selector: '.suggestions-section', animation: 'fade-in-up' },
        { selector: '.performance-section', animation: 'fade-in-scale' },
        { selector: '.gallery-section', animation: 'slide-in-right' },
        { selector: '.gallery-section-extended', animation: 'fade-in-up' },
        { selector: '.final-section', animation: 'fade-in-scale' }
    ];
    
    animateElements.forEach(({ selector, animation }) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            el.classList.add('animate-on-scroll', animation);
            observer.observe(el);
        });
    });
    
    // Animate individual items dalam sections
    const items = document.querySelectorAll(
        '.suggestion-item, .gallery-item, .gallery-item-extended, .gallery-item-third, .host-item'
    );
    
    items.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('animate-on-scroll', 'fade-in-up');
        observer.observe(item);
    });
    
    console.log('✅ Scroll animations ready');
}

// ============================================
// PARALLAX EFFECT
// ============================================

function setupParallaxEffect() {
    console.log('🌊 Setting up parallax effect...');
    
    const parallaxSections = document.querySelectorAll(
        '.cover-page, .hero-section, .hero-photo-section, .performance-section, .final-section'
    );
    
    // Smooth parallax on scroll
    let ticking = false;
    
    const updateParallax = () => {
        parallaxSections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            
            if (scrollPercent >= 0 && scrollPercent <= 1) {
                const yPos = -(scrollPercent * 50);
                section.style.backgroundPosition = `center ${yPos}px`;
            }
        });
        
        ticking = false;
    };
    
    const requestParallax = () => {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    };
    
    // Listen to scroll dengan throttle
    window.addEventListener('scroll', requestParallax, { passive: true });
    
    console.log('✅ Parallax effect active');
}

// ============================================
// SMOOTH SCROLL UNTUK ANCHOR LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// RIPPLE EFFECT CSS (Dynamic)
// ============================================

const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// SCROLL PROGRESS INDICATOR
// ============================================

function setupScrollProgress() {
    console.log('📊 Setting up scroll progress...');
    
    const progressBar = document.getElementById('scrollProgress');
    const mobileWrapper = document.querySelector('.mobile-wrapper');
    
    if (!progressBar || !mobileWrapper) return;
    
    const updateProgress = () => {
        const scrollTop = mobileWrapper.scrollTop;
        const scrollHeight = mobileWrapper.scrollHeight - mobileWrapper.clientHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;
        
        progressBar.style.width = scrollPercent + '%';
    };
    
    mobileWrapper.addEventListener('scroll', updateProgress, { passive: true });
    
    console.log('✅ Scroll progress indicator active');
}

// ========== BACKGROUND MUSIC ==========
function setupBackgroundMusic() {
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    
    if (!musicToggle || !bgMusic) {
        console.log('⚠️ Music player elements not found - feature disabled');
        return;
    }
    
    // Set start time to 6 seconds
    bgMusic.currentTime = 6;
    console.log('⏩ Music start time set to 6 seconds');
    
    let isPlaying = false;
    
    musicToggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.classList.remove('playing');
            triggerHaptic('light');
            console.log('🔇 Music paused');
            isPlaying = false;
        } else {
            // Set to 6 seconds if at beginning
            if (bgMusic.currentTime < 1) {
                bgMusic.currentTime = 6;
            }
            
            const playPromise = bgMusic.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    musicToggle.classList.add('playing');
                    triggerHaptic('light');
                    isPlaying = true;
                    console.log('🎵 Music playing from', bgMusic.currentTime.toFixed(1), 'seconds');
                }).catch(err => {
                    console.log('⚠️ Music autoplay blocked:', err.message);
                    isPlaying = false;
                });
            }
        }
    });
    
    // Auto-play attempt on user interaction (optional)
    document.addEventListener('click', function autoPlay() {
        if (!isPlaying && bgMusic) {
            // Set start time before auto-play
            if (bgMusic.currentTime < 1) {
                bgMusic.currentTime = 6;
            }
            
            const playPromise = bgMusic.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    musicToggle.classList.add('playing');
                    isPlaying = true;
                    console.log('🎵 Music auto-started from 6 seconds');
                }).catch(() => {
                    // Silently fail - user needs to click music button
                    console.log('ℹ️ Auto-play blocked - user must click music button');
                });
            }
        }
    }, { once: true });
    
    console.log('✅ Background music initialized (starts at 6s)');
}

// ========== SAVE THE DATE TO CALENDAR ==========
function setupSaveTheDate() {
    const saveDateBtn = document.getElementById('saveDateBtn');
    
    if (!saveDateBtn) {
        console.log('⚠️ Save date button not found');
        return;
    }
    
    saveDateBtn.addEventListener('click', function() {
        triggerHaptic('medium');
        
        // Event details
        const eventTitle = 'Sitta Morphosis - Blossoming into 40th';
        const eventLocation = 'Bali Room, Hotel Indonesia Kempinski Jakarta, Jl. M.H. Thamrin No.1, Menteng, Jakarta Pusat 10310';
        const eventDescription = 'You are invited to celebrate an elegant 40th birthday celebration with special performance by Kahitna';
        const startDate = '20251217T183000'; // Dec 17, 2025, 6:30 PM
        const endDate = '20251217T213000';   // Dec 17, 2025, 9:30 PM
        
        // Create .ics file content
        const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Sitta Morphosis//Birthday Invitation//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
DTSTART:${startDate}
DTEND:${endDate}
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
UID:${Date.now()}@settamorphosis.com
SUMMARY:${eventTitle}
DESCRIPTION:${eventDescription}
LOCATION:${eventLocation}
STATUS:CONFIRMED
SEQUENCE:0
BEGIN:VALARM
TRIGGER:-PT24H
ACTION:DISPLAY
DESCRIPTION:Reminder: ${eventTitle} tomorrow
END:VALARM
END:VEVENT
END:VCALENDAR`;
        
        // Create blob and download
        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'sitta-morphosis-40th-birthday.ics';
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        
        // Visual feedback
        const originalText = saveDateBtn.innerHTML;
        saveDateBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg> Saved!`;
        saveDateBtn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
        
        setTimeout(() => {
            saveDateBtn.innerHTML = originalText;
            saveDateBtn.style.background = 'linear-gradient(135deg, var(--gold) 0%, #B8935A 100%)';
        }, 2000);
        
        console.log('📅 Event saved to calendar');
    });
    
    console.log('✅ Save the Date functionality initialized');
}

// ========== RSVP CONFIRMATION ==========
function setupRSVP() {
    const rsvpYes = document.getElementById('rsvpYes');
    const rsvpNo = document.getElementById('rsvpNo');
    
    if (!rsvpYes || !rsvpNo) {
        console.log('⚠️ RSVP buttons not found');
        return;
    }
    
    // Check if already responded
    const storedResponse = localStorage.getItem('rsvpResponse');
    if (storedResponse) {
        const response = JSON.parse(storedResponse);
        if (response.answer === 'yes') {
            rsvpYes.classList.add('confirmed');
        } else {
            rsvpNo.classList.add('confirmed');
        }
        console.log('✅ RSVP already confirmed:', response.answer);
    }
    
    rsvpYes.addEventListener('click', function() {
        if (this.classList.contains('confirmed')) return;
        
        triggerHaptic('medium');
        
        // Save response
        const response = {
            answer: 'yes',
            timestamp: new Date().toISOString(),
            guestName: document.getElementById('guestName')?.textContent || 'Guest'
        };
        localStorage.setItem('rsvpResponse', JSON.stringify(response));
        
        // Visual feedback
        this.classList.add('confirmed');
        rsvpNo.classList.remove('confirmed');
        
        // Show confirmation message
        showRSVPConfirmation('yes');
        
        console.log('✅ RSVP: Will attend');
        
        // TODO: Send to backend/database
        // sendRSVPToServer(response);
    });
    
    rsvpNo.addEventListener('click', function() {
        if (this.classList.contains('confirmed')) return;
        
        triggerHaptic('light');
        
        // Save response
        const response = {
            answer: 'no',
            timestamp: new Date().toISOString(),
            guestName: document.getElementById('guestName')?.textContent || 'Guest'
        };
        localStorage.setItem('rsvpResponse', JSON.stringify(response));
        
        // Visual feedback
        this.classList.add('confirmed');
        rsvpYes.classList.remove('confirmed');
        
        // Show confirmation message
        showRSVPConfirmation('no');
        
        console.log('✅ RSVP: Cannot attend');
        
        // TODO: Send to backend/database
        // sendRSVPToServer(response);
    });
    
    console.log('✅ RSVP functionality initialized');
}

function showRSVPConfirmation(answer) {
    const message = answer === 'yes' 
        ? "Thank you! We're excited to celebrate with you! 🎉"
        : "We'll miss you! Thank you for letting us know. 💛";
    
    // Create confirmation toast
    const toast = document.createElement('div');
    toast.className = 'rsvp-toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.8);
        background: linear-gradient(135deg, var(--gold) 0%, #B8935A 100%);
        color: #000;
        padding: 1.5rem 2rem;
        border-radius: 16px;
        font-family: 'Montserrat', sans-serif;
        font-weight: 600;
        font-size: 1rem;
        z-index: 10000;
        box-shadow: 0 10px 40px rgba(201, 169, 97, 0.4);
        opacity: 0;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        text-align: center;
        max-width: 80%;
    `;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 10);
    
    // Animate out
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translate(-50%, -50%) scale(0.8)';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

console.log('💎 Luxury effects fully loaded');

