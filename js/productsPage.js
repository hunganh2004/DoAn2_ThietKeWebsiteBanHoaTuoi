



function initProductsPage() {
    let pageSize = 8
    let currentPage = 0
    let btnNext = document.querySelector('.next')
    let btnPrev = document.querySelector('.prev')
    let lbCurrentPage = document.querySelector('.pageNumber')
    let categories = document.querySelectorAll('.category')
    let categoryIndex = -1

    lbCurrentPage.innerHTML = currentPage + 1

    let products = getProducts(categoryIndex)
    loadDataPagination(products,currentPage,pageSize,'.product-container')

    for(let i = 0; i<categories.length; i++ ) {
        categories[i].addEventListener('click', () => {
            categoryIndex = categoryIndex == i ? -1: i
            products =getProducts(categoryIndex)
            loadDataPagination(products,currentPage,pageSize,'.product-container')
        })
        
    }
    btnPrev.addEventListener('click',()=>{
        currentPage--
        if (currentPage <0) {
            currentPage = 0
        }
        lbCurrentPage.innerHTML = currentPage + 1
        loadDataPagination(products,currentPage,pageSize,'.product-container')
    })
    btnNext.addEventListener('click', ()=> {
        currentPage++
        if (currentPage >= setPageNumber(products, pageSize)) {
            currentPage--
        }
        lbCurrentPage.innerHTML = currentPage + 1
        loadDataPagination(products,currentPage,pageSize,'.product-container')
    })
}

// function Prev(data) {
    
// }

// function Next(data) {
//     currentPage++
//     if (currentPage >= setPageNumber(data, pageSize)) {
//         currentPage--
//     }
//     lbCurrentPage.innerHTML = currentPage + 1
//     loadDataPagination(data,currentPage,pageSize,'.product-container')
// }

function setPageNumber(dataSize, pageSize) {
    return Math.ceil(dataSize/pageSize)
}

function loadDataPagination(data, currentPage, pageSize, selector_string) {
    let showProduct = document.querySelector(selector_string)
    let start = pageSize*currentPage
    let end = start + pageSize

    showProduct.innerHTML =  null
    data.slice(start, end).forEach(o => {
        let productCard = document.createElement('div')
        productCard.classList.add('card-product')
        productCard.innerHTML = `
            <img src="${o.anhsp}" alt="${o.tensp}">
            <h5 class="masp">ID: ${o.id}</h5>
            <h5 class="tensp">${o.tensp}</h5>
            <h5 class="loaisp">Loại SP: ${o.loaisp}</h5>
            <h5 class="giaban">${o.giaban}<sup>đ</sup></h5>
        `;
        
        productCard.addEventListener('click', ()=> ChooseProduct(productCard))
        
        showProduct.appendChild(productCard); 
    });
}

function loadData(data, selector_string) {
    let showProduct = document.querySelector(selector_string)
    console.log(showProduct)
    showProduct.innerHTML = ''  


    data.forEach(o => {
        let productCard = document.createElement('div')
        productCard.classList.add('card-product')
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

function getProducts(categoryIndex) {
    let data = getDataFromLocalStorage('products').products
    switch (categoryIndex) {
        case 0: return data.filter(o => o.loaisp == "bó hoa")
        case 1: return data.filter(o => o.loaisp == "giỏ hoa")
        case 2: return data.filter(o => o.loaisp == "lẵng hoa")
        default: return data
    }
}