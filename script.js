let contador = 0;
let textarea = document.getElementById("texto")
contador = document.getElementById("contador")

textarea.addEventListener("input", () => {
    contador.textContent = textarea.value.length
})