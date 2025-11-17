const textarea = document.getElementById("nota");

// Cargar nota guardada al abrir
window.onload = function() {
  const notaGuardada = localStorage.getItem("miNota");
  if (notaGuardada) {
    textarea.value = notaGuardada;
  }
};

// Guardar la nota
function guardarNota() {
  const texto = textarea.value;
  localStorage.setItem("miNota", texto);
  alert("✅ Nota guardada correctamente");
}

// Borrar la nota
function borrarNota() {
  if (confirm("¿Querés borrar la nota?")) {
    textarea.value = "";
    localStorage.removeItem("miNota");
  }
}
