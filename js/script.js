let closer = document.querySelector('#closer');

closer.onclick = () => {
    closer.style.display = 'none';
    navbar.classList.remove('active');
    overlay.classList.remove('active');
    cart.classList.remove('active');
    loginForm.classList.remove('active');
}


let navbar = document.querySelector('.navbar');
let overlay = document.querySelector('.overlay');


document.querySelector('#menu-btn').onclick = () => {
    closer.style.display = 'block';
    navbar.classList.toggle('active');
    overlay.classList.toggle('active');
}

let cart = document.querySelector('.shopping-cart');

document.querySelector('#cart-btn').onclick = () => {
    closer.style.display = 'block';
    cart.classList.toggle('active');
    overlay.classList.toggle('active');
}

let loginForm = document.querySelector('.login-form');

document.querySelector('#login-btn').onclick = () => {
    closer.style.display = 'block';
    loginForm.classList.toggle('active');
    overlay.classList.toggle('active');
}

let searchForm = document.querySelector('.header .search-form');

// document.querySelector('#search-btn').onclick = () => {
//     searchForm.classList.toggle('active');
//     overlay.classList.toggle('active');
// }

window.onscroll = () => {
    searchForm.classList.remove('active');
}




const swiper = new Swiper('.swiper', {
    // Optional parameters
    loop: true,

    navigation: {
        nextEl: ".home .swiper-button-next",
        prevEl: ".home .swiper-button-prev",
    },
    navigation: {
        nextEl: '.home .swiper-button-next',
        prevEl: '.home .swiper-button-prev',
    },
});

const teamSwiper = new Swiper(".team-slider", {
    loop: true,
    spaceBetween: 20,

    navigation: {
        nextEl: '.team .swiper-button-next',
        prevEl: '.team .swiper-button-prev',
    },

    slidesPerView: 1,

    breakpoints: {
        576: {
            slidesPerView: 2
        },

        768: {
            slidesPerView: 3
        },

        1024: {
            slidesPerView: 4
        }
    }
});

