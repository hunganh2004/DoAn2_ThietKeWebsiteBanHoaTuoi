

function initCartPage() {
    loadCart(getCart(), '.cart-container')
    loadOrder(getCart())

    let listBtnDel =  document.querySelectorAll('.del')
    let listBtnTang = document.querySelectorAll('.tang')
    let listBtnGiam = document.querySelectorAll('.giam')
    let btnOrder = document.querySelector('.btnOrder')
    
    listBtnDel.forEach(b => b.addEventListener('click', () => delCartItem(b)))
    
    listBtnTang.forEach(b => b.addEventListener('click', () => tangSoLuong(b)))
    
    listBtnGiam.forEach(b => b.addEventListener('click', ()=> giamSoLuong(b)))

    btnOrder.addEventListener('click', () => {
        if (getCart().length > 0) {
            setLink(0, './paymentPage.html')
        }
        else {
            alert('KHÔNG CÓ SẢN PHẨM NÀO TRONG GIỎ HÀNG !')
            return
        }
    })
}


function giamSoLuong(e) {
    let changeQuantity = e.closest('.changeQuantity')
    let infor = changeQuantity.closest('.infor') 
    let quan = changeQuantity.querySelector('.quan')
    let newQuan = parseInt(quan.innerHTML.trim()) - 1
    newQuan = newQuan < 1? 1:newQuan
    quan.innerHTML = newQuan
    changeQuan(getCart(), infor.querySelector('.id').innerHTML.trim(),quan.innerHTML)
    updateOrder(getCart())
    console.log('fiamr số lượng')
}

function tangSoLuong(e) {
    let changeQuantity = e.closest('.changeQuantity')
    let infor = changeQuantity.closest('.infor') 
    let quan = changeQuantity.querySelector('.quan')
    let newQuan = parseInt(quan.innerHTML.trim()) + 1
    quan.innerHTML = newQuan
    changeQuan(getCart(), infor.querySelector('.id').innerHTML.trim(),quan.innerHTML)
    updateOrder(getCart())
}

function delCartItem(e) {
    let infor = e.closest('.infor')
    let itemCart = infor.closest('.cart-item')
    delItemCartByID(getCart(), infor.querySelector('.id').innerHTML.trim())
    document.querySelector('.cart-container').removeChild(itemCart)
    updateOrder(getCart())
}


function changeQuan(data, id, num) {
    if (data.length == 0) {
        return
    }
    data.forEach(i => {
        if (i.id == id ) {
            i.soluong = num
        }
    })
    localStorage.setItem('cart', JSON.stringify(data))
}

function delItemCartByID(data, id) {
    if (data.length == 0) {
        return
    }
    let newData = []
    data.forEach(i => {
        if (i.id != id ) {
            newData.push(i)
        }
    })
    localStorage.setItem('cart', JSON.stringify(newData))
    document.getElementById('quan').innerHTML = newData.length
}

function loadCart(data, selector_string) {
    let container = document.querySelector(selector_string)
    container.innerHTML = ''
    data.forEach(i => {
        let cartItem = document.createElement('div')
        cartItem.classList.add('cart-item')
        cartItem.innerHTML = `
            <img src="${i.anhsp}" alt="">
                <div class="infor">
                    <div class="id">${i.id}</div>
                    <div class="tensp">${i.tensp}</div>
                    <div class="giaban">${i.giaban}<sup>đ</sup></div>
                    <div class="changeQuantity">
                        <div class="giam">↓</div>
                        <div class="quan">${i.soluong}</div>
                        <div class="tang">↑</div>
                    </div>
                    <div class="del">X</div>
                </div>
        `
        container.appendChild(cartItem)
    })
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
    return JSON.parse(localStorage.getItem('cart')) || []
}