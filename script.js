//Scrolling Animation
const ham = document.querySelector('.hamburguer');
const nav = document.querySelector('.nav-links');

ham.addEventListener('click', ()=> {
    nav.classList.toggle('active')
});



window.addEventListener('scroll', function(){
    const nav = document.querySelector('nav');

    if(window.scrollY > 50) {
        nav.classList.add('scrolled');

    }
    else {
        nav.classList.remove('scrolled');
    }
});

///Testimonial Slider
let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n){
    showSlides(slideIndex += n);
}
function currentSlide(n){
    showSlides(slideIndex = n);
}
function showSlides(n){
    const slides = document.getElementsByClassName("testimonial-slide");
    const dots = document.getElementsByClassName("dot");

    if(n > slides.length){
        slideIndex = 1;
    }
    if(n < 1){
        slideIndex = slides.length;
    }
    for(let i = 0; i < slides.length; i++){
        slides[1].classList.remove("active");
    }
        for(let i = 0; i < dots.length; i++){
            dots[i].classList.remove("active");
        }

        slides[slideIndex - 1].classList.add("active");
        dots[slideIndex - 1].classList.add("active");
}
//event listener 
document.querySelector('.pre').addEventListener('click', () => plusSlides(-1));
document.querySelector('.next').addEventListener('click', () => plusSlides(-1));

document.querySelectorAll('.dot').forEach((dot, index) => {
    dot.addEventListener('click', () => currentSlide(index + 1));
}   );

