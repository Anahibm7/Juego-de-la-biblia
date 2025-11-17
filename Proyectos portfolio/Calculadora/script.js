function insertar(valor) {
  document.getElementById("display").value += valor;
}

function limpiar() {
  document.getElementById("display").value = "";
}

function borrar() {
  let display = document.getElementById("display");
  display.value = display.value.slice(0, -1);
}

function calcular() {
  let display = document.getElementById("display").value;
  try {
    document.getElementById("display").value = eval(display);
  } catch (e) {
    document.getElementById("display").value = "Error";
  }
}
