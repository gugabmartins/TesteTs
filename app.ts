const button = document.getElementById("button") as HTMLButtonElement;
const text = document.getElementById('paragraph') as HTMLParagraphElement;
button.addEventListener("click", function() {
    alert("Button clicked!");
    text.textContent = "Você clicou no botão!";
    text.style.backgroundColor = "darkgreen";
    text.style.color = "lightgreen";
});
