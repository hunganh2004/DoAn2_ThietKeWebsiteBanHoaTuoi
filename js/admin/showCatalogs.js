function initShowCatalogs() {
    let currentPage = 0
    let btnNext = document.querySelector('.next')
    let btnPrev = document.querySelector('.prev')
    let lbCurrentPage = document.querySelector('.pageNumber')
    let btnAdd = document.querySelector('.btnAdd')
    hello.innerHTML = 'DANH SÁCH DANH MỤC'

    lbCurrentPage.innerHTML = currentPage + 1
    loadDataPagination(getCatalog(), currentPage, pageSize, '#tbl')

    console.log("a")

    btnNext.addEventListener('click', Next)
    btnPrev.addEventListener('click', Prev)
    btnAdd.addEventListener('click', Add)
    addEventUpdateDel()
    setOption()
    function setOption() {
        let select = document.getElementById('select-attribute')
        let find = document.getElementById('find')
        select.innerHTML = `
            <option value="id">Mã danh mục</option>
            <option value="name">Tên danh mục</option>
        `
        find.onchange = ()=> findCatalogs(find.value, select.value)
    }
    function findCatalogs(str_input, ten_thuoc_tinh) {
        let data = getCatalog()
        
        if (ten_thuoc_tinh == 'id') {
            data = data.filter( i => i.id.toLowerCase().includes(str_input.toLowerCase()))
        }
        if (ten_thuoc_tinh == 'name') {
            data = data.filter( i => i.name.toLowerCase().includes(str_input.toLowerCase()))
        }
        loadDataPagination(data, currentPage, pageSize, '#tbl')
        addEventUpdateDel()
    }
    function addEventUpdateDel() {
        let listBtnUpdate = document.querySelectorAll('td.update')
        let listBtnDel = document.querySelectorAll('td.del')
        let btnDelList = document.querySelector('.btnDelList')
        let listDel = document.querySelectorAll('td.cb')
        let listCB = document.querySelectorAll('.cb>input')
        listBtnUpdate.forEach(b => b.addEventListener('click', ()=> Update(b)))
        listBtnDel.forEach(b=>b.addEventListener('click',()=> Del(b)))
        listCB[0].addEventListener('change', () => {
            if (listCB[0].checked) {
                listCB.forEach(i => i.checked = true)
            }
            else {
                listCB.forEach(i => i.checked = false)
            }
        })
        btnDelList.addEventListener('click', () => {
            console.log(listDel)
            listDel.forEach(td => {
                if (td.querySelector('input').checked) {
                    Del(td)
                }
            })
        })
    }
    function Del(e) {
        let tr = e.closest('tr')
        let id = tr.querySelector('.idsp').textContent
        let catalog = getCatalog().find(i => i.id == id+'')
        let newCatalogs = getCatalog().filter(i => i.id != id+'')
        let newData = getCatalog()
        newData = newCatalogs
        localStorage.setItem('catalogDel', JSON.stringify(catalog))
        localStorage.setItem('catalogs', JSON.stringify(newData))
        loadDataPagination(getCatalog(), currentPage, pageSize, '#tbl')
        addEventUpdateDel()
    }
    function Update(e) {
        let tr = e.closest('tr')
        let id = tr.querySelector('.idsp').textContent
        let catalog = getCatalog().find(i => i.id == id+'')
        localStorage.setItem('catalogUpdate', JSON.stringify(catalog))
        setDisplay(1, () =>initUpdateCatalogs(1))
    }
    function Add() {
        setDisplay(1, () =>initUpdateCatalogs(0))
    }
    function Next() {
        currentPage++
        if (currentPage >= setPageNumber(getProducts().products.length, pageSize)) {
        currentPage--
        }
        lbCurrentPage.innerHTML = currentPage + 1
        loadDataPagination(getProducts().products, currentPage, pageSize, '#tbl')
        addEventUpdateDel()
    }
    function Prev() {
        currentPage--
        if (currentPage <0) {
        currentPage = 0
        }
        lbCurrentPage.innerHTML = currentPage + 1
        loadDataPagination(getProducts().products, currentPage, pageSize, '#tbl')
        addEventUpdateDel()
    }
    function loadDataPagination(data, currentPage, pageSize, selector_string) {
        let tb = document.querySelector(selector_string)
        let start = currentPage*pageSize
        let end = start + pageSize
        tb.innerHTML = ''
        tb.innerHTML=`
        <tr>
            <th class="cb"><input type="checkbox" name="" id=""></th>
            <th>ID</th>
            <th>Tên</th>
            <th>Đường dẫn</th>
            <th>Bao gồm</th>
            <th>Sửa</th>
            <th>Xóa</th>
        </tr>
        `
        data.slice(start, end).forEach(x=> {
        let tr = document.createElement('tr') 
        tr.innerHTML = `
        <td class="cb"><input type="checkbox" name="" id=""></td>
        <td class="idsp">${x.id}</td>
        <td>${x.name}</td>
        <td>${x.url}</td>
        <td>${readCatalogLevel2(x.level2)}</td>
        <td class="update">📝</td>
        <td class="del">🗑️</td>
        `
        tb.appendChild(tr)
    })
    }
    function getCatalog() {
        return JSON.parse(localStorage.getItem('catalogs')) || []
    }
    function setPageNumber(dataSize, pageSize) {
        return Math.ceil(dataSize/pageSize)
    }
    function readCatalogLevel2(data) {
        let result = ''
        // data = data.filter(c => c != "")
        if (data) {
            data.forEach(i => {
                result += i.name + ' : ' + i.url + '<br>'
            })
        }
        return result
    }
}