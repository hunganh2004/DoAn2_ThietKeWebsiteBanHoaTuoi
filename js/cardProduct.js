

function addClickProductCard() {
    let cardProduct = document.querySelectorAll('.card-product')
    cardProduct.forEach(c => c.addEventListener('click',() =>ChooseProduct(c)))
    cardProduct.forEach(c => c.style.cursor = 'pointer')
}

function ChooseProduct(e) {
    let masp = e.querySelector('.masp')
    let data = getDataFromLocalStorage('products')
    let item = null
    
    item = data.products.find(i => i.id == masp.innerHTML.match(/\d+/g))
    setDataFromLocalStorage('productDetail',item)
    
    console.log(masp.innerHTML)
    setLink(0, './productDetailPage.html')
}

