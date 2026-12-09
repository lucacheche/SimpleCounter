let cuenta = 0;

function aumentar() {
  let numero = document.getElementById("miNumero");
  cuenta++;
  numero.textContent = cuenta;
}

function reducir() {
  let numero = document.getElementById("miNumero");

  if (cuenta <= 0) {
    cuenta;
  } else {
    cuenta--;
    numero.textContent = cuenta;
  }
}
function reiniciar() {
  cuenta = 0;
  let numero = document.getElementById("miNumero");
  numero.textContent = cuenta;
}
