
let slideIndex = 0
const slides = document.querySelectorAll(".slide")


function startSileShow() {{
    createDots(slides.length);  
    setInterval(showSlide, 3000); 
}}

function createDots(num) {
    let container = document.querySelector(".dots-container")
    for(let i = 0; i<num; i++) {
        let dot = document.createElement('div')
        dot.classList.add('dot')
        dot.id = 'dot' + i
        container.appendChild(dot)
        dot.addEventListener('click', () => {
            let dots = container.querySelectorAll(".dot")
            dots.forEach(o => o.classList.remove('active'))
            slideIndex = i
            dot.classList.add('active')
            showSlide()
        })
    }
}

function showSlide() {
    let dots = document.querySelectorAll(".dot")
    if (slideIndex >= slides.length) {
        slideIndex = 0
    }
    slides.forEach(slide => slide.style.display = 'none')
    slides[slideIndex].style.display = 'block'
    dots.forEach(o => o.classList.remove('active'))
    dots[slideIndex].classList.add('active')
    slideIndex ++
}



