const slideData = [
    {
        title: "Welcome To Our <br> Car Tinting <br> Service.",
        description: "With our high-quality tints, we can help you reduce the amount of heat and UV radiation that enters your car.",
        bgImage: "url('./img/tinting-hero.jpg')" // Image for the 1st dot
    },
    {
        title: "Premium <br> Paint Protection <br> (PPF).",
        description: "Shield your car's paint from scratches, chips, and environmental damage with our ultra-durable films.",
        bgImage: "url('../img/car1.png')" // Image for the 2nd dot
    },
    {
        title: "High-End <br> Ceramic <br> Coating.",
        description: "Give your vehicle a permanent candy-like gloss and hydrophobic protection that makes cleaning easier.",
        bgImage: "url('../img/car1.png')" // Image for the 3rd dot
    }
];
const dots = document.querySelectorAll('.dot');
const heroSection = document.querySelector('.header__intro');

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        // 1. Change the background image of the hero section
        heroSection.style.backgroundImage = slideData[index].bgImage;

        // 2. Update text content
        document.querySelector('.header-content h1').innerHTML = slideData[index].title;
        document.querySelector('.header-content p').innerText = slideData[index].description;

        // 3. Update the dots' active state
        document.querySelector('.dot.active').classList.remove('active');
        dot.classList.add('active');
    });
});
const galleryContainer = document.querySelector('.gallery__img');
const leftArrow = document.querySelector('.icon__left');
const rightArrow = document.querySelector('.icon__right');
const items = document.querySelectorAll('.gallery__img-item');

// 1. Clone items for infinite loop
const firstClone = items[0].cloneNode(true);
const secondClone = items[1].cloneNode(true);
const lastClone = items[items.length - 1].cloneNode(true);

galleryContainer.append(firstClone);
galleryContainer.append(secondClone);
galleryContainer.prepend(lastClone);

// 2. Set initial position
let scrollAmount = 0;
const itemWidth = items[0].offsetWidth + 20; // image width + gap
galleryContainer.scrollLeft = itemWidth;

// 3. Right Arrow Logic
rightArrow.addEventListener('click', () => {
    galleryContainer.scrollBy({ left: itemWidth, behavior: 'smooth' });
});

// 4. Left Arrow Logic
leftArrow.addEventListener('click', () => {
    galleryContainer.scrollBy({ left: -itemWidth, behavior: 'smooth' });
});

// 5. The "Infinite" Trick
galleryContainer.addEventListener('scroll', () => {
    const maxScroll = galleryContainer.scrollWidth - galleryContainer.clientWidth;

    // If we hit the end, jump to the start instantly
    if (galleryContainer.scrollLeft >= maxScroll - 5) {
        galleryContainer.scrollLeft = itemWidth;
    }
    // If we hit the very beginning, jump to the end instantly
    if (galleryContainer.scrollLeft <= 5) {
        galleryContainer.scrollLeft = maxScroll - itemWidth;
    }
});

const animatedElements = document.querySelectorAll(
    '.service-item, .price, .package, .gallery__img-item, .ceramics__card, .container__item'
);

document.addEventListener('DOMContentLoaded', () => {

    const animatedElements = document.querySelectorAll(
        '.service-item, .price, .package, .gallery__img-item, .ceramics__card, .container__item'
    );

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                }
            });
        },
        { threshold: 0.2 }
    );

    animatedElements.forEach(el => {
        el.classList.add('animate');
        observer.observe(el);
    });

});
