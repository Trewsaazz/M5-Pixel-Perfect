// Códigos de avería de ejemplo para el lector de la portada.
// prisa tiene que ser una de las claves de `prisas`: son las mismas tres prisas
// que se explican en la sección "Qué te dice".

export const codigos = [
  {
    codigo: 'P0171',
    titulo: 'Mezcla demasiado pobre',
    explicacion: 'Al motor le entra más aire del que espera. Lo más habitual es un manguito de vacío agrietado o el caudalímetro sucio.',
    prisa: 'pronto',
    coste: 'De 40 a 250 €',
  },
  {
    codigo: 'P0300',
    titulo: 'Fallos de encendido',
    explicacion: 'Uno o varios cilindros no queman bien la mezcla. Suele ser una bujía o una bobina, y si sigues conduciendo puedes estropear el catalizador.',
    prisa: 'urgente',
    coste: 'De 60 a 400 €',
  },
  {
    codigo: 'P0420',
    titulo: 'El catalizador rinde poco',
    explicacion: 'El catalizador ya no limpia los gases como debería. A veces es el propio catalizador y a veces la sonda lambda que lo vigila.',
    prisa: 'pronto',
    coste: 'De 150 a 900 €',
  },
  {
    codigo: 'P0456',
    titulo: 'Pequeña fuga de vapores',
    explicacion: 'Se escapan vapores de gasolina del depósito. Muchas veces es solo el tapón mal cerrado: ciérralo bien y el aviso suele irse en unos días.',
    prisa: 'espera',
    coste: 'De 0 a 120 €',
  },
]

// Las clases van escritas enteras (nada de `text-${color}`) porque Tailwind
// genera el CSS leyendo los archivos como texto: si la clase no aparece tal cual, no existe.
export const prisas = {
  urgente: { texto: 'Urgente', clase: 'text-urgente-claro' },
  pronto: { texto: 'En unas semanas', clase: 'text-pronto-claro' },
  espera: { texto: 'Puede esperar', clase: 'text-espera-claro' },
}
