function initUpdateBill() {
    createStructure('updateDataTable')

    let mhd = document.querySelector('.information #id')
    let sender = document.querySelector('.information #sender')
    let receiver = document.querySelector('.information #receiver')
    let detail = document.querySelector('.information #detail')
    let message = document.querySelector('.information #message')
    let datetime = document.querySelector('.information #datetime')
    let total = document.querySelector('.information #total')
    let billStatus = document.querySelector('.information #status')

    let btnBack = document.querySelector('.btnBack')
    let btnUpdate = document.querySelector('.btnUpdate')


    btnBack.removeEventListener('click', Back)
    btnUpdate.removeEventListener('click', Add)
    btnUpdate.removeEventListener('click', Update)

    btnBack.addEventListener('click', Back)

    mhd.value = JSON.parse(localStorage.getItem('billUpdate')).id
    btnUpdate.innerHTML = 'SỬA'
    btnUpdate.addEventListener('click', Update)
    hello.innerHTML = 'SỬA THÔNG TIN ĐƠN HÀNG'
    showBillUpdate()
    
    function Back() {
        setDisplay(0, initShowBills)
        hello.innerHTML = 'DANH SÁCH HÓA ĐƠN'
    }
    function Add() {
        let id = mhd.value
        let sender = readTextToObject(sender.value)
        let receiver = readTextToObject(receiver.value)
        let details = []
        let message = message.value
        let datetime = new Date().toLocaleString('vi-VN')
        let vat = '8%'
        let total = total.value
        let _status = billStatus.value

        detail.value.split('\n').forEach(i => {
            let key_value =i.split(':')
            let obj = {[key_value[0] + '']:key_value[1]}
            details.push(obj)
        })
        
        let bill = {
            id: id,
            datetime: datetime,
            message: message,
            total: total,
            vat: vat,
            status: _status +'',
            details: details,
            sender: sender,
            receiver: receiver
        }

        if (checkInput()) {
            addBill(bill)
            setDisplay(0, initShowBills)
        }
    }
    function Update() {
        
        let id = mhd.value
        let _sender = readTextToObject(sender.value)
        let _receiver = readTextToObject(receiver.value)
        let _detail = readTextToArrayObject(detail.value)
        let _message = message.value
        let _datetime = datetime.value
        let vat = '8%'
        let _total = total.value
        let _status = billStatus.value
        console.log(billStatus.value)
        let bill = {
            id: id,
            datetime: _datetime,
            message: _message,
            total: _total,
            vat: vat,
            status: _status,
            details: _detail,
            sender: _sender,
            receiver: _receiver
        }

        if (checkInput()) {
            updateBill(bill)
            setDisplay(0, initShowBills)
        }
    }
    function showBillUpdate() {
        let bill = JSON.parse(localStorage.getItem('billUpdate')) || []
        mhd.value = bill.id
        sender.value = readObjectToText(bill.sender)
        receiver.value = readObjectToText(bill.receiver)
        detail.value = readArrayObject(bill.details)
        message.value = bill.message
        datetime.value = bill.datetime
        total.value = bill.total.toLocaleString('vi-VN')
        billStatus.value = bill.status
        console.log('iudshgods' +billStatus.value)
        
    }
    function checkInput() {
        if (sender.value == '') {
            alert('TÊN SẢN PHẨM KHÔNG ĐƯỢC ĐỂ TRỐNG !')
            return false
        }
        if (receiver.value == '') {
            alert('GIÁ BÁN SẢN PHẨM KHÔNG ĐƯỢC ĐỂ TRỐNG !')
            return false
        }
        if (detail.value == '') {
            alert('ẢNH SẢN PHẨM KHÔNG ĐƯỢC ĐỂ TRỐNG !')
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
        str+= ','
        })
        
        return str
    }
    function readObjectToText(data) {
        let str = ''
        console.log('data: ' + data)
        Object.keys(data).forEach(k => {
            str += k + ' : ' + data[k] + '\n'
        })
        return str
    }
    function readTextToObject(text) {
        let data = text.split('\n')
        let obj = {}
        data.forEach(i => {
            let key_value = i.split(':')
            obj[key_value[0] +'']=key_value[1]
        })
        return obj
    }
    function readTextToArrayObject(text) {
        let data = text.split(',').filter(o => o != "")
        let arr = []
        console.log(data)
        data.forEach(o => {
            let obj = {}
            o.split('\n').forEach(i => {
                let key_value = i.split(':')
                obj[key_value[0] +'']=key_value[1]
            })
            arr.push(obj)
        })
        return arr
    }
    function createID() {
        let data = (JSON.parse(localStorage.getItem('bills')) || [])
        console.log(data[data.length -1])
        return parseInt(data[data.length -1].id) + 1
    }
    function updateBill(bill) {
        let data = JSON.parse(localStorage.getItem('bills')) || []
        data.forEach(i => {
            if (i.id == bill.id) {
                Object.assign(i, bill)
                }
            }
        )
        localStorage.setItem('bills', JSON.stringify(data))
    }
    function addBill(bill) {
        let data = JSON.parse(localStorage.getItem('bills')) || []
        data.push(bill)
        localStorage.setItem('bills', JSON.stringify(data))
    }
    function createStructure(ele_id) {
        let ele_container = document.getElementById(ele_id)
        ele_container.innerHTML =`
        <div class="buttons">
                    <div class="btnBack">TRỞ LẠI</div>
                    <div class="btnUpdate">THÊM</div>
                </div>
                <div class="information">
                    <div class="title">THÔNG TIN ĐƠN HÀNG</div>
                    <div class="key-value">
                        <label for="id">Mã đơn hàng</label>
                        <input type="text" id="id" disabled>
                    </div>
                    <div class="key-value">
                        <label for="sender">Thông tin người gửi</label>
                        <textarea id="sender" rows="4"></textarea>
                    </div>
                    <div class="key-value">
                        <label for="receiver">Thông tin người nhận</label>
                        <textarea id="receiver" rows="4"></textarea>
                    </div>
                    <div class="key-value">
                        <label for="detail">Chi tiết đơn hàng</label>
                        <textarea name="baogom" id="detail" rows="4" disabled></textarea>
                    </div>
                    <div class="key-value">
                        <label for="status">Trạng thái</label>
                        <select name="" id="status">
                            <option value="0">Chờ xác nhận</option>
                            <option value="1">Đã giao</option>
                            <option value="2">Bị hủy bỏ</option>
                        </select>
                    </div>
                    <div class="key-value">
                        <label for="message">Lời nhắn</label>
                        <input type="text" id="message">
                    </div>
                    <div class="key-value">
                        <label for="vat">VAT</label>
                        <input type="text" id="vat" value="8%" disabled>
                    </div>
                    <div class="key-value">
                        <label for="total">Tổng tiền</label>
                        <input type="text" id="total" disabled>
                    </div>
                    <div class="key-value">
                        <label for="datetine">Ngày tạo hóa đơn</label>
                        <input type="text" id="datetime" disabled>
                    </div>
                </div>
        `
    }
}