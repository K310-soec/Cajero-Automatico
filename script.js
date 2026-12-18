// ---- Parámetros del examen ----
const CI = "10324523";                                    // cédula de identidad
const digitos = CI.split("").map(Number);


const CUENTA = {
  saldo: 2500                                             // saldo inicial: Bs 2500
};
const RETIRO_MINIMO = 55;                  // Bs 50 
const RETIRO_MAXIMO = 1000;        // Bs 1000 
const COMISION_RETIRO = 0;                                // comisión fija: Bs 0 por retiro exitoso

// ---- Utilidades ----
const $ = id => document.getElementById(id);
const dinero = n => n.toLocaleString("es-BO", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
});

// ---- Mostrar datos (visibles durante toda la sesión) ----
function mostrarDatos() {
  $("saldo").textContent = dinero(CUENTA.saldo);
  $("minimo").textContent = dinero(RETIRO_MINIMO);
  $("maximo").textContent = dinero(RETIRO_MAXIMO);
  $("comision").textContent = dinero(COMISION_RETIRO);
}

// Al iniciar la página
mostrarDatos();

// ---- Mensajes ----
function mostrarMensaje(texto, tipo) {
  const m = $("mensaje");
  m.textContent = texto;
  m.className = "msg visible " + tipo;
}
function limpiarMensaje() {
  $("mensaje").className = "msg";
}

// ---- Botones de importe: solo copian el valor, NO descuentan dinero ----
function marcarBoton(valor) {
  document.querySelectorAll(".monto").forEach(b =>
    b.classList.toggle("activo", b.dataset.valor === String(valor)));
}

document.querySelectorAll(".monto").forEach(boton => {
  boton.addEventListener("click", () => {
    $("importe").value = boton.dataset.valor;
    marcarBoton(boton.dataset.valor);
    limpiarMensaje();
  });
});

// Si el usuario escribe o modifica la cantidad, se desmarca el botón
$("importe").addEventListener("input", () => {
  marcarBoton($("importe").value);
  limpiarMensaje();
});

// ---- Validaciones (las mismas para botón o cantidad escrita) ----
function validarImporte(texto) {
  if (texto.trim() === "") return "Ingrese o seleccione un importe.";
  const monto = Number(texto);
  if (isNaN(monto)) return "El importe debe ser un número válido.";
  if (monto <= 0) return "El importe debe ser mayor a cero.";
  if (monto < RETIRO_MINIMO) return "El retiro mínimo es " + dinero(RETIRO_MINIMO) + ".";
  if (monto > RETIRO_MAXIMO) return "El retiro máximo por operación es " + dinero(RETIRO_MAXIMO) + ".";
  if (monto + COMISION_RETIRO > CUENTA.saldo) {
    return "Saldo insuficiente. Debe cubrir el importe más la comisión de " + dinero(COMISION_RETIRO) + ".";
  }
  return null; // sin errores
}

// ---- Confirmar retiro ----
function retirar() {
  const texto = $("importe").value;
  const error = validarImporte(texto);
  if (error) return mostrarMensaje(error, "error");

  const monto = Number(texto);
  CUENTA.saldo -= monto + COMISION_RETIRO;
  mostrarDatos();
  $("importe").value = "";
  marcarBoton(null);
  mostrarMensaje("Retiro exitoso de " + dinero(monto) + " (comisión " + dinero(COMISION_RETIRO) + ").", "ok");
}

$("btnRetirar").addEventListener("click", retirar);
