

function initPaymentPage() {
    let btnForMe = document.getElementById('forMe')
    let btnDatHang = document.querySelector('.btnDatHang')

    loadOrder(getCart())

    btnForMe.addEventListener('change', senderIsreceiver)
    btnDatHang.addEventListener('click', getOrder)
}

function getOrder() {
    if (getCart().length == 0) {
        alert('KHÔNG CÓ SẢN PHẨM NÀO TRONG GIỎ HÀNG !')
        return
    }
    if (checkValueInput()) {
        if (confirm("Bạn có muốn đặt hàng không ?")) {
            creatBill(getCart())
            setDataFromLocalStorage('cart', [])
            alert('đặt hàng thành công !')
            setLink(0,'./homePage.html')
        }
    }
}

function senderIsreceiver() {
    if (forMe.checked) {
        document.getElementById('fullName2').value = document.getElementById('fullName1').value
        document.getElementById('phoneNumber2').value = document.getElementById('phoneNumber1').value
        document.getElementById('email2').value = document.getElementById('email1').value
        document.getElementById('address2').value = document.getElementById('address1').value
    }
}
function getMessage() {
    return document.querySelector('#message').value
}
function creatBill(data) {
    let bills = getDataFromLocalStorage('bills')
    let id = bills.length + 1;
    let sender = {
        ['Họ tên']: document.getElementById('fullName1').value,
        ['Số điện thoại']: value = document.getElementById('phoneNumber1').value,
        email: document.getElementById('email1').value,
        ['Địa chỉ']: document.getElementById('address1').value
    }
    let receiver = {
        ['Họ tên']: document.getElementById('fullName2').value,
        ['Số điện thoại']: value = document.getElementById('phoneNumber2').value,
        email: document.getElementById('email2').value,
        ['Địa chỉ']: document.getElementById('address2').value
    }
    let details = []
    let date = new Date().toLocaleString('vi-VN')
    let total = sumPrice(data)*(1+ 8/100)
    let message = getMessage()
    data.forEach(i => {
        details.push({
            id: i.id,
            ['số lượng']: i.soluong +'',
            ['gia bán']: i.giaban
        })
    })

    bills.push({
        id: id +'',
        sender: sender,
        receiver:receiver,
        details: details,
        datetime: date,
        message: message,
        total: total.toLocaleString('vi-VN'),
        vat: '8%',
        status: "0"
    })
    setDataFromLocalStorage('bills',bills)
}   

function checkValueInput() {
    if (document.getElementById('fullName1').value.trim() == '') {
        alert('HÃY HOÀN THIỆN ĐẦY ĐỦ THÔNG TIN !')
        return false
    }
    if (document.getElementById('phoneNumber1').value.trim() == '') {
        alert('HÃY HOÀN THIỆN ĐẦY ĐỦ THÔNG TIN !')
        return false
    }
    if (document.getElementById('email1').value.trim() == '') {
        alert('HÃY HOÀN THIỆN ĐẦY ĐỦ THÔNG TIN !')
        return false
    }
    if (document.getElementById('address1').value.trim() == '') {
        alert('HÃY HOÀN THIỆN ĐẦY ĐỦ THÔNG TIN !')
        return false
    }
    if (document.getElementById('fullName2').value.trim() == '') {
        alert('HÃY HOÀN THIỆN ĐẦY ĐỦ THÔNG TIN !')
        return false
    }
    if (document.getElementById('phoneNumber2').value.trim() == '') {
        alert('HÃY HOÀN THIỆN ĐẦY ĐỦ THÔNG TIN !')
        return false
    }
    if (document.getElementById('email2').value.trim() == '') {
        alert('HÃY HOÀN THIỆN ĐẦY ĐỦ THÔNG TIN !')
        return false
    }
    if (document.getElementById('address2').value.trim() == '') {
        alert('HÃY HOÀN THIỆN ĐẦY ĐỦ THÔNG TIN !')
        return false
    }
    return true
}

function loadOrder(data) {
    let orderContainer = document.querySelector('.order-container')
    let listProductUl = orderContainer.querySelector('.list-product>ul')
    data.forEach(i => {
        let item = document.createElement('li')
        item.innerHTML = `<div class="key">${i.tensp}</div><div class="value">${i.giaban}<sup>đ</sup></div>`
        listProductUl.appendChild(item)
    })
    updateOrder(data)

    let cartContainer = orderContainer.querySelector('.cart-container')
    cartContainer.innerHTML = ''
    data.forEach( i => {
        let cartItem = document.createElement('div')
        cartItem.classList.add('cart-item')
        cartItem.innerHTML = `
        <img src="${i.anhsp}" alt="">
        <div class="infor">
            <div class="tensp">${i.tensp}</div>
            <div class="soluong-giabn">${i.soluong} x ${i.giaban}<sup></sup></div>
        </div>
        `
        cartContainer.appendChild(cartItem)
    })
    
}

function updateOrder(data) {
    let sum = sumPrice(data)
    let vat = sum*8/100
    sum = sum + vat

    document.querySelector('.vat>.value').innerHTML = formatStr(vat) + '<sup>đ</sup>'
    document.querySelector('.sum>.value').innerHTML = formatStr(sum) + '<sup>đ</sup>'
}


function sumPrice(data) {
    let sum = 0
    data.forEach(i => {
        sum += formatInt(i.giaban)*formatInt(i.soluong)
    })
    return sum
}


function getCart() {
    return getDataFromLocalStorage('cart')
}

