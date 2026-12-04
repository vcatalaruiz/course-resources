window.addEventListener("load", () => {
    console.log("Página cargada");
});

document.getElementById("btnColor")
.addEventListener("click", () => {
    document.body.style.backgroundColor = "lightblue";
});

document.getElementById("texto")
.addEventListener("input", (e) => {
    resultado.textContent = e.target.value;
});
   