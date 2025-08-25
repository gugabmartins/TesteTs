var button = document.getElementById("button");
var text = document.getElementById('paragraph');
button.addEventListener("click", function () {
    text.textContent = "Você clicou no botão!";
    text.style.backgroundColor = "darkgreen";
    text.style.color = "lightgreen";
});
var reset = document.getElementById("resetButton");
reset.addEventListener("click", function () {
    location.reload();
});
