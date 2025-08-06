let 나의변수 = "철수"
// undefined
나의변수
// '철수'  
나의변수 = "영희;"
// '영희;'
나의변수
// '영희;'
나의변수 = "가람"
// '가람'
// 나의변ㄱ수
// VM746:1 Uncaught ReferenceError: 나의변ㄱ수 is not defined
//     at <anonymous>:1:1
// (익명) @ VM746:1이 오류 이해하기
나의변수
// '가람'
const 친구이름 = "철수"
// undefined
친구이름
// '철수'
친구이름 = "영희"
// VM904:1 Uncaught TypeError: Assignment to constant variable.
//     at <anonymous>:1:6
// (익명) @ VM904:1이 오류 이해하기
const 철수가 가진돈 = 5000
VM1021:1 Uncaught SyntaxError: Missing initializer in const declaration이 오류 이해하기
const 철수가진돈 = 5000
// undefined
const 영희가진돈 = 3000
// undefined
const 총합계금액 = 철수가진돈 + 영희가진돈
// undefined
// 총합
// VM1430:1 Uncaught ReferenceError: 총합 is not defined
//     at <anonymous>:1:1
// (익명) @ VM1430:1이 오류 이해하기
// 총합계금액]/ected token ']'이 오류 이해하기
총합계금액
// 8000
const 철수가진돈2 = "5000"
// undefined
const 영희가진돈2 = "3000"
// undefined
const 총합계금액2 = 철수가진돈2 + 영희가진돈2
// undefined
총합계금액2
// '50003000'
const 첧수가진돈3 = "1000"
// undefined
const 영희가진돈3 = 5000
// undefined
const 총합계3 = 철수가진돈3 + 영희가진돈3
// VM2537:1 Uncaught ReferenceError: 철수가진돈3 is not defined
//     at <anonymous>:1:14
// (익명) @ VM2537:1이 오류 이해하기
const 철수가진돈3 = "1000"
// undefined
const 총합계3 = 철수가진돈3 + 영희가진돈3
// undefined
총합계3
// '10005000'