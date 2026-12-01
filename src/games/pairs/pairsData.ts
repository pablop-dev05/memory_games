import type { Difficulty } from '../../core/types'

export interface PairDef {
  a: string
  b: string
}

/** Todas las `a` y `b` son únicas dentro de cada nivel para que cada pregunta tenga una sola respuesta correcta. */
export const PAIRS: Record<Difficulty, PairDef[]> = {
  facil: [
    { a: 'Sal', b: 'Pimienta' }, { a: 'Pan', b: 'Mantequilla' }, { a: 'Blanco', b: 'Negro' },
    { a: 'Día', b: 'Noche' }, { a: 'Arriba', b: 'Abajo' }, { a: 'Tenedor', b: 'Cuchillo' },
    { a: 'Lápiz', b: 'Papel' }, { a: 'Aguja', b: 'Hilo' }, { a: 'Llave', b: 'Cerradura' },
    { a: 'Café', b: 'Leche' }, { a: 'Cama', b: 'Almohada' }, { a: 'Pluma', b: 'Tinta' },
    { a: 'Taza', b: 'Platillo' }, { a: 'Martillo', b: 'Clavo' }, { a: 'Gato', b: 'Ratón' },
    { a: 'Perro', b: 'Hueso' }, { a: 'Abeja', b: 'Miel' }, { a: 'Vaca', b: 'Establo' },
    { a: 'Lluvia', b: 'Paraguas' }, { a: 'Sol', b: 'Gafas de sol' }, { a: 'Guitarra', b: 'Cuerdas' },
    { a: 'Cartero', b: 'Carta' }, { a: 'Jabón', b: 'Toalla' }, { a: 'Pastel', b: 'Vela' },
  ],
  medio: [
    { a: 'Romeo', b: 'Julieta' }, { a: 'Adán', b: 'Eva' }, { a: 'Tom', b: 'Jerry' },
    { a: 'Laurel', b: 'Hardy' }, { a: 'Sherlock Holmes', b: 'Watson' }, { a: 'Don Quijote', b: 'Sancho Panza' },
    { a: 'Marco Antonio', b: 'Cleopatra' }, { a: 'Bonnie', b: 'Clyde' }, { a: 'Hansel', b: 'Gretel' },
    { a: 'Mortadelo', b: 'Filemón' }, { a: 'Batman', b: 'Robin' }, { a: 'Madrid', b: 'España' },
    { a: 'París', b: 'Francia' }, { a: 'Roma', b: 'Italia' }, { a: 'Lisboa', b: 'Portugal' },
    { a: 'Berlín', b: 'Alemania' }, { a: 'Atenas', b: 'Grecia' }, { a: 'Londres', b: 'Reino Unido' },
    { a: 'Caperucita', b: 'Lobo' }, { a: 'Pinocho', b: 'Geppetto' }, { a: 'Tristán', b: 'Isolda' },
    { a: 'Fernando', b: 'Isabel' }, { a: 'Piano', b: 'Teclas' }, { a: 'Pintor', b: 'Pincel' },
  ],
  dificil: [
    { a: 'Cervantes', b: 'El Quijote' }, { a: 'Lorca', b: 'Bodas de sangre' }, { a: 'Picasso', b: 'Guernica' },
    { a: 'Velázquez', b: 'Las Meninas' }, { a: 'Beethoven', b: 'Novena Sinfonía' }, { a: 'Colón', b: 'América' },
    { a: 'Guadalquivir', b: 'Sevilla' }, { a: 'Tajo', b: 'Toledo' }, { a: 'Ebro', b: 'Zaragoza' },
    { a: 'Manzanares', b: 'Madrid' }, { a: 'Sena', b: 'París' }, { a: 'Támesis', b: 'Londres' },
    { a: 'Tíber', b: 'Roma' }, { a: 'Gaudí', b: 'Sagrada Familia' }, { a: 'Dalí', b: 'Relojes blandos' },
    { a: 'Goya', b: 'La maja desnuda' }, { a: 'Miguel Ángel', b: 'Capilla Sixtina' }, { a: 'Leonardo da Vinci', b: 'La Gioconda' },
    { a: 'Verdi', b: 'La traviata' }, { a: 'Falla', b: 'El amor brujo' }, { a: 'Machado', b: 'Campos de Castilla' },
    { a: 'Magallanes', b: 'Vuelta al mundo' }, { a: 'Alhambra', b: 'Granada' }, { a: 'Giralda', b: 'Catedral de Sevilla' },
  ],
}
