// ===== TYPING ANIMATION =====

const words = ["Web Developer", "Graphic Designer", "Visual Creator"];
let wi = 0;
let ci = 0;
let deleting = false;
const el = document.querySelector(".typing");

function type(){
    const word = words[wi];
    if(!deleting){
        el.textContent = word.slice(0, ++ci);
        if(ci === word.length){
            deleting = true;
            setTimeout(type, 1500);
            return;
        }
    } else {
        el.textContent = word.slice(0, --ci);
        if(ci === 0){
            deleting = false;
            wi = (wi + 1) % words.length;
        }
    }
    setTimeout(type, deleting ? 60 : 100);
}

type();


// ===== SKILL BAR ANIMATION =====

const fills = document.querySelectorAll(".fill");

const observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting){
            entry.target.style.width = entry.target.dataset.w + "%";
        }
    });
}, { threshold: 0.4 });

fills.forEach(function(fill){
    observer.observe(fill);
});


// ===== CARD FADE IN ON SCROLL =====

const cards = document.querySelectorAll(".skill-card, .soft-card, .about-box");

cards.forEach(function(card){
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
});

const cardObserver = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting){
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.15 });

cards.forEach(function(card){
    cardObserver.observe(card);
});
