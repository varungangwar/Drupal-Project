document.addEventListener("DOMContentLoaded", function () {
  const testimonials = document.querySelectorAll(".testimonial");
  const dots = document.querySelectorAll(".dot");

  let index = 0;

  function showSlide(i) {
    testimonials.forEach(t => t.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));

    testimonials[i].classList.add("active");
    dots[i].classList.add("active");
  }

  function autoSlide() {
    index = (index + 1) % testimonials.length;
    showSlide(index);
  }

  
  setInterval(autoSlide, 9000);

  
  dots.forEach(dot => {
    dot.addEventListener("click", function () {
      index = parseInt(this.getAttribute("data-slide"));
      showSlide(index);
    });
  });
});