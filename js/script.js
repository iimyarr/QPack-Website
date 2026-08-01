const header = document.querySelector(".header");

if (header) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {
            header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.2)";
        } else {
            header.style.boxShadow = "none";
        }

    });

}
const navLinks = document.querySelectorAll(".navbar a");

if (navLinks.length > 0) {

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

        });

    });

}

const sections = document.querySelectorAll("section");

if (sections.length > 0) {

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    }, {
        threshold: 0.2
    });


    sections.forEach(section => {
        observer.observe(section);
    });

}


const slides = document.querySelectorAll(".hero-slide");
const dotsContainer = document.querySelector(".slider-dots");


if (slides.length > 0 && dotsContainer) {


    let currentSlide = 0;
    let slideTimer;




    slides.forEach((slide, index) => {

        const dot = document.createElement("span");

        dot.classList.add("dot");


        if (index === 0) {
            dot.classList.add("active");
        }


        dot.addEventListener("click", function () {

            if (index > currentSlide) {
                changeSlide(index, "next");
            }
            else if (index < currentSlide) {
                changeSlide(index, "prev");
            }

            restartSlider();

        });


        dotsContainer.appendChild(dot);

    });


    const dots = document.querySelectorAll(".dot");


    function changeSlide(index, direction) {

        if (index === currentSlide) {
            return;
        }

        const current = slides[currentSlide];
        const next = slides[index];

        // تنظيف الكلاسات
        slides.forEach(function (slide) {
            slide.classList.remove("next", "prev");
        });

        if (direction === "next") {

            next.style.transition = "none";
            next.style.transform = "translateX(100%)";
            next.style.opacity = "1";

            next.offsetHeight;

            next.style.transition = "transform .8s ease";
            current.style.transition = "transform .8s ease";

            next.classList.add("active");

            next.style.transform = "translateX(0)";
            current.style.transform = "translateX(-100%)";

        }
        else {

            next.style.transition = "none";
            next.style.transform = "translateX(-100%)";
            next.style.opacity = "1";

            next.offsetHeight;

            next.style.transition = "transform .8s ease";
            current.style.transition = "transform .8s ease";

            next.classList.add("active");

            next.style.transform = "translateX(0)";
            current.style.transform = "translateX(100%)";

        }

        setTimeout(function () {

            current.classList.remove("active");

            current.style.transition = "";
            current.style.transform = "";
            current.style.opacity = "";

            next.style.transition = "";
            next.style.transform = "";
            next.style.opacity = "";

            dots[currentSlide].classList.remove("active");
            dots[index].classList.add("active");

            currentSlide = index;

        }, 800);

    }

    function nextSlide() {


        let next = currentSlide + 1;


        if (next >= slides.length) {

            next = 0;

        }


        changeSlide(next, "next");

    }


    function previousSlide() {


        let previous = currentSlide - 1;


        if (previous < 0) {

            previous = slides.length - 1;

        }


        changeSlide(previous, "prev");

    }



    function restartSlider() {


        clearInterval(slideTimer);


        slideTimer = setInterval(function () {

            nextSlide();

        }, 8000);


    }



    restartSlider();



    // Click Right / Left Side Of Image

    const hero = document.querySelector(".hero");


    if (hero) {


        hero.addEventListener("click", function (event) {


            const width = hero.offsetWidth;


            const clickPosition = event.clientX;



            if (clickPosition < width / 2) {

                previousSlide();

            }
            else {

                nextSlide();

            }


            restartSlider();


        });


    }


}