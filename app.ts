const button = document.getElementById("button") as HTMLButtonElement;
const text = document.getElementById('paragraph') as HTMLParagraphElement;
button.addEventListener("click", function() {
    text.textContent = "Você clicou no botão!";
    text.style.backgroundColor = "darkgreen";
    text.style.color = "lightgreen";
});
const reset = document.getElementById("resetButton") as HTMLButtonElement;
reset.addEventListener("click", function() {
    location.reload();
});
