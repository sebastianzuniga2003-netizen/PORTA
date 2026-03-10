document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    const slideCount = slides.length;
    
    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slideCount;
        slides[currentSlide].classList.add('active');
    }

    // Initialize first slide as active
    if (slideCount > 0) {
        slides[0].classList.add('active');
        
        // Change slide every 3 seconds
        setInterval(nextSlide, 3000);
    }
});
