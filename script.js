const track = document.getElementById('track');
const slides = document.querySelectorAll('.slide');
let currentIndex = 0;

// Atualiza a posição da trilha com base no índice atual
function updateSlide() {
    // Se estiver no slide 1 (índice 1), move -100% para a esquerda, etc.
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Avança um slide
function slideNext() {
    if (currentIndex < slides.length - 1) {
        currentIndex++;
        updateSlide();
    }
}

// Volta um slide
function slidePrev() {
    if (currentIndex > 0) {
        currentIndex--;
        updateSlide();
    }
}