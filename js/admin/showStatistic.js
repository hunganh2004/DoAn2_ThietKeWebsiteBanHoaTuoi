


function initShowStatistic() {
    // console.log(container.offsetWidth + ' : ' + container.offsetHeight)
    let ctx = chart.getContext('2d')

    console.log('sagfjksadfg'+container.offsetHeight)
    let OX = chart.width - 45, Xo = 45
    let OY = chart.height - 45, Yo = 45
    // ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1)

    let fromDate = document.getElementById('from')
    let dataBills = JSON.parse(localStorage.getItem('bills')) || []

    let btnBillsQuantity = document.querySelector('.btnBillQuantity')
    let btnRevenue  = document.querySelector('.btnRevenue')

    btnBillsQuantity.style.backgroundColor = 'rgb(69, 231, 104)'
    fromDate.value = '2024-12-18'
    fromDate.addEventListener('change',initChart)

    btnBillsQuantity.addEventListener('click',() => {
        btnBillsQuantity.style.backgroundColor = 'rgb(69, 231, 104)'
        btnRevenue.style.backgroundColor = 'palevioletred'
        initChart()
    })
    btnRevenue.addEventListener('click',() => {
        btnBillsQuantity.style.backgroundColor = 'palevioletred'
        btnRevenue.style.backgroundColor = 'rgb(69, 231, 104)'
        initChart()
    })
    console.log(dataBills)
    console.log(getBillByDate(dataBills, showDate(new Date(fromDate.value))))
    initChart()

    function initChart() {
        ctx.clearRect(0, 0, chart.width, chart.height)
        setBackground()
        Oxy()
        drawText(Xo, OY, '0','1.25rem','black', 'right')
        let days = [
            new Date(fromDate.value),
            addDays(fromDate.value,1),
            addDays(fromDate.value,2),
            addDays(fromDate.value,3),
            addDays(fromDate.value,4),
            addDays(fromDate.value,5),
            addDays(fromDate.value,6)
        ]
        let data = [
            getBillByDate(dataBills,showDate(days[0])),
            getBillByDate(dataBills,showDate(days[1])),
            getBillByDate(dataBills,showDate(days[2])),
            getBillByDate(dataBills,showDate(days[3])),
            getBillByDate(dataBills,showDate(days[4])),
            getBillByDate(dataBills,showDate(days[5])),
            getBillByDate(dataBills,showDate(days[6]))
        ]
        let colums = setColumns()
        let lines = setLineHorizontal()
        let maxValue = 0
        
        if (btnBillsQuantity.style.backgroundColor == 'rgb(69, 231, 104)') {
            drawText(OX,OY, 'Ngày','1.25rem','black', 'right')
            drawText(Xo + 10, Yo-35, 'Số đơn hàng','1.25rem','black', 'left')
            data.forEach(b => {
                let length = b.length
                maxValue = maxValue < length?length:maxValue
            })
            maxValue = Math.ceil(maxValue/10)*10
            let dv = lines[lines.length - 1]/maxValue
            
            for(let i = 0; i< 10; i++) {
                drawLineHorizontal(Xo-5, lines[i],10,1,'red')
                ctx.globalAlpha = 0.5
                drawLineHorizontal(Xo+5, lines[i],OX,1,'violet')
                ctx.globalAlpha = 1
                drawText(Xo + 5, lines[i],(maxValue/10)*(10-i) ,'1rem','black','left','bottom')
            }
            for( let i = 0; i<7; i++) {
                let success = getCountBillByStatus(data[i], 1)
                let cancel = getCountBillByStatus(data[i], 2)
                if (cancel > 0 && success > 0) {
                    drawColumn(colums[i],OY,50,(data[i].length)*dv,'red')
                    drawColumn(colums[i],OY,50,(data[i].length - cancel)*dv,'greenyellow')
                    drawColumn(colums[i],OY,50,(data[i].length - success - cancel)*dv,'steelblue')
                    drawText(colums[i],OY-data[i].length*dv -35,data[i].length,'1rem')
                    drawText(colums[i],OY-data[i].length*dv+ cancel*dv -35,cancel,'1rem')
                    drawText(colums[i],OY-data[i].length*dv+ cancel*dv + success*dv -35,success,'1rem')
                    drawText(colums[i],OY-55,data[i].length - success - cancel,'1rem')
                }
                if (cancel > 0 && success == 0) {
                    drawColumn(colums[i],OY,50,(data[i].length)*dv,'red')
                    drawColumn(colums[i],OY,50,(data[i].length - cancel)*dv,'steelblue')
                    drawText(colums[i],OY-data[i].length*dv -35,data[i].length,'1rem')
                    drawText(colums[i],OY-data[i].length*dv + cancel*dv-35, cancel,'1rem')
                    drawText(colums[i],OY-55,data[i].length - cancel,'1rem')
                }
                if (cancel== 0 && success >0) {
                    drawColumn(colums[i],OY,50,(data[i].length)*dv,'greenyellow')
                    drawColumn(colums[i],OY,50,(data[i].length - success)*dv,'steelblue')
                    drawText(colums[i],OY-data[i].length*dv -35,data[i].length,'1rem')
                    drawText(colums[i],OY-data[i].length*dv + success*dv-35, success,'1rem')
                    drawText(colums[i],OY-55,data[i].length - success,'1rem')
                }
                if ( cancel ==0 && success == 0) {
                    drawColumn(colums[i],OY,50,(data[i].length)*dv,'steelblue')
                    drawText(colums[i],OY-data[i].length*dv -35,data[i].length,'1rem')
                }
                drawText(colums[i],OY,showDate(days[i]))
            }
        }
        else {
            drawText(OX,OY, 'Ngày','1.25rem','black', 'right')
            drawText(Xo + 10, Yo-35, 'đồng','1.25rem','black', 'left')
            drawText(OX/2, OY/2, 'COMING SOON ...','5rem','black', 'center')
        }
    }
    // function 
    function getBillByDate(bills, date) {
        let result = bills.filter(b => DateTimeToDate(b.datetime) == date)
        return result
    }
    function getCountBillByStatus(bills, status) {
        let result = bills.filter(b => b.status == status)
        return result.length
    }
    function setColumns(quantity = 8) {
        let bars = []
        for(let x = OX/quantity; x< chart.width - OX/quantity;x += OX/quantity) {
            bars.push(x)
        }
        return bars
    }
    function setLineHorizontal(quantity = 11) {
        let lines = []
        for(let y = OY/quantity; y<chart.height - OY/quantity;y += OY/quantity) {
            lines.push(y)
        }
        return lines
    }
    function drawColumn(x,y,horizontal = 50, vertical = 100, color = 'blue') {
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.moveTo(x,y)
        ctx.lineTo(x - horizontal/2,y)
        ctx.lineTo(x-horizontal/2,y -vertical)
        ctx.lineTo(x + horizontal/2,y-vertical)
        ctx.lineTo(x + horizontal/2,y)
        ctx.closePath()
        ctx.fill()
    }
    function drawLineHorizontal(x,y,horizontal = 50, vertical = 1, color = 'blue') {
        ctx.fillStyle = color
        ctx.fillRect(x, y, horizontal, vertical)
    }
    function drawText(x, y, content='Hello World',fontSize = '1rem', color = 'black', textAlign = 'center', textBaseline = 'middle') {
        ctx.font = fontSize +' bold Quicksand'
        ctx.textAlign = textAlign
        ctx.textBaseline= textBaseline
        ctx.fillStyle =color
        ctx.fillText(content, x, y + 25)
    }
    function dos(color, x, y, R, startAngle, endAngle) {
        ctx.beginPath()
        ctx.fillStyle = color
        ctx.arc(x,y,R,startAngle,endAngle)
        ctx.fill()
    }
    function Rad(deg = 0) {
        return deg*Math.PI/180
    }
    function Oxy() {   
        ctx.fillStyle = 'black'
        ctx.fillRect(Xo, Yo - 35, 1, OY -10)
        ctx.fillRect(Xo, OY, OX -45, 1)

        ctx.beginPath()
        ctx.moveTo(Xo,Yo-35)
        ctx.lineTo(Xo + 10,Yo -15)
        ctx.lineTo(Xo - 10,Yo-15)
        ctx.closePath()
        ctx.fill()

        ctx.beginPath()
        ctx.moveTo(OX,OY)
        ctx.lineTo(OX-20,OY - 10)
        ctx.lineTo(OX-20,OY + 10)
        ctx.closePath()
        ctx.fill()
    }
    function setBackground(color = 'antiquewhite') {
        ctx.fillStyle = color
        ctx.fillRect(0, 0, chart.width, chart.height)
    } 
    function addDays(date, days) {
        let result = new Date(date)
        result.setDate(result.getDate() + days)
        return result
    }
    function DateTimeToDate(datetime) {
        let str = ''
        datetime.split(' ')[1].split('/').forEach(i => str += i + '/');
        return str.slice(0, str.length - 1)
    }
    function showDate(date) {
        return date.getDate() + '/'+ (date.getMonth() + 1) + '/'+ date.getFullYear()
    }
    
}