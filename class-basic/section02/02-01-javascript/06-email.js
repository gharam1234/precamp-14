const 내이메일 = "codecamp@gmail.com"
// undefined
내이메일
// 'codecamp@gmail.com'
내이메일.split("@")
// (2) ['codecamp', 'gmail.com']0: "codecamp"1: "gmail.com"length: 2[[Prototype]]: Array(0)at: ƒ at()concat: ƒ concat()constructor: ƒ Array()copyWithin: ƒ copyWithin()entries: ƒ entries()every: ƒ every()fill: ƒ fill()filter: ƒ filter()find: ƒ find()findIndex: ƒ findIndex()findLast: ƒ findLast()findLastIndex: ƒ findLastIndex()flat: ƒ flat()flatMap: ƒ flatMap()forEach: ƒ forEach()includes: ƒ includes()indexOf: ƒ indexOf()join: ƒ join()keys: ƒ keys()lastIndexOf: ƒ lastIndexOf()length: 0map: ƒ map()pop: ƒ pop()push: ƒ push()reduce: ƒ reduce()reduceRight: ƒ reduceRight()reverse: ƒ reverse()shift: ƒ shift()slice: ƒ slice()some: ƒ some()sort: ƒ sort()splice: ƒ splice()toLocaleString: ƒ toLocaleString()toReversed: ƒ toReversed()toSorted: ƒ toSorted()toSpliced: ƒ toSpliced()toString: ƒ toString()unshift: ƒ unshift()values: ƒ values()with: ƒ with()Symbol(Symbol.iterator): ƒ values()Symbol(Symbol.unscopables): {at: true, copyWithin: true, entries: true, fill: true, find: true, …}[[Prototype]]: Object
내이메일
// 'codecamp@gmail.com'
const 분리한결과 =  내이메일.split("@")
// undefined
분리한결과
(2) ['codecamp', 'gmail.com']
분리한결과[1]
// 'gmail.com'
분리한결과[0]
// 'codecamp'
const 이메일앞부분 = 분리한결과[0]
// undefined
const 이메일뒷부분 = 분리한결과[1]
// undefined
이메일앞부분
// 'codecamp'
이메일앞부분.slice(0,4)
// 'code'
const 새로운이메일앞부분 = 이메일앞부분.slice(0,4) + ****
// VM8005:1 Uncaught SyntaxError: Unexpected token '**'이 오류 이해하기
const 새로운이메일앞부분 = 이메일앞부분.slice(0,4) + "****"
// undefined
새로운이메일앞부분
// 'code****'
const 새로운이메일 = 새로운이메일앞부분 + "@" + 이메일뒷부분
// undefined
새로운이메일
// 'code****@gmail.com'q