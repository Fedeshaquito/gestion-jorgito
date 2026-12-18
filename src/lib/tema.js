// Tema visual de temporada. SOLO cambia colores y decoración: no toca ningún dato.
//
// Para volver al diseño de siempre (por ejemplo en enero), poner TEMA_NAVIDAD = false
// y hacer push a main. También se puede apagar desde Ajustes en cada dispositivo.
export const TEMA_NAVIDAD = true

// La preferencia de cada dispositivo se guarda en localStorage, aparte de la base
// de datos (IndexedDB) y de la nube, así que no viaja con las copias ni la sincronización.
const CLAVE = 'tema-navidad'

export function navidadActiva() {
  if (!TEMA_NAVIDAD) return false
  try {
    return localStorage.getItem(CLAVE) !== 'no'
  } catch {
    return true
  }
}

export function aplicarTema() {
  const activa = navidadActiva()
  document.documentElement.classList.toggle('navidad', activa)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', activa ? '#b91c1c' : '#ffffff')
  ponerNieve(activa)
}

export function setNavidad(activa) {
  try {
    localStorage.setItem(CLAVE, activa ? 'si' : 'no')
  } catch {
    // sin localStorage: solo dura esta sesión
  }
  aplicarTema()
}

function ponerNieve(activa) {
  let nieve = document.getElementById('nieve')
  if (!activa) {
    nieve?.remove()
    return
  }
  if (nieve) return
  nieve = document.createElement('div')
  nieve.id = 'nieve'
  nieve.setAttribute('aria-hidden', 'true')
  for (let i = 0; i < 28; i++) {
    const copo = document.createElement('span')
    copo.textContent = i % 3 === 0 ? '❄' : '•'
    copo.style.left = `${Math.random() * 100}%`
    copo.style.fontSize = `${8 + Math.random() * 10}px`
    copo.style.animationDuration = `${9 + Math.random() * 12}s`
    copo.style.animationDelay = `${-Math.random() * 20}s`
    copo.style.opacity = String(0.35 + Math.random() * 0.5)
    nieve.appendChild(copo)
  }
  document.body.appendChild(nieve)
}
