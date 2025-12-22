const result = document.getElementById("result");
const numberButtons = document.querySelectorAll(".number");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const times = document.getElementById("times");
const divide = document.getElementById("divide");
const equal = document.getElementById("equal");
const AC = document.getElementById("AC");

let displayValue ="";  //表示用の数字
let current = "";      //計算用の数字
let firstNum = null;   //最初の数字
let operator = null;   //演算子

function formatResult(value) {
  if (!Number.isFinite(value)) return "エラー";
  
  if (Number.isInteger(value)) {
    return value.toString();
  }
  return parseFloat(value.toFixed(10)).toString();
}


// ０を押下したとき
function inputZero() {
  if (displayValue.length >= 10) return; // 10桁までしか入力できないようにする
  if (displayValue === "") { //何もない状態から０を入力したとき
    displayValue = "0";
    current = "0";
  }
  else if (displayValue === "0") { //０が入力されている状態で０が入力されても何もしない
    return;
  }
  else {
    displayValue += "0";
    current += "0";
  }

  result.textContent = displayValue;

}

// 00を押下したとき
function inputDoubleZero() {
  if (displayValue === "" || displayValue === "0") { //何もないまたは0の状態から入力したときは0を入力しない
    displayValue = "0";
    current = "0";
    result.textContent = displayValue;
    return;
  }

if (displayValue.length + 2 > 10) return; // 10桁までしか入力できないようにする

  displayValue += "00";
  current += "00";
  result.textContent = displayValue;
}

// 数字ボタンを押下したとき
function inputNumber(num) {
  if (displayValue.length >= 10) return; // 10桁までしか入力できないようにする
  if (current === "0") {
    current = num;
  } else {
    current += num;
  }

  displayValue += num;
  result.textContent = displayValue;
}

//.(小数点)を押下したとき
function inputDecimal() {
  if (displayValue.length >= 10) return;
  if (current.includes(".")) return;
  if (current === "") {
    current = "0.";
    displayValue ="0."
  } else {
    current += ".";
    displayValue += ".";
  }
  result.textContent = displayValue;
}

//押下したボタン(数字、小数点)に対して関数
numberButtons.forEach(btn => {
  btn.addEventListener("click", ()=> {
    const value = btn.textContent;

    if (value === "0") return inputZero();
    if (value === "00") return inputDoubleZero();
    if (value === ".") return inputDecimal();
    return inputNumber(value);
  })
})

//演算ボタンを押下したとき
function handleOperator(op) {
  if (current === "") return;

  const num = Number(current);

  if (firstNum === null) {
    firstNum = num;
  } else if (operator !== null){
    if (operator === "+") firstNum += num;
    else if (operator === "-") firstNum -= num;
    else if (operator === "*") firstNum *= num;
    else if (operator === "/") firstNum = num === 0 ? "エラー" : firstNum / num;
  }

   const formatted = formatResult(firstNum);

  operator = op;
  current = "";
  displayValue = formatted + op;
  result.textContent = displayValue;
}

// 演算子ボタンを押下したとき
plus.addEventListener("click", () => handleOperator("+"));
minus.addEventListener("click", () => handleOperator("-"));
times.addEventListener("click", () => handleOperator("*"));
divide.addEventListener("click", () => handleOperator("/"));


// =ボタンを押下したとき
equal.addEventListener("click", () => {
    if (current === "" || firstNum === null) return; //数字を入力してないなら何もしない
    const secondNum = Number(current);  //２つ目の数字
    let value = 0;

    if (operator === "+") {
      value = firstNum + secondNum;
    } else if (operator === "-"){
      value = firstNum - secondNum;
    } else if (operator === "*"){
      value = firstNum * secondNum;
    } else if (operator === "/"){
      value = secondNum === 0 ? "エラー" : firstNum / secondNum; 
    }

    let valueStr = formatResult(value);

    if (valueStr.includes(".") && valueStr.length > 10) {// 計算結果が小数点を含め１０桁より大きい時、有効数字10桁で四捨五入
      valueStr = Number(value).toPrecision(10).replace(/\.0+$/, "");
    }
    
    if (!valueStr.includes(".") && valueStr.length > 10) {
      valueStr = "桁オーバー";
    }
    
    result.textContent = valueStr;  //計算結果を表示
    current = valueStr;  //結果を次の計算に利用可能にする
    displayValue = valueStr;
    firstNum = null;
    operator = null;
});

// ACボタンを押下したとき
AC.addEventListener("click", () => {
    firstNum = null;
    operator = null;
    current = "";
    displayValue = "";
    result.textContent = "";  //画面を空にする
})


