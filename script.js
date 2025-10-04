// Obtenemos todos los botones
let btnNavegador = document.getElementById("btn-navegador");
let btnPantalla = document.getElementById("btn-pantalla");
let btnHistorial = document.getElementById("btn-historial");
let btnGeo = document.getElementById("btn-geo");
let btnBateria = document.getElementById("btn-bateria");
let btnCerrar = document.getElementById("btn-cerrar");

// Caja donde se muestra la información
let salida = document.getElementById("resultado");

// ====== FUNCIONES DE INFORMACIÓN ======
function infoNavegador() {
  salida.textContent = `> Idioma: ${navigator.language}
> User Agent: ${navigator.userAgent}`;
}


function infoPantalla() {
  salida.textContent = `> Resolución: ${screen.width} x ${screen.height}
> Color depth: ${screen.colorDepth} bits
> Orientación: ${screen.orientation.type}`;
}


function infoHistorial() {
  salida.textContent = `> Entradas en historial: ${history.length}
> URL actual: ${location.href}
> Dominio: ${location.hostname}
> Protocolo: ${location.protocol}`;
}


function infoGeo() {
  if (!navigator.geolocation) {
    salida.textContent = "> Geolocalización no disponible";
    return; // Salimos si no hay soporte
  }

  salida.textContent = "> Obteniendo ubicación...";

  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude, longitude, accuracy } = pos.coords;
      salida.textContent = `> Latitud: ${latitude}
> Longitud: ${longitude}
> Precisión: ±${accuracy} m`;
    },
    error => {
      salida.textContent = `> Error: ${error.message}`;
    }
  );
}


function infoBateria() {
  if (!navigator.getBattery) {
    salida.textContent = "> La API de batería no está disponible";
    return; // Salimos de la función si no hay soporte
  }

  navigator.getBattery().then(bateria => {
    const nivel = Math.round(bateria.level * 100);
    const cargando = bateria.charging ? "Sí" : "No";

    salida.textContent = `> Nivel de batería: ${nivel}%\n> Cargando: ${cargando}`;
  });
}


// ====== ASIGNAR EVENTOS A LOS BOTONES ======
btnNavegador.addEventListener("click", infoNavegador);
btnPantalla.addEventListener("click", infoPantalla);
btnHistorial.addEventListener("click", infoHistorial);
btnGeo.addEventListener("click", infoGeo);
btnBateria.addEventListener("click", infoBateria);

// ====== BOTÓN CERRAR ======
btnCerrar.addEventListener("click", function () {
  salida.innerHTML = "<p>Esperando comando...</p>";
});
