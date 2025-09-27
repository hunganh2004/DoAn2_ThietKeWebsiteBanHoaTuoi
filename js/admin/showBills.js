
function initShowBills() {
    let currentPage = 0
    let btnNext = document.querySelector('.next')
    let btnPrev = document.querySelector('.prev')
    let lbCurrentPage = document.querySelector('.pageNumber')
    let btnAdd = document.querySelector('.btnAdd')
    hello.innerHTML = 'DANH SÁCH ĐƠN HÀNG'
    
    lbCurrentPage.innerHTML = currentPage + 1
    loadDataPagination(getBills(), currentPage, pageSize, '#tbl')
    
    btnNext.addEventListener('click', Next)
    btnPrev.addEventListener('click', Prev)
    btnAdd.style.display = 'none'
    addEventUpdateDel()
    setOption()

    
    function setOption() {
        let select = document.getElementById('select-attribute')
        let find = document.getElementById('find')
        select.innerHTML = `
            <option value="id">Mã hóa đơn</option>
            <option value="tensp">Tên sản phẩm</option>
            <option value="ngayban">Ngày bán</option>
            <option value="giaban">Tổng giá</option>
            <option value="trangthai">Trạng thái</option>
        `
        find.onchange = ()=> findProducts(find.value, select.value)
    }
    function findProducts(str_input, ten_thuoc_tinh) {
        let data = getBills()
        
        if (ten_thuoc_tinh == 'id') {
            data = data.filter( i => String(i.id).toLowerCase().includes(str_input.toLowerCase()))
        }
        if (ten_thuoc_tinh == 'tensp') {
            data = data.filter( i => i.tensp.toLowerCase().includes(str_input.toLowerCase()))
        }
        if (ten_thuoc_tinh == 'ngayban') {
            data = data.filter( i => i.datetime.toLowerCase().includes(str_input.toLowerCase()))
        }
        if (ten_thuoc_tinh == 'giaban') {
            data = data.filter( i => String(i.total).toLowerCase().includes(str_input.toLowerCase()))
        }
        if (ten_thuoc_tinh == 'trangthai') {
            if ("chờ xác nhận".includes(str_input.toLowerCase())) {
                data = data.filter( i => i.status == "0")
            }
            if ("đã giao".includes(str_input.toLowerCase())) {
                data = data.filter( i => i.status == "1")
            }
            if ("bị hủy bỏ".includes(str_input.toLowerCase())) {
                data = data.filter( i => i.status == "2")
            }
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
        let id = tr.querySelector('.idhd').textContent
        let bill = getBills().find(i => i.id == id+'')
        let newBills = getBills().filter(i => i.id != id+'')
        let newData = getBills()
        newData = newBills
        localStorage.setItem('billDel', JSON.stringify(bill))
        localStorage.setItem('bills', JSON.stringify(newData))
        loadDataPagination(getBills(), currentPage, pageSize, '#tbl')
        addEventUpdateDel()
    }
    function Update(e) {
        let tr = e.closest('tr')
        let id = tr.querySelector('.idhd').textContent
        let bill = getBills().find(i => i.id == id+'')
        localStorage.setItem('billUpdate', JSON.stringify(bill))
        setDisplay(1, () =>initUpdateBill(1))
    }
    // function Add() {
    //     setDisplay(1, () =>initUpdateBill(0))
    // }
    function Next() {
        currentPage++
        if (currentPage >= setPageNumber(getBills().length, pageSize)) {
        currentPage--
        }
        lbCurrentPage.innerHTML = currentPage + 1
        loadDataPagination(getBills(), currentPage, pageSize, '#tbl')
        addEventUpdateDel()
    }
    function Prev() {
        currentPage--
        if (currentPage <0) {
        currentPage = 0
        }
        lbCurrentPage.innerHTML = currentPage + 1
        loadDataPagination(getBills(), currentPage, pageSize, '#tbl')
        addEventUpdateDel()
    }
    
    function setPageNumber(dataSize, pageSize) {
        return Math.ceil(dataSize/pageSize)
    }
    function getBills() {
        return JSON.parse(localStorage.getItem('bills')) || []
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
            <th>Thông tin ngời mua</th>
            <th>Thông tin người nhận</th>
            <th>Lời nhắn</th>
            <th>Chi tiết đơn hàng</th>
            <th>Tổng giá</th>
            <th>Thời gian</th>
            <th>Trạng thái</th>
            <th>Sửa</th>
            <th>Xóa</th>
        </tr>
        `
        data.slice(start, end).forEach(x=> {
        let tr = document.createElement('tr') 
        tr.innerHTML = `
            <td class="cb"><input type="checkbox" name="" id=""></td>
            <td class="idhd">${x.id}</td>
            <td>${readObject(x.sender)}</td>
            <td>${readObject(x.receiver)}</td>
            <td>${x.message || ''}</td>
            <td>${readArrayObject(x.details)}</td>
            <td>${formatStr(x.total || '')}</td>
            <td>${x.datetime}</td>
            <td>${readStatus(x.status)}</td>
            <td class="update">📝</td>
            <td class="del">🗑️</td>
            `
            tb.appendChild(tr)
            }
        )
    }
    function readObject(object) {
        let str = ''
        Object.keys(object).forEach(i => {
            str+= i + ': ' + object[i] +'<br>'
        })
        return str
    }
    function readArrayObject(data) {
        let str = ''
        data.forEach(i => {
        Object.keys(i).forEach(k => {
            str += k + ' : ' + i[k] + '<br>'
        })
        str += '<hr>'
        })
        return str
    }
    function formatStr(num) {
        return num.toLocaleString('vi-VN')
    }
    function readStatus(status) {
        switch(parseInt(status)) {
            case 1: return "Đã giao"
            case 2: return "Bị hủy bỏ"
            default: return"Chờ xác nhận"
        }
    }
}



