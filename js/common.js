// chuỗi 1.000.000 --> số 1000000
function formatInt(str) {
    str += ''
    return parseInt(str.replace(/[\.,]/g, ""), 10)
}

// Hiển thị 1000000 --> 1.000.000
function formatStr(num) {
    return num.toLocaleString('vi-VN')
}

function setLink(status, src) {
    switch (status) {
        case 0: window.location.assign(src)
            break
        case 1: window.location.replace(src)
            break
        default: window.location.reload()
            break
    }
}

function getPathName() {
    return  window.location.pathname
}


function getDataFromLocalStorage(key_name) {
    return JSON.parse(localStorage.getItem(key_name)) || []
}

function setDataFromLocalStorage(key_name, data) {
    if (data == null) {
        localStorage.setItem(key_name, JSON.stringify([]))
        console.log('dữ liệu cho key_name ' + key_name + ' là null !')
    }
    localStorage.setItem(key_name, JSON.stringify(data))
}

async function appendHTMLFromFile(selector, filename) {
    try {
        const respone = await fetch(filename)
        const data = await respone.text()
        document.querySelector(selector).innerHTML += data
        console.log('Tải dữ liệu html cho ' + selector + ' thành công !')
    }
    catch(err) {
        console.log('Tải dữ liệu html cho ' + selector + ' thất bại !' + err)
    }
}

async function loadHTMLFromFile(selector, filename) {
    try {
        const respone = await fetch(filename,{ cache:'no-store'})
        const data = await respone.text()
        document.querySelector(selector).innerHTML = data
        console.log('Tải dữ liệu html cho ' + selector + ' thành công !')
    }
    catch(err) {
        console.log('Tải dữ liệu html cho ' + selector + ' thất bại !' + err)
    }
}

async function pushDataLocalStorageFromFile(filename, key_name) {
    try {
        const respone = await fetch(filename)
        const data = await respone.json()
        localStorage.setItem(key_name, JSON.stringify(data))
        console.log('Tải dữ liệu cho ' + key_name + ' lên LocalStorage thành công!')
    }
    catch (err) {
        console.log('Tải dữ liệu cho ' + key_name + ' lên LocalStorage thất bại 1' + err)
    }
}

