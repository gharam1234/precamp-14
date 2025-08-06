function 나의기능() {
    alert("dd")
}
undefined
setTimeout(나의기능,3000)

180/60
3
179/60
2.9833333333333334
const 분 = Math.floor(172/60)
undefined
분
2
const 초 = 172 % 60
undefined
초
52
분 + ":" + 초
'2:52'
let 시간 = 180
setInterval(function() {
        const 분 = Math.floor(시간/60)
        const 초 = 시간 % 60
        console.log(분 + ":" + 초)
        시간 = 시간 - 1
},1000)