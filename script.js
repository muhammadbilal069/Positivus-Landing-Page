function toggleMenu(){
  var navlinks = document.querySelector(`.nav-menu`);
  navlinks.classList.toggle(`active`);
  
}

document.querySelectorAll('.process-item').forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});


const slides = document.querySelectorAll(".testimonial");
const track = document.querySelector(".slider-track");
const dots = document.querySelectorAll(".dot");
const slider = document.querySelector(".testimonial-slider");

let index = 1;

function updateSlider() {
  slides.forEach(s => s.classList.remove("active"));
  dots.forEach(d => d.classList.remove("active"));

  slides[index].classList.add("active");
  dots[index].classList.add("active");

  const slideWidth = slides[0].offsetWidth;
  const gap = 40;
  const sliderWidth = slider.offsetWidth;

  const offset =
    index * (slideWidth + gap) -
    (sliderWidth / 2) +
    (slideWidth / 2);

  track.style.transform = `translateX(-${offset}px)`;
}

document.querySelector(".next").onclick = () => {
  index = (index + 1) % slides.length;
  updateSlider();
};

document.querySelector(".prev").onclick = () => {
  index = (index - 1 + slides.length) % slides.length;
  updateSlider();
};

dots.forEach((dot, i) => {
  dot.onclick = () => {
    index = i;
    updateSlider();
  };
});

window.addEventListener("resize", updateSlider);

updateSlider();
