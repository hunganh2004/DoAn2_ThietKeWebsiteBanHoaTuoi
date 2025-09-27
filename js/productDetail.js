

function initProductDetailPage() {
    const products = JSON.parse(localStorage.getItem("products"))
    let bohoa = [], giohoa = [], langhoa = []
    let btnaddToCart = document.querySelector('.addToCart')
    let product = getDataFromLocalStorage('productDetail')
    let breadcrumTitle = document.querySelector(".breadcrums ul li:nth-last-child(1) a")
    let include = document.querySelector('.include ul')
    let btnBuyNow = document.querySelector('.buyNow')
    let btnMore = document.querySelector('.more')

    breadcrumTitle.innerHTML = product.tensp 
    document.getElementById('anhsp').src = product.anhsp
    document.querySelector('.tensp').innerHTML = product.loaisp + ' - ' + product.tensp + ' - ' + product.id
    document.querySelector('.giaban').innerHTML = product.giaban + '<sup>đ</sup>'
    document.querySelector('.des').innerHTML = product.mota

    product.baogom.forEach(i => {
        Object.keys(i).forEach( k => {
            let item = document.createElement('li')
            item.innerHTML = k + ' : ' + i[k]
            include.appendChild(item)
        })
    })

    if (findProductByID(getCart(), product.id)) {
        let addToCart = document.querySelector('.addToCart')
        addToCart.innerHTML = 'GIỎ HÀNG ĐÃ CÓ'
        addToCart.style.backgroundColor = 'rgb(69, 231, 104)'

    }


    products.products.forEach(o => {
        if (o.loaisp == "bó hoa" && o.id != product.id) {
            bohoa.push(o)
        }
        if (o.loaisp == "giỏ hoa" && o.id != product.id) {
            giohoa.push(o)
        }
        if (o.loaisp == "lãng hoa" && o.id != product.id) {
            langhoa.push(o)
        }
    })

    if (product.loaisp == "bó hoa") {
        loadData(bohoa.slice(0,5), ".product-container")
    }
    if (product.loaisp == "giỏ hoa") {
        loadData(giohoa.slice(0,5), ".product-container")
    } 
    if (product.loaisp == "lãng hoa") {
        loadData(langhoa.slice(0,5), ".product-container")
    }


    btnMore.addEventListener('click', ()=> setLink(0, './productsPage.html') )
    btnBuyNow.addEventListener('click', () => buyNow(product))
    btnaddToCart.addEventListener('click', (() => addToCart(product)))
}

function addToCart(product) {
    let btnaddToCart = document.querySelector('.addToCart')
    let data = getCart()
    let item = findProductByID(data, product.id)
    if (item != null) {
        alert('GIỎ HÀNG ĐÃ CÓ !')
    }
    else {
        data.push({
            id: product.id,
            tensp: product.tensp,
            loaisp: product.loaisp,
            giaban: product.giaban,
            anhsp: product.anhsp,
            mota: product.mota,
            baogom: product.baogom,
            soluong: 1
        })
        btnaddToCart.innerHTML = 'GIỎ HÀNG ĐÃ CÓ'
        btnaddToCart.style.backgroundColor = 'rgb(69, 231, 104)'
    }
    setDataFromLocalStorage('cart', data)
    document.getElementById('quan').innerHTML = data.length
}

function buyNow(product) {
    let data = getCart()
    let item = findProductByID(data, product.id)
    if (item != null) {
        data.forEach(x => {
            if (x.id == item.id) {
                x.soluong = parseInt(x.soluong) + 1
            }
        })
    }
    else {
        data.push({
            id: product.id,
            tensp: product.tensp,
            loaisp: product.loaisp,
            giaban: product.giaban,
            anhsp: product.anhsp,
            mota: product.mota,
            baogom: product.baogom,
            soluong: 1
        })
    }
    setDataFromLocalStorage('cart', data)
    setLink(0, './cartPage.html')
}

function findProductByID(data, id) {

    return data.find(i => i.id == id) || null
}

function getCart() {
    return getDataFromLocalStorage('cart')
}

function loadData(param, selector_string) {
    let showProduct = document.querySelector(selector_string);
    showProduct.innerHTML = '';
    param.forEach(o => {
        let productCard = document.createElement('div');
        productCard.classList.add('card-product');
        productCard.innerHTML = `
            <img src="${o.anhsp}" alt="${o.tensp}">
            <h5 class="masp">ID: ${o.id}</h5>
            <h5 class="tensp">${o.tensp}</h5>
            <h5 class="loaisp">Loại SP: ${o.loaisp}</h5>
            <h5 class="giaban">${o.giaban}<sup>đ</sup></h5>
        `;
        showProduct.appendChild(productCard);
    });
}