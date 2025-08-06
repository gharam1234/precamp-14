const 사탕바구니 = ["포도맛사탕","딸기맛사탕"]
// undefined
사탕
// VM4383:1 Uncaught ReferenceError: 사탕 is not defined
    // at <anonymous>:1:1
사탕바구니
(2) ['포도맛사탕', '딸기맛사탕']
사탕바구니.push("박하맛사탕")
// 3
사탕바구니
(3) ['포도맛사탕', '딸기맛사탕', '박하맛사탕']
사탕바구니[2]
// '박하맛사탕'
사탕바구니.len
// undefined
사탕바구니.length
// 3
// 사탕바구니[0]
// '포도맛사탕'
사탕바구니[1]
// '딸기맛사탕'
const 마지막칸번호 = 사탕바구니.ㅣength - 1
// undefined
마지막칸번호
// NaN
const 막칸번호 = 사탕바구니.length -1
// undefined
막칸번호
// 2
사탕바구니[막칸번호]
// '박하맛사탕'