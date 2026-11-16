document.getElementById('form').addEventListener('submit', function (e) {
  e.preventDefault();

  const nombre = document.getElementById('nombre').value;
  const servicio = document.getElementById('servicio').value;
  const fecha = document.getElementById('fecha').value;

  document.getElementById('msg').textContent =
    '¡Gracias, ' + nombre + '! Recibí tu solicitud de ' + servicio +
    ' para el ' + fecha + '. Te contactaré pronto.';

  this.reset();
});