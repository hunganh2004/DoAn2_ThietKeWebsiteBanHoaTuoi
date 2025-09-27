const header_src = '../partials/header.html'
const footer_src = '../partials/footer.html'
const products_src = '../../json/product.json'
const bills_src = '../../json/bills.json'
const catalogs_src = '../../json/catalogs.json'
let count = 0

document.addEventListener('DOMContentLoaded', loadHTML)

async function loadHTML() {
    await loadHTMLFromFile(".header-placeholder", header_src)
    await loadHTMLFromFile(".footer-placeholder", footer_src)
    pushDataLocalStorageFromFile(products_src, 'products')
    pushDataLocalStorageFromFile(bills_src, 'bills')
    pushDataLocalStorageFromFile(catalogs_src, 'catalogs')
    loadDataCart('#quan', 'cart')
    initCatalog()
    switch (getPathName()) 
    {
        case '/views/layouts/homePage.html':
            initHomePage()
            addClickProductCard()
            startSileShow()
            break
        case '/views/layouts/productsPage.html':
            initProductsPage()
            addClickProductCard()
            break
        case '/views/layouts/productDetailPage.html':
            initProductDetailPage()
            addClickProductCard()
            break;
        case '/views/layouts/cartPage.html':
            initCartPage()
            break;
        case '/views/layouts/paymentPage.html':
            initPaymentPage()
            break;
        default: console.log('Đường dẫn sai !')
            break
    }
    initBackToTop()
}

function loadDataCart(selector, key_name) {
    try {
        const element = document.querySelector(selector);
        const data = getDataFromLocalStorage(key_name).length
        element.innerHTML = data
        console.log('Lấy số lượng giỏ hàng thành công !')
    }
    catch (err) {
        console.log('Lấy số lượng giỏ hàng thất bại !' + err)
    }
}

