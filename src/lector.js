import { codigos, prisas } from './codigos.js'

// Clases de color de las tres prisas, para poder quitar la anterior antes de poner la nueva
const clasesPrisa = Object.values(prisas).map((prisa) => prisa.clase)

export function iniciarLector(lector) {
  const campo = (nombre) => lector.querySelector(`[data-campo="${nombre}"]`)
  const pantalla = {
    codigo: campo('codigo'),
    titulo: campo('titulo'),
    explicacion: campo('explicacion'),
    prisa: campo('prisa'),
    prisaTexto: campo('prisa-texto'),
    coste: campo('coste'),
  }
  const grupo = lector.querySelector('[data-codigos]')

  // Un botón por código. aria-pressed marca el que está en pantalla y,
  // con la variante aria-pressed: de Tailwind, también lo pinta.
  const botones = codigos.map((dato, indice) => {
    const boton = document.createElement('button')
    boton.type = 'button'
    boton.textContent = dato.codigo
    boton.className =
      'rounded-boton border border-white/20 px-2 py-1.5 font-lcd text-sm text-niebla hover:border-fosforo aria-pressed:border-fosforo aria-pressed:bg-fosforo aria-pressed:text-pantalla sm:px-3 sm:text-base'
    boton.setAttribute('aria-pressed', String(indice === 0))
    boton.addEventListener('click', () => mostrar(indice))
    grupo.append(boton)
    return boton
  })

  function mostrar(indice) {
    const dato = codigos[indice]
    const prisa = prisas[dato.prisa]

    pantalla.codigo.textContent = dato.codigo
    // Para repetir una animación CSS hay que quitar la clase, forzar un reflow y volver a ponerla
    pantalla.codigo.classList.remove('motion-safe:animate-lectura')
    void pantalla.codigo.offsetWidth
    pantalla.codigo.classList.add('motion-safe:animate-lectura')
    pantalla.titulo.textContent = dato.titulo
    pantalla.explicacion.textContent = dato.explicacion
    pantalla.coste.textContent = dato.coste
    pantalla.prisaTexto.textContent = prisa.texto
    pantalla.prisa.classList.remove(...clasesPrisa)
    pantalla.prisa.classList.add(prisa.clase)

    botones.forEach((boton, i) => boton.setAttribute('aria-pressed', String(i === indice)))
  }
}
