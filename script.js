const calculator = document.getElementById("calculator");
const result = document.getElementById("result");
const expression = document.getElementById("expression");
const themeToggle = document.getElementById("themeToggle");
const clearBtn = document.getElementById("clear");
const backspaceBtn = document.getElementById("backspace");
const signBtn = document.getElementById("sign");
const buttons = document.querySelectorAll(".buttons button");

let currentExpression = "";
let isDark = true;

// Handle button clicks
buttons.forEach(btn => {
  btn.addEventListener("click", ()=>{
    const val = btn.innerText;
    if(val==="=") calculateExpression();
    else if(val==="AC") clearAll();
    else if(val==="⌫") backspace();
    else if(val==="+/-") changeSign();
    else appendValue(val);
  });
});

// Append number/operator
function appendValue(val){
  if("÷×−+".includes(val)){
    currentExpression += " "+val+" ";
  } else {
    currentExpression += val;
  }
  updateDisplay();
}

// Calculate
function calculateExpression(){
  try{
    let exp = currentExpression.replace(/÷/g,"/").replace(/×/g,"*").replace(/−/g,"-");
    let res = Function("return "+exp)();
    result.innerText = res;
    currentExpression = res.toString();
    updateDisplay();
  } catch {
    result.innerText="Error";
    currentExpression="";
    expression.innerText="";
  }
}

// Clear All
function clearAll(){
  currentExpression="";
  result.innerText="0";
  expression.innerText="";
}

// Backspace
function backspace(){
  currentExpression = currentExpression.trim();
  currentExpression = currentExpression.slice(0,-1);
  updateDisplay();
}

// Change Sign
function changeSign(){
  try{
    if(currentExpression){
      let val = Function("return "+currentExpression.replace(/÷/g,"/").replace(/×/g,"*").replace(/−/g,"-"))();
      val = -val;
      currentExpression = val.toString();
      updateDisplay();
    }
  } catch{}
}

// Update display
function updateDisplay(){
  expression.innerText = currentExpression;
  if(!currentExpression) result.innerText="0";
}

// Theme toggle
themeToggle.addEventListener("click", ()=>{
  isDark = !isDark;
  calculator.classList.toggle("light", !isDark);
  themeToggle.innerText = isDark?"🌙":"☀";
});

// Keyboard support
document.addEventListener("keydown", e=>{
  const keyMap = {"*":"×","/":"÷","-":"−","+":"+"};
  if("0123456789.".includes(e.key)) appendValue(e.key);
  else if(keyMap[e.key]) appendValue(keyMap[e.key]);
  else if(e.key==="Enter") calculateExpression();
  else if(e.key==="Backspace") backspace();
  else if(e.key==="Escape") clearAll();
});
