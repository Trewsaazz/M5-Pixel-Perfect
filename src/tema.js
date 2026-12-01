// Modo oscuro: arranca con lo que diga el sistema operativo y el botón lo cambia a mano.
// Lo único que hace este módulo es poner o quitar la clase .dark en <html>;
// todas las utilidades dark: del HTML dependen de esa clase (ver @custom-variant en style.css).

const CLAVE = 'tema'
const sistema = window.matchMedia('(prefers-color-scheme: dark)')

// localStorage puede lanzar error (modo privado, cookies bloqueadas): si falla, seguimos sin guardar
function leerGuardado() {
  try {
    return localStorage.getItem(CLAVE)
  } catch {
    return null
  }
}

function guardar(valor) {
  try {
    localStorage.setItem(CLAVE, valor)
  } catch {
    // sin almacenamiento, la elección dura hasta recargar
  }
}

function aplicar(oscuro, boton) {
  document.documentElement.classList.toggle('dark', oscuro)
  boton.setAttribute('aria-pressed', String(oscuro))
}

export function iniciarTema(boton) {
  const guardado = leerGuardado()
  aplicar(guardado ? guardado === 'oscuro' : sistema.matches, boton)

  boton.addEventListener('click', () => {
    const oscuro = !document.documentElement.classList.contains('dark')
    aplicar(oscuro, boton)
    guardar(oscuro ? 'oscuro' : 'claro')
  })

  // Mientras el usuario no haya pulsado el botón, seguimos los cambios del sistema
  sistema.addEventListener('change', (evento) => {
    if (!leerGuardado()) aplicar(evento.matches, boton)
  })
}
