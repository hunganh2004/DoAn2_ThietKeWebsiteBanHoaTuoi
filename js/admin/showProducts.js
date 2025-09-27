
function initShowProducts() {
    let currentPage = 0
    let btnNext = document.querySelector('.next')
    let btnPrev = document.querySelector('.prev')
    let lbCurrentPage = document.querySelector('.pageNumber')
    let btnAdd = document.querySelector('.btnAdd')
    hello.innerHTML = 'DANH SÁCH SẢN PHẨM'
    
    
    lbCurrentPage.innerHTML = currentPage + 1
    loadDataPagination(getProducts().products, currentPage, pageSize, '#tbl')
    
    btnNext.addEventListener('click', Next)
    btnPrev.addEventListener('click', Prev)
    btnAdd.addEventListener('click', Add)
    addEventUpdateDel()
    setOption()

    
    function setOption() {
        let select = document.getElementById('select-attribute')
        let find = document.getElementById('find')
        select.innerHTML = `
            <option value="id">Mã sản phẩm</option>
            <option value="tensp">Tên sản phẩm</option>
            <option value="loaisp">Loại sản phẩm</option>
            <option value="giaban">Giá sản phẩm</option>
        `
        find.onchange = ()=> findProducts(find.value, select.value)
    }
    function findProducts(str_input, ten_thuoc_tinh) {
        let data = getProducts().products
        
        if (ten_thuoc_tinh == 'id') {
            data = data.filter( i => i.id.toLowerCase().includes(str_input.toLowerCase()))
        }
        if (ten_thuoc_tinh == 'tensp') {
            data = data.filter( i => i.tensp.toLowerCase().includes(str_input.toLowerCase()))
        }
        if (ten_thuoc_tinh == 'loaisp') {
            data = data.filter( i => i.loaisp.toLowerCase().includes(str_input.toLowerCase()))
        }
        if (ten_thuoc_tinh == 'giaban') {
            data = data.filter( i => i.giaban.toLowerCase().includes(str_input.toLowerCase()))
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
        let product = getProducts().products.find(i => i.id == id+'')
        let newProducts = getProducts().products.filter(i => i.id != id+'')
        let newData = getProducts()
        newData.products = newProducts
        localStorage.setItem('productDel', JSON.stringify(product))
        localStorage.setItem('products', JSON.stringify(newData))
        loadDataPagination(getProducts().products, currentPage, pageSize, '#tbl')
        addEventUpdateDel()
        
    }
    function Update(e) {
        let tr = e.closest('tr')
        let id = tr.querySelector('.idsp').textContent
        let product = getProducts().products.find(i => i.id == id+'')
        localStorage.setItem('productUpdate', JSON.stringify(product))
        setDisplay(1, () =>initUpdateProduct(1))
    }
    function Add() {
        setDisplay(1, () =>initUpdateProduct(0))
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
    
    function setPageNumber(dataSize, pageSize) {
        return Math.ceil(dataSize/pageSize)
    }
    function getProducts() {
        return JSON.parse(localStorage.getItem('products')) || []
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
            <th>Ảnh</th>
            <th>Tên</th>
            <th>Loại</th>
            <th>Giá bán</th>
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
        <td><img src="${x.anhsp}" alt=""></td>
        <td>${x.tensp}</td>
        <td>${x.loaisp}</td>
        <td>${x.giaban}</td>
        <td>${readArrayObject(x.baogom)}</td>
        <td class="update">📝</td>
        <td class="del">🗑️</td>
        `
        tb.appendChild(tr)
    })
    }
    function readArrayObject(data) {
        let str = ''
        data.forEach(i => {
        Object.keys(i).forEach(k => {
            str += k + ' : ' + i[k] + '<br>'
        })
        })
        return str
    }
}
