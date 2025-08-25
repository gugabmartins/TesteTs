const button = document.getElementById("button") as HTMLButtonElement;
const text = document.getElementById('paragraph') as HTMLParagraphElement;
const textOriginal = text.innerHTML;

button.addEventListener("click", function() {
    text.textContent = "Você clicou no botão!";
    text.style.backgroundColor = "darkgreen";
    text.style.color = "lightgreen";
});

const reset = document.getElementById("resetButton") as HTMLButtonElement;

reset.addEventListener("click", function() {
    text.textContent = textOriginal;
    text.style.backgroundColor = "initial";
    text.style.color = "initial";
});
console.log(text);
