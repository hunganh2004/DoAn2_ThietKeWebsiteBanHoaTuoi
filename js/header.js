function ActiveMenu(e) {
    let x = e.closest('.header-foot')
    let childs = x.querySelectorAll('.level1')
    let child0 = childs[0].classList
    let flag = false
    child0.forEach(i => {
        if (i == 'active') {
            flag = true
        }
    })
    if (flag) {
        childs.forEach(i=>i.classList.remove('active'))
    }
    else {
        childs.forEach(i=>i.classList.add('active'))
    }
}

function ActiveMenu2(e) {
    let childs = e.querySelectorAll('.level2')
    let child0Classlist = childs[0].classList
    let flag = false

    child0Classlist.forEach(i => {
        if (i == 'active') {
            flag = true
        }
    })

    if (flag) {
        childs.forEach(i => i.classList.remove('active'))
    }
    else {
        childs.forEach(i => i.classList.add('active'))
    }
}

function homePage(e) {
    window.location.href = '../view/HomePage.html'
}