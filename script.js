document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Header
    const header = document.getElementById('header');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top button visibility
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 2. Before / After Sliders
    const baCards = document.querySelectorAll('.ba-card');
    
    baCards.forEach(card => {
        const slider = card.querySelector('.ba-slider');
        const beforeWrapper = card.querySelector('.img-before-wrapper');
        const handle = card.querySelector('.ba-handle');

        slider.addEventListener('input', (e) => {
            const val = e.target.value;
            beforeWrapper.style.width = `${val}%`;
            handle.style.left = `${val}%`;
        });
    });

    // 3. FAQ Accordion
    const accItems = document.querySelectorAll('.acc-item');
    
    accItems.forEach(item => {
        const btn = item.querySelector('.acc-btn');
        const content = item.querySelector('.acc-content');
        
        btn.addEventListener('click', () => {
            // Close other open items
            accItems.forEach(other => {
                if (other !== item && other.classList.contains('active')) {
                    other.classList.remove('active');
                    other.querySelector('.acc-content').style.maxHeight = '0px';
                }
            });

            // Toggle current item
            item.classList.toggle('active');
            
            if (item.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                content.style.maxHeight = '0px';
            }
        });
    });
    
    // Set initial height for active acc item
    const activeAcc = document.querySelector('.acc-item.active .acc-content');
    if(activeAcc) {
        activeAcc.style.maxHeight = activeAcc.scrollHeight + 'px';
    }

    // 4. Services Slider (Simple scroll via buttons)
    const servicesSlider = document.querySelector('.services-slider');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (servicesSlider && prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            servicesSlider.scrollBy({ left: -300, behavior: 'smooth' });
        });
        nextBtn.addEventListener('click', () => {
            servicesSlider.scrollBy({ left: 300, behavior: 'smooth' });
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const offset = 80;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = targetEl.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
