
const src_QLSP = './partials/QLSP.html'
const home = document.getElementById('home')
const showDataTable = document.getElementById('ShowDatatbale')
const updateDataTable = document.getElementById('updateDataTable')
const statistic = document.getElementById('statistic')
const hello = document.querySelector('.hello')

const container = document.querySelector('#statistic .right');
const chart = document.getElementById('chart')
chart.width = container.offsetWidth
chart.height = container.offsetHeight
const pageSize = 5

document.addEventListener('DOMContentLoaded',loadHTML_Admin)

function loadHTML_Admin() {
    initAdmin()
}
function initAdmin() {
    let btnShowMenu = document.querySelector('.showMenu')
    let backToHomePage = document.querySelector('.homePage')
    let menu1 = document.querySelectorAll('.menu>ul>li')
    let menu2 = document.querySelectorAll('.menu>ul>li>ul>li')
    setDisplay(2, initShowStatistic)
    btnShowMenu.addEventListener('click', ()=> {
        document.querySelector('.menu').classList.toggle('active')
    })
    backToHomePage.addEventListener('click', ()=> {
        window.location.href = '../../views/layouts/homePage.html'
    })
    menu1.forEach(i => i.addEventListener('click', () =>{
        let item = i.querySelector('ul')
        if (item) {
            item.style.display = item.style.display == 'block'? 'none':'block'
            item.style.fontWeight = 'normal'
        }
        
    }))
    menu2[0].addEventListener('click', ()=> {
        setDisplay(0,initShowProducts)
    })
    menu2[1].addEventListener('click', ()=> {
        setDisplay(1,initUpdateProduct)
    })
    menu2[2].addEventListener('click', ()=> {
        setDisplay(0,initShowBills)
    })
    menu2[3].addEventListener('click', () => {
        setDisplay(1, ()=> initUpdateBill(0))
    })
    menu2[4].addEventListener('click', ()=> {
        setDisplay(0,initShowCatalogs)
    })
    menu2[5].addEventListener('click', ()=> {
        setDisplay(1, ()=> initUpdateCatalogs(0))
    })
    menu1[menu1.length - 1].addEventListener('click', () => {
        setDisplay(2, initShowStatistic)
    })
}
function setDisplay(number, initDisplay) {
    home.style.display = 'none'
    showDataTable.style.display = 'none'
    updateDataTable.style.display = 'none'
    statistic.style.display = 'none'

    switch(number) {
        case 0: showDataTable.style.display = 'block' 
            initDisplay()
            break
        case 1: updateDataTable.style.display = 'block'
            initDisplay()
            break
        case 2: statistic.style.display = 'flex'
            initDisplay()
            break
        default: home.style.display = 'flex'
            // initDisplay()
            break
    }
}

