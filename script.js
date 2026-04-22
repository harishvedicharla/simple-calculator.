let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

// Append values safely
function append(value) {
  display.value += value;
}

// Clear all
function clearAll() {
  display.value = "";
}

// Delete last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
  try {
    let expression = display.value;

    if (expression === "") return;

    let result = eval(expression);

    addHistory(expression + " = " + result);

    display.value = result;

  } catch (err) {
    display.value = "Error";
  }
}

// History feature
function addHistory(item) {
  let li = document.createElement("li");
  li.textContent = item;
  historyList.prepend(li);
}

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || "+-*/.%".includes(e.key)) {
    append(e.key);
  }

  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") deleteLast();
  if (e.key === "Escape") clearAll();
});