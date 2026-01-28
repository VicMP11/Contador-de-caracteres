let contador = 0;
let textarea 
textarea = document.getElementById("texto")
contador = document.getElementById("contador")

textarea.oninput = function () {
    contador.innerText = textarea.value.length;
}
