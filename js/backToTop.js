

function initBackToTop() {
    document.querySelector('.backToTop').addEventListener('click',() => scrollToTop())
    window.addEventListener('scroll', activeBackToTop)
}

function scrollToTop() {
    window.scrollTo({
        top:0,
        behavior: "smooth"
    })
}

function activeBackToTop() {
    const backToTop= document.querySelector(".backToTop")
    backToTop.classList.toggle('active', window.scrollY > 500)
}