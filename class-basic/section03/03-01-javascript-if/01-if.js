if(1+1 ===2){
    consol.log("정답이에요!")
}
// VM13837:2 Uncaught ReferenceError: consol is not defined
//     at <anonymous>:2:5
// (익명) @ VM13837:2이 오류 이해하기
if(1+1 ===2){
    console.log("정답이에요!")
}
// VM13846:2 정답이에요!
// undefined
if(1+1 ===3){
    console.log("정답이에요!")
}
// undefined
if(1+1 ===3){
    console.log("정답이에요!")
}else{ 
    console.log("오답이에요!")
}
// VM13941:4 오답이에요!
// undefined
const 철수나이 = 6
// undefined
철수나이
// 6
if(철수나이 >= 20){
    console.log("성인입니다")
}else if(철수나이 >= 8) {
    console.log("학생입니다")
}else{
    console.log("어린이입니다.")
}
// VM14392:6 어린이입니다.
// undefined
const 프로필 {
    이름 : "철수",
    나이: 12,
    학교: "다람쥐초등학교"
}
// VM14559:1 Uncaught SyntaxError: Missing initializer in const declaration이 오류 이해하기
const 프로필 = {
    이름 : "철수",
    나이: 12,
    학교: "다람쥐초등학교"
}
// undefined
프로필
{이름: '철수', 나이: 12, 학교: '다람쥐초등학교'}
if(프로필.나이 >= 20){
    console.log("성인입니다")
}else if( 프로필.나이>= 8) {
    console.log("학생입니다")
}else{
    console.log("어린이입니다.")
}
// VM14620:4 학생입니다
// undefined
const 국영수점수 = [75,50,60]
// undefined
국영수점수
(3) [75, 50, 60]
if(국영수점수[0]>=60){
    console.log("국어합격입니다")
}
// VM14973:2 국어합격입니다
// undefined
if(국영수점수[0]>=90){
    console.log("국어합격입니다")
}else {
    console.log("부족")
}
// VM15144:4 부족
// undefined
"aaa@a.com".includes("@")
true
"aaa#a.com".includes("@")
false
const 내가입력한이메일 = "aaa@bbb.com"
// undefined
내가입력한이메일
// 'aaa@bbb.com'
if(내가입력한이메일.includes("@")===true){
    console.log("제대로된 이메일입니다")
} else {
    console.log("@가 빠졌어요")
}
// VM15911:2 제대로된 이메일입니다
// undefined
if(내가입력한이메일.includes("@")){
    console.log("제대로된 이메일입니다")
} else {
    console.log("@가 빠졌어요")
}
// VM15923:2 제대로된 이메일입니다
// undefined
const 과학점수 = 50
// undefined
과확점수
// VM16071:1 Uncaught ReferenceError: 과확점수 is not defined
    // at <anonymous>:1:1
// (익명) @ VM16071:1이 오류 이해하기
과학점수
// 50
과학점수 >= 90 ? "과학 합격입니다" : "공부부족"
// '공부부족'
const 결과 = 과학점수 >= 90 ? "과학 합격입니다" : "공부부족"
// undefined    
결과
// '공부부족'