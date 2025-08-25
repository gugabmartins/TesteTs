var button = document.getElementById("button");
var text = document.getElementById('paragraph');
var textOriginal = text.innerHTML;
button.addEventListener("click", function () {
    text.textContent = "Você clicou no botão!";
    text.style.backgroundColor = "darkgreen";
    text.style.color = "lightgreen";
});
var reset = document.getElementById("resetButton");
reset.addEventListener("click", function () {
    text.textContent = textOriginal;
    text.style.backgroundColor = "initial";
    text.style.color = "initial";
});
console.log(text);
