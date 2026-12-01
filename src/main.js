// Fuentes servidas desde node_modules (sin CDN ni Google Fonts)
import '@fontsource/barlow/400.css'
import '@fontsource/barlow/500.css'
import '@fontsource/barlow/600.css'
import '@fontsource/barlow-condensed/600.css'
import '@fontsource/barlow-condensed/700.css'
import '@fontsource/share-tech-mono/400.css'

import './style.css'
import { iniciarTema } from './tema.js'
import { iniciarLector } from './lector.js'

iniciarTema(document.querySelector('#boton-tema'))
iniciarLector(document.querySelector('#lector'))
