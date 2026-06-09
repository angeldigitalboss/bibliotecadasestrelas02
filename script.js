document.addEventListener('DOMContentLoaded', () => {
    // Progress Bar Gamification
    const progressBar = document.getElementById('myBar');
    
    window.onscroll = function() {
        requestAnimationFrame(() => {
            let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            let scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + "%";
        });
    };

    // Achievements System (Intersection Observer)
    const toast = document.getElementById('achievement-toast');
    const toastTitle = document.getElementById('toast-title');
    const toastDesc = document.getElementById('toast-desc');
    let unlockedAchievements = new Set();

    const showToast = (title, desc) => {
        toastTitle.textContent = title;
        toastDesc.textContent = desc;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    };

    const achievementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const achievementName = entry.target.dataset.achievement;
                if (achievementName && !unlockedAchievements.has(achievementName)) {
                    unlockedAchievements.add(achievementName);
                    
                    let desc = "";
                    if (achievementName === "Leitor Curioso") desc = "Você descobriu as ofertas iniciais!";
                    if (achievementName === "Caçador de Tesouros") desc = "Encontrou os bônus ocultos!";
                    if (achievementName === "Mestre da Biblioteca") desc = "Desbloqueou o acesso vitalício!";
                    
                    showToast(`Conquista: ${achievementName}`, desc);
                }
            }
        });
    }, { threshold: 0.5 });

    // Observe elements with data-achievement
    document.querySelectorAll('[data-achievement]').forEach(el => {
        achievementObserver.observe(el);
    });

    // Subtile Book Hover interactions
    const books = document.querySelectorAll('.book-card');
    books.forEach(book => {
        book.addEventListener('mouseenter', () => {
            book.style.zIndex = 10;
        });
        book.addEventListener('mouseleave', () => {
            setTimeout(() => {
                book.style.zIndex = 1;
            }, 300);
        });
    });

    // Upsell Modal Logic
    const btnAcessoBasico = document.getElementById('btn-acesso-basico');
    const upsellModal = document.getElementById('upsell-modal');
    const closeUpsell = document.getElementById('close-upsell');

    if (btnAcessoBasico && upsellModal && closeUpsell) {
        btnAcessoBasico.addEventListener('click', (e) => {
            e.preventDefault();
            upsellModal.classList.add('active');
        });

        closeUpsell.addEventListener('click', () => {
            upsellModal.classList.remove('active');
        });

        upsellModal.addEventListener('click', (e) => {
            if (e.target === upsellModal) {
                upsellModal.classList.remove('active');
            }
        });
    }

    // Basico Modal Logic
    const triggerBasicoModal = document.getElementById('trigger-basico-modal');
    const basicoModal = document.getElementById('basico-modal');
    const closeBasico = document.getElementById('close-basico');

    if (triggerBasicoModal && basicoModal && closeBasico) {
        triggerBasicoModal.addEventListener('click', (e) => {
            e.preventDefault();
            if (upsellModal) upsellModal.classList.remove('active'); // Close upsell modal if open
            basicoModal.classList.add('active');
        });

        closeBasico.addEventListener('click', () => {
            basicoModal.classList.remove('active');
        });

        basicoModal.addEventListener('click', (e) => {
            if (e.target === basicoModal) {
                basicoModal.classList.remove('active');
            }
        });
    }
});
