function initUpdateProduct(status) {
    createStructure('updateDataTable')

    let msp = document.querySelector('.information #id')
    
    let tensp = document.querySelector('.information #tensp')
    let loaisp = document.querySelector('.information #loaisp')
    let giaban = document.querySelector('.information #giaban')
    let anhsp = document.querySelector('.information #anhsp')
    let mota = document.querySelector('.information #mota')
    let baogom = document.querySelector('.information #baogom')
    
    let btnBack = document.querySelector('.btnBack')
    let btnUpdate = document.querySelector('.btnUpdate')

    btnBack.removeEventListener('click', Back)
    btnUpdate.removeEventListener('click', Add)
    btnUpdate.removeEventListener('click', Update)

    btnBack.addEventListener('click', Back)
    if (status == 1) {
        msp.value = JSON.parse(localStorage.getItem('productUpdate')).id
        btnUpdate.innerHTML = 'SỬA'
        btnUpdate.addEventListener('click', Update)
        hello.innerHTML = 'SỬA THÔNG TIN SẢN PHẨM'
        showProductUpdate()
    }
    else {
        msp.value = createID()
        btnUpdate.addEventListener('click', Add)
        hello.innerHTML = 'THÊM SẢN PHẨM MỚI'
    }
    console.log(tensp.value)

    function Back() {
        setDisplay(0,initShowProducts)
        hello.innerHTML = 'DANH SÁCH SẢN PHẨM'
    }
    function Add() {
        let id = msp.value
        let name = tensp.value
        let img_src = anhsp.value
        let category = loaisp.value
        let description = mota.value
        let price = giaban.value
        let include = []

        baogom.value.split('\n').forEach(i => {
            let key_value =i.split(':')
            let obj = {[key_value[0] + '']:key_value[1]}
            console.log(obj)
            include.push(obj)
        })
        let product = {
            id:id,
            tensp: name,
            loaisp: category,
            giaban: price.toLocaleString('vi-VN'),
            anhsp: img_src,
            mota: description,
            baogom: include
        }
        if (checkInput()) {
            addProduct(product)
            setDisplay(0, initShowProducts)
        }

    }
    function Update() {
        let id = msp.value
        let name = tensp.value
        let img_src = anhsp.value
        let category = loaisp.value
        let description = mota.value
        let price = giaban.value
        let include = []

        baogom.value.split('\n').forEach(i => {
            let key_value =i.split(':')
            let obj = {[key_value[0] + '']:key_value[1]}
            include.push(obj)
        })

        let product = {
            id:id,
            tensp: name,
            loaisp: category,
            giaban: price.toLocaleString('vi-VN'),
            anhsp: img_src,
            mota: description,
            baogom: include
        }
        if (checkInput()) {
            console.log(product)
            updateProduct(product)
            setDisplay(0, initShowProducts)
        }
    }
    function showProductUpdate() {
        let product = JSON.parse(localStorage.getItem('productUpdate')) || []
        msp.value = product.id
        tensp.value = product.tensp,
        loaisp.value = product.loaisp,
        giaban.value = product.giaban,
        anhsp.value = product.anhsp,
        mota.value = product.mota,
        baogom.value = readArrayObject(product.baogom)
    }
    function checkInput() {
        if (tensp.value == '') {
            alert('TÊN SẢN PHẨM KHÔNG ĐƯỢC ĐỂ TRỐNG !')
            return false
        }
        if (giaban.value == '') {
            alert('GIÁ BÁN SẢN PHẨM KHÔNG ĐƯỢC ĐỂ TRỐNG !')
            return false
        }
        if (anhsp.value == '') {
            alert('ẢNH SẢN PHẨM KHÔNG ĐƯỢC ĐỂ TRỐNG !')
            return false
        }
        if (baogom.value == '') {
            alert('CHI TIẾT SẢN PHẨM KHÔNG ĐƯỢC ĐỂ TRỐNG !')
            return false
        }
        return true
    }
    function readArrayObject(data) {
        let str = ''
        data.forEach(i => {
        Object.keys(i).forEach(k => {
            str += k + ' : ' + i[k] + '\n'
        })
        })
        return str
    }
    function createID() {
        let data = (JSON.parse(localStorage.getItem('products')).products || [])
        console.log(data[data.length -1])
        return parseInt(data[data.length -1].id) + 1
    }
    function updateProduct(product) {
        let data = JSON.parse(localStorage.getItem('products')) || []
        data.products.forEach(i => {
            if (i.id == product.id) {
                Object.assign(i, product)
                }
            }
        )
        localStorage.setItem('products', JSON.stringify(data))
    }
    function addProduct(product) {
        let data = JSON.parse(localStorage.getItem('products')) || []
        data.products.push(product)
        localStorage.setItem('products', JSON.stringify(data))
    }

    function createStructure(ele_id) {
        let ele_container = document.getElementById(ele_id)
        ele_container.innerHTML =`
        <div class="buttons">
            <div class="btnBack">TRỞ LẠI</div>
            <div class="btnUpdate">THÊM</div>
        </div>
        <div class="information">
            <div class="title">THÔNG TIN SẢN PHẨM</div>
            <div class="key-value">
                <label for="id">Mã sản phẩm</label>
                <input type="text" id="id" disabled>
            </div>
            <div class="key-value">
                <label for="tensp">Tên sản phẩm</label>
                <input type="text" id="tensp">
            </div>
            <div class="key-value">
                <label for="loaisp">Loại sản phẩm</label>
                <select name="" id="loaisp">
                    <option value="bó hoa">bó hoa</option>
                    <option value="giỏ hoa">giỏ hoa</option>
                    <option value="lẵng hoa">lẵng hoa</option>
                </select>
            </div>
            <div class="key-value">
                <label for="giaban">Giá bán</label>
                <input type="text" id="giaban">
            </div>
            <div class="key-value">
                <label for="anhsp">Ảnh sản phẩm</label>
                <input type="text" id="anhsp">
            </div>
            <div class="key-value">
                <label for="mota">Mô tả</label>
                <input type="text" id="mota">
            </div>
            <div class="key-value">
                <label for="baogom">Bao gồm các loại hoa</label>
                <textarea name="baogom" id="baogom" rows="5"></textarea>
            </div>
        </div>
        `
    }
}

