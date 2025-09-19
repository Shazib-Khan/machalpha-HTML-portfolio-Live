let slideIndex = 0;
let slideTimer;

// Initialize the slideshow
document.addEventListener('DOMContentLoaded', function() {
  // Initialize AOS
  AOS.init({
    duration: 1000,
    once: true
  });
  
  // Initialize slideshow
  showSlides();
  startAutoSlide();
});

function startAutoSlide() {
  slideTimer = setInterval(() => {
    slideIndex++;
    showSlides();
  }, 3000); // Change slide every 3 seconds
}

function plusSlides(n) {
  clearInterval(slideTimer); // Stop auto-slide when user interacts
  slideIndex += n;
  showSlides();
  startAutoSlide(); // Restart auto-slide
}

function currentSlide(n) {
  clearInterval(slideTimer);
  slideIndex = n - 1;
  showSlides();
  startAutoSlide();
}

function showSlides() {
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  
  if (slideIndex >= slides.length) { slideIndex = 0; }
  if (slideIndex < 0) { slideIndex = slides.length - 1; }
  
  // Hide all slides
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    if (dots[i]) dots[i].classList.remove("active");
  }
  
  // Show current slide
  if (slides[slideIndex]) {
    slides[slideIndex].style.display = "block";
    if (dots[slideIndex]) dots[slideIndex].classList.add("active");
  }
}
