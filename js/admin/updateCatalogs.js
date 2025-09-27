function initUpdateCatalogs(status) {
    createStructure('updateDataTable')

    let mdm = document.querySelector('.information #id')
    let tendm = document.querySelector('.information #tendm')
    let duongdan = document.querySelector('.information #_url')
    let level2 = document.querySelector('.information #level2')
    let btnBack = document.querySelector('.btnBack')
    let btnUpdate = document.querySelector('.btnUpdate')

    btnBack.removeEventListener('click', Back)
    btnUpdate.removeEventListener('click', Add)
    btnUpdate.removeEventListener('click', Update)

    btnBack.addEventListener('click', Back)
    if (status == 1) {
        mdm.value = JSON.parse(localStorage.getItem('catalogUpdate')).id
        btnUpdate.innerHTML = 'SỬA'
        btnUpdate.addEventListener('click', Update)
        hello.innerHTML = 'SỬA THÔNG TIN DANH MỤC'
        showCatalogUpdate()
    }
    else {
        mdm.value = createID()
        btnUpdate.addEventListener('click', Add)
        hello.innerHTML = 'THÊM DANH MỤC MỚI'
    }
    function Back() {
        setDisplay(0,initShowCatalogs)
        hello.innerHTML = 'DANH SÁCH DANH MỤC'
    }
    function Add() {
        let id = mdm.value
        let name = tendm.value
        let src = duongdan.value
        let include = []

        level2.value.split('\n').forEach(i => {
            let value =i.split(':')
            if (value[0].trim() != ''){
                let obj = {
                    name: value[0],
                    url: value[1]
                }
                include.push(obj)
            }
        })

        let catalog = {
            id:id,
            name: name,
            url: src,
            level2: include
        }
        if (checkInput()) {
            addCatalog(catalog)
            setDisplay(0, initShowCatalogs)
        }

    }
    function Update() {
        let id = mdm.value
        let name = tendm.value
        let src = duongdan.value
        let include = []

        level2.value.split('\n').forEach(i => {
            let value =i.split(':')
            if (value[0].trim() != ''){
                let obj = {
                    name: value[0],
                    url: value[1]
                }
                include.push(obj)
            }
        })

        let catalog = {
            id:id,
            name: name,
            url: src,
            level2: include
        }
        if (checkInput()) {
            updateCatalog(catalog)
            setDisplay(0, initShowCatalogs)
        }
    }
    function showCatalogUpdate() {
        let catalog = JSON.parse(localStorage.getItem('catalogUpdate')) || []
        mdm.value = catalog.id
        tendm.value = catalog.name
        duongdan.value = catalog.url
        level2.value = readCatalogLevel2(catalog.level2)
    }
    function checkInput() {
        if (tendm.value == '') {
            alert('TÊN DANH MỤC KHÔNG ĐƯỢC ĐỂ TRỐNG !')
            return false
        }
        return true
    }
    function updateCatalog(catalog) {
        let data = JSON.parse(localStorage.getItem('catalogs')) || []
        data.forEach(i => {
            if (i.id == catalog.id) {
                Object.assign(i, catalog)
                }
            }
        )
        localStorage.setItem('catalogs', JSON.stringify(data))
    }
    function addCatalog(catalog) {
        let data = JSON.parse(localStorage.getItem('catalogs')) || []
        data.push(catalog)
        localStorage.setItem('catalogs', JSON.stringify(data))
    }
    function createID() {
        let data = (JSON.parse(localStorage.getItem('catalogs')) || [])
        console.log(data[data.length -1])
        return parseInt(data[data.length -1].id) + 1
    }
    function createStructure(ele_id) {
        let ele_container = document.getElementById(ele_id)
        ele_container.innerHTML =`
        <div class="buttons">
            <div class="btnBack">TRỞ LẠI</div>
            <div class="btnUpdate">THÊM</div>
        </div>
        <div class="information">
            <div class="title">THÔNG TIN DANH MỤC</div>
            <div class="key-value">
                <label for="id">Mã danh mục</label>
                <input type="text" id="id" disabled>
            </div>
            <div class="key-value">
                <label for="tendm">Tên danh mục</label>
                <input type="text" id="tendm">
            </div>
            <div class="key-value">
                <label for="_url">Đường dẫn</label>
                <input type="text" id="_url">
            </div>
            <div class="key-value">
                <label for="level2">Bao gồm các danh mục con</label>
                <textarea name="level2" id="level2" rows="5"></textarea>
            </div>
        </div>
        `
    }
    function readCatalogLevel2(data) {
        let result = ''
        if (data) {
            data.forEach(i => {
                result += i.name + ' : ' + i.url + '\n'
            })
        }
        return result
    }
}