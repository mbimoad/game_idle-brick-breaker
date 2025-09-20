let reviews = [
    {
        name: 'Parker Vetter', 
        image: 'c1.webp', 
        description: 'very good game grindy but I like the way ads work. ads are optional but it makes me want to watch them since I always get a reward! Great model and its very enjoyable', 
        date: 'March 27, 2025', 
        type: 'Playstore',
        star: 5, 
    },
    {
        name: 'Daniel Gregorski', 
        image: 'c2.webp', 
        description: 'nice game especially since your not forced to watch ads. and you can pay to remove them too!! but it\'s a little boring. alot of AFKing but mind numbingly satisfying to space out to.', 
        date: 'March 18, 2025', 
        type: 'Playstore',
        star: 4, 
    },
    {
        name: 'Jody Maley', 
        image: 'c3.webp', 
        description: 'Soothing to watch the balls on their journeys, variety of brick layouts to enjoy, infinite different power and speed combinations, plenty of challenges to fuel your progress', 
        date: 'March 14, 2025', 
        type: 'Playstore',
        star: 5, 
    },
    {
        name: 'Landon Ball', 
        image: 'c4.webp', 
        description: 'I can\'t tell if it runs when I am not on, but all the power-ups go by how long you are on, so 30 mins can last over 4 days. Love this game. Edit: it does run offline', 
        date: 'May 29, 2025', 
        type: 'Playstore',
        star: 5, 
    },
    {
        name: 'Randall Parker', 
        image: 'c5.webp', 
        description: 'I love it even tho you can\'t buy the remove ads. I tried to get it and I still don\'t have it. Also ads literally drives me insane especially mobile game ads.', 
        date: 'March 10, 2025', 
        type: 'Playstore',
        star: 5, 
    },
    {
        name: 'David Nettles', 
        image: 'c6.webp', 
        description: 'I like it in both an aesthetic and gameplay sense. Wish the prestige loop was a little faster.', 
        date: 'April 21, 2025', 
        type: 'Playstore',
        star: 4, 
    },
    {
        name: 'Peter Hartman', 
        image: 'c7.webp', 
        description: 'Like the game, like the little challenges, would be nice to have more or different ways to get this points for upgrades but overall would recommend.', 
        date: 'March 2, 2025', 
        type: 'Playstore',
        star: 4, 
    },
    {
        name: 'Awardable83', 
        image: 'user.jpg', 
        description: 'Ive played this game for about a week now and over all its a good time waster, why I got an idle game.', 
        date: 'November 20, 2020', 
        type: 'Appstore',
        star: 5, 
    },
    {
        name: 'Wolfie173', 
        image: 'user.jpg', 
        description: 'The game is very addictive, it is not too annoying to progress, and most of the time missions aren’t too hard,', 
        date: 'October 10, 2024', 
        type: 'Appstore',
        star: 4, 
    },
    {
        name: 'Twisted Romeo', 
        image: 'user.jpg', 
        description: 'The title says it all folks. This is easily the single best game I have ever had on my phone. You can sit and play or leave it and forget it.', 
        date: 'June 06, 2021', 
        type: 'Appstore',
        star: 5, 
    },
    {
        name: 'Abracrabdabra', 
        image: 'user.jpg', 
        description: 'I’ve been playing this for a solid two weeks now and I have to say that this is one of the simplest yet great idle games I’ve played', 
        date: 'May 03, 2021', 
        type: 'Appstore',
        star: 4, 
    },
    {
        name: 'Djkillerr', 
        image: 'user.jpg', 
        description: 'Love the game, I just wish you either got more crowns when you prestige or make it so that you get to keep a special ball you’ve chosen', 
        date: 'August 15, 2020', 
        type: 'Appstore',
        star: 5, 
    },
    {
        name: 'TheBigSkillet', 
        image: 'user.jpg', 
        description: 'Developers or this game, you have created something awesome. It is exactly like what the adds say, or actually it’s better than the add', 
        date: 'April 04, 2020', 
        type: 'Appstore',
        star: 5, 
    },
    
]

const testimonialStars = (star) => {
    let element = ""; 
    for(let i=0; i<star; i++) {
        element += `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15.252 10.689C14.265 9.50896 13.772 8.91896 13.204 9.00896C12.637 9.09996 12.372 9.81196 11.842 11.236L11.704 11.604C11.554 12.009 11.478 12.211 11.331 12.36C11.185 12.509 10.983 12.588 10.581 12.746L10.214 12.889C8.79699 13.444 8.08799 13.722 8.00699 14.289C7.92599 14.856 8.52699 15.338 9.72799 16.3L10.038 16.55C10.38 16.823 10.551 16.96 10.649 17.147C10.749 17.334 10.764 17.551 10.795 17.984L10.824 18.378C10.934 19.901 10.99 20.663 11.507 20.923C12.024 21.183 12.661 20.768 13.934 19.94L14.263 19.725C14.625 19.49 14.806 19.372 15.013 19.338C15.221 19.305 15.433 19.36 15.854 19.47L16.239 19.57C17.724 19.956 18.467 20.15 18.868 19.743C19.269 19.336 19.061 18.599 18.647 17.123L18.539 16.743C18.422 16.323 18.363 16.113 18.392 15.906C18.422 15.698 18.537 15.516 18.766 15.15L18.976 14.818C19.783 13.533 20.186 12.891 19.916 12.38C19.647 11.869 18.883 11.827 17.354 11.745L16.958 11.723C16.524 11.7 16.306 11.688 16.117 11.593C15.927 11.498 15.787 11.33 15.507 10.994L15.252 10.689Z" fill="#FFEA00"/>
                            <path d="M14.8779 5.167L15.0609 5.689C15.2619 6.262 15.3629 6.549 15.5579 6.759C15.7539 6.971 16.0219 7.083 16.5589 7.306L17.0479 7.51C18.9379 8.296 19.8829 8.69 19.9899 9.493C20.0349 9.827 19.9229 10.141 19.6599 10.491C19.576 10.4682 19.4912 10.4482 19.4059 10.431C18.8799 10.324 18.2109 10.288 17.5289 10.251L17.0389 10.225L16.8089 10.212L16.6579 10.032L16.3419 9.65499C15.9019 9.12699 15.4719 8.61199 15.0699 8.25399C14.6429 7.87199 13.9289 7.374 12.9669 7.528C11.9949 7.684 11.4769 8.391 11.1969 8.895C10.9379 9.363 10.7049 9.98899 10.4689 10.622L10.2989 11.08L10.2269 11.273C10.1736 11.293 10.1093 11.3183 10.0339 11.349L9.57795 11.527C8.94795 11.774 8.32495 12.017 7.86095 12.284C7.36295 12.571 6.66094 13.101 6.52194 14.077C6.38495 15.044 6.89995 15.75 7.28895 16.169C7.57895 16.48 7.96995 16.809 8.38695 17.147C6.81795 17.572 5.98395 17.731 5.50995 17.219C4.97595 16.643 5.25194 15.599 5.80494 13.509L5.94695 12.969C6.10395 12.374 6.18295 12.078 6.14395 11.783C6.10395 11.489 5.95095 11.23 5.64495 10.713L5.36695 10.243C4.28995 8.422 3.75195 7.512 4.10995 6.787C4.46995 6.063 5.48895 6.004 7.52795 5.887L8.05495 5.857C8.63495 5.823 8.92395 5.807 9.17695 5.672C9.42895 5.537 9.61594 5.3 9.98994 4.824L10.3299 4.392C11.6459 2.719 12.3039 1.883 13.0599 2.012C13.8159 2.141 14.1699 3.149 14.8769 5.166" fill="#FFEA00"/>
                        </svg>`;
    }
    return element; 
}
const testimonialCards = (obj) => {
    return `<div class="testimonial-card">
                    <div class="rating">
                        ${testimonialStars(obj.star)}
                    </div>
                    <div class="testimonial-content">
                        ${obj.description}
                    </div>
                    <div class="testimonial-author">
                        <div class="author-avatar">
                            <img src="./assets/img/${obj.image}" alt="Player Avatar">
                        </div>
                        <div class="author-info">
                            <h4>${obj.name}</h4>
                            <p>${obj.date}</p>
                        </div>
                    </div>
                </div>`;
            
}

const testimonialBox = document.querySelector('.testimonial-review-cards'); 

let element = reviews
    .filter(item => item.type.toUpperCase() === "PLAYSTORE")
    .map(item => testimonialCards(item))
    .join('');
testimonialBox.innerHTML = element;


// Create floating bricks in background
const container = document.getElementById('bricks-container');
const colors = ['rgba(108, 92, 231, 0.1)', 'rgba(162, 155, 254, 0.1)', 'rgba(253, 121, 168, 0.1)'];

for (let i = 0; i < 30; i++) {
    const brick = document.createElement('div');
    brick.classList.add('brick');
    
    const size = Math.random() * 60 + 40;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const delay = Math.random() * 5;
    const duration = Math.random() * 10 + 10;
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    brick.style.width = `${size}px`;
    brick.style.height = `${size/2}px`;
    brick.style.left = `${posX}%`;
    brick.style.top = `${posY}%`;
    brick.style.animationDelay = `${delay}s`;
    brick.style.animationDuration = `${duration}s`;
    brick.style.backgroundColor = color;
    
    container.appendChild(brick);
}

// Initialize Owl Carousels
$(document).ready(function(){
    // Features Carousel
    $('.features-section .owl-carousel').owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 4000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1
            },
            850: {
                items: 2
            },
            1300: {
                items: 3
            }
        }
    });
    
    // Testimonials Carousel
    $('.testimonials-section .owl-carousel').owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1
            },
            850: {
                items: 2
            },
            1300: {
                items: 3
            }
        }
    });
    
    // Screenshots Carousel
    $('.screenshots-section .owl-carousel').owlCarousel({
        loop: true,
        margin: 50,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1
            },
            850: {
                items: 2
            },
            1300: {
                items: 3
            }
        }
    });
});

// Smooth scrolling for navigation links
const menulist = document.querySelectorAll('header ul li a'); 
menulist.forEach(item => item.addEventListener('click', function(e) {
    e.preventDefault(); 
    let id = item.dataset.id; 
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}))

const herobtns = document.querySelectorAll('.hero-btns a'); 
herobtns.forEach(item => item.addEventListener('click', function(e) {
    e.preventDefault(); 
    let id = item.dataset.id; 
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}))

const play = document.querySelector('button.play'); 
play.addEventListener('click', function() {
    let id = this.dataset.id; 
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
})




const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('header ul');
hamburger.addEventListener('click', function() {
    let first  = this.firstElementChild; 
    let last   = this.lastElementChild; 
    let middle = this.firstElementChild.nextElementSibling; 

    first.classList.toggle('active')
    last.classList.toggle('active')
    middle.classList.toggle('active')
    menu.classList.toggle('active')
})

const btnplayapps = document.querySelectorAll('.btnplayapp button'); 
const btnplayappsactive = document.querySelector('.btnplayapp button.active'); 
let temp = btnplayappsactive; 
btnplayapps.forEach(item => item.addEventListener('click', function() {
    if(temp) temp.classList.remove('active'); 
    this.classList.add('active');


    const selectedType = this.innerText.toUpperCase();
    let element = reviews
        .filter(item => item.type.toUpperCase() === selectedType)
        .map(item => testimonialCards(item))
        .join('');
    testimonialBox.innerHTML = element;

    const carousel = $('.testimonials-section .owl-carousel');
    carousel.trigger('destroy.owl.carousel');
    carousel.find('.owl-stage-outer').children().unwrap(); // Remove owl-stage wrapper
    carousel.removeClass("owl-center owl-loaded owl-text-select-on");

    // Re-initialize Owl Carousel
    carousel.owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1
            },
            850: {
                items: 2
            },
            1300: {
                items: 3
            }
        }
    });


    temp = item;
}))

