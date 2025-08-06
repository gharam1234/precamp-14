const 프로필 = {
    이름: "철수",
    나이: 12,
    학교: "다람쥐초등학교"
}
// undefined
const 프로필2= {
    이름: "영희",
    나이: 11,
    학교: "토끼초등학교"
}
// undefined
const 학생증목록 = [프로필, 프로필2]
// undefined
학생증목록
(2) [{…}, {…}]0: {이름: '철수', 나이: 12, 학교: '다람쥐초등학교'}나이: 12이름: "철수"학교: "다람쥐초등학교"[[Prototype]]: Object1: {이름: '영희', 나이: 11, 학교: '토끼초등학교'}나이: 11이름: "영희"학교: "토끼초등학교"[[Prototype]]: Objectlength: 2[[Prototype]]: Array(0)at: ƒ at()concat: ƒ concat()constructor: ƒ Array()copyWithin: ƒ copyWithin()entries: ƒ entries()every: ƒ every()fill: ƒ fill()filter: ƒ filter()find: ƒ find()findIndex: ƒ findIndex()findLast: ƒ findLast()findLastIndex: ƒ findLastIndex()flat: ƒ flat()flatMap: ƒ flatMap()forEach: ƒ forEach()includes: ƒ includes()indexOf: ƒ indexOf()join: ƒ join()keys: ƒ keys()lastIndexOf: ƒ lastIndexOf()length: 0map: ƒ map()pop: ƒ pop()push: ƒ push()reduce: ƒ reduce()reduceRight: ƒ reduceRight()reverse: ƒ reverse()shift: ƒ shift()slice: ƒ slice()some: ƒ some()sort: ƒ sort()splice: ƒ splice()toLocaleString: ƒ toLocaleString()toReversed: ƒ toReversed()toSorted: ƒ toSorted()toSpliced: ƒ toSpliced()toString: ƒ toString()unshift: ƒ unshift()values: ƒ values()with: ƒ with()Symbol(Symbol.iterator): ƒ values()Symbol(Symbol.unscopables): {at: true, copyWithin: true, entries: true, fill: true, find: true, …}[[Prototype]]: Object
학생증목록[0].학교
// '다람쥐초등학교'
학생증목록[1].이름
// '영희'