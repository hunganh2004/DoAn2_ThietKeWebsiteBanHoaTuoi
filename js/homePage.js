

function initHomePage() {{
    const products = JSON.parse(localStorage.getItem("products"))
    let bohoa = [], giohoa = [], langhoa = []

    products.products.forEach(o => {
        if (o.loaisp == "bó hoa") {
            bohoa.push(o)
        }
        if (o.loaisp == "giỏ hoa") {
            giohoa.push(o)
        }
        if (o.loaisp == "lẵng hoa") {
            langhoa.push(o)
        }
    })

    loadData(bohoa.slice(0,5), "section:nth-child(1)>.show-product")
    loadData(giohoa.slice(0,5), "section:nth-child(2)>.show-product")
    loadData(langhoa.slice(0,5 ), "section:nth-child(3)>.show-product")
}}

function loadData(param, selector_string) {
    let showProduct = document.querySelector(selector_string);
    console.log(showProduct)
    showProduct.innerHTML = '';  // Xóa nội dung cũ trước khi thêm mới

    // Lặp qua từng sản phẩm trong mảng param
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
        showProduct.appendChild(productCard); // Thêm sản phẩm vào container
    });
}