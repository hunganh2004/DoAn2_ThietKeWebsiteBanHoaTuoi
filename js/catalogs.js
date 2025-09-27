function initCatalog() {
    let catalogContainer = document.querySelector('.header-placeholder .bottom>ul')
    let data = getDataFromLocalStorage('catalogs')


    catalogContainer.innerHTML = ''
    if (data) {
        data.forEach(c => {
            let level2 = c.level2
            let level2Container = document.createElement('ul')
            level2Container.type = 'none'
            let level1 = createCatalog(c.name, c.url)
            
            if (level2) {
                level2.forEach(c => {
                    level2Container.appendChild(createCatalog(c.name, c.url))
                })
                level1.appendChild(level2Container)
            }
            catalogContainer.appendChild(level1)
        })
    }

    function createCatalog(_name, _src) {
        let li = document.createElement('li')
        let a = document.createElement('a')

        a.innerHTML = _name
        a.href = _src
        li.appendChild(a)

        return li
    }
}