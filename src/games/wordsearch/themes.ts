export interface Theme {
  name: string
  icon: string
  /** MAYÚSCULAS, sin tildes ni espacios (la Ñ se conserva) */
  words: string[]
}

export const THEMES: Theme[] = [
  { name: 'Animales', icon: '🦁', words: ['GATO', 'PERRO', 'CABALLO', 'VACA', 'OVEJA', 'CERDO', 'GALLINA', 'CONEJO', 'TORTUGA', 'ELEFANTE', 'JIRAFA', 'LEON', 'TIGRE', 'DELFIN', 'AGUILA', 'BURRO', 'PATO', 'CIGUEÑA'] },
  { name: 'Frutas', icon: '🍎', words: ['MANZANA', 'PERA', 'UVA', 'NARANJA', 'LIMON', 'FRESA', 'CEREZA', 'MELON', 'SANDIA', 'PLATANO', 'CIRUELA', 'MELOCOTON', 'HIGO', 'KIWI', 'MANGO', 'GRANADA', 'ALBARICOQUE', 'MANDARINA'] },
  { name: 'Ciudades de España', icon: '🏰', words: ['MADRID', 'SEVILLA', 'VALENCIA', 'BARCELONA', 'BILBAO', 'MALAGA', 'GRANADA', 'TOLEDO', 'LEON', 'BURGOS', 'CORDOBA', 'CADIZ', 'VIGO', 'OVIEDO', 'MURCIA', 'SEGOVIA', 'SALAMANCA', 'ZARAGOZA'] },
  { name: 'Oficios', icon: '🛠️', words: ['MEDICO', 'PINTOR', 'CARTERO', 'PANADERO', 'MAESTRO', 'ALBAÑIL', 'HERRERO', 'COCINERO', 'SASTRE', 'PESCADOR', 'CARPINTERO', 'JARDINERO', 'ABOGADO', 'ZAPATERO', 'PASTOR', 'BOMBERO', 'PEINADOR', 'LECHERO', 'CHOFER', 'JUEZ', 'MONJE', 'POETA', 'ACTOR', 'TAXISTA'] },
  { name: 'Flores y plantas', icon: '🌷', words: ['ROSA', 'CLAVEL', 'TULIPAN', 'MARGARITA', 'AZUCENA', 'JAZMIN', 'GIRASOL', 'VIOLETA', 'ORQUIDEA', 'LIRIO', 'AMAPOLA', 'GERANIO', 'HIEDRA', 'LAVANDA', 'ROMERO', 'ALBAHACA', 'HELECHO', 'CACTUS'] },
  { name: 'En la cocina', icon: '🍳', words: ['SARTEN', 'CUCHARA', 'TENEDOR', 'CUCHILLO', 'PLATO', 'VASO', 'OLLA', 'CAZUELA', 'HORNO', 'NEVERA', 'MANTEL', 'JARRA', 'TAZA', 'BANDEJA', 'COLADOR', 'BATIDORA', 'FREGONA', 'SERVILLETA'] },
  { name: 'La familia', icon: '👪', words: ['MADRE', 'PADRE', 'ABUELO', 'ABUELA', 'HIJO', 'HIJA', 'NIETO', 'NIETA', 'HERMANO', 'HERMANA', 'TIO', 'TIA', 'PRIMO', 'PRIMA', 'SOBRINO', 'SUEGRO', 'CUÑADO', 'YERNO'] },
  { name: 'Verduras y hortalizas', icon: '🥕', words: ['TOMATE', 'CEBOLLA', 'PATATA', 'ZANAHORIA', 'LECHUGA', 'PIMIENTO', 'CALABAZA', 'BERENJENA', 'ESPINACA', 'JUDIAS', 'GUISANTES', 'AJO', 'PEPINO', 'COLIFLOR', 'ESPARRAGO', 'ALCACHOFA', 'PUERRO', 'REPOLLO'] },
  { name: 'La casa', icon: '🏠', words: ['SALON', 'COCINA', 'BAÑO', 'DORMITORIO', 'BALCON', 'TERRAZA', 'PASILLO', 'VENTANA', 'PUERTA', 'ESCALERA', 'TEJADO', 'SOTANO', 'CORTINA', 'ALFOMBRA', 'SOFA', 'ARMARIO', 'LAMPARA', 'ESPEJO'] },
  { name: 'Naturaleza', icon: '⛰️', words: ['MONTAÑA', 'RIO', 'LAGO', 'VALLE', 'BOSQUE', 'PRADO', 'DESIERTO', 'VOLCAN', 'CASCADA', 'ISLA', 'COSTA', 'ARROYO', 'CUEVA', 'COLINA', 'SELVA', 'LLANURA', 'ACANTILADO', 'MARISMA'] },
  { name: 'Música', icon: '🎻', words: ['PIANO', 'GUITARRA', 'VIOLIN', 'FLAUTA', 'TAMBOR', 'ARPA', 'TROMPETA', 'ORQUESTA', 'CORO', 'OPERA', 'ZARZUELA', 'BOLERO', 'PASODOBLE', 'VALS', 'TANGO', 'CANCION', 'MELODIA', 'ACORDEON'] },
  { name: 'El cuerpo humano', icon: '🫀', words: ['CABEZA', 'BRAZO', 'MANO', 'DEDO', 'PIERNA', 'RODILLA', 'CODO', 'HOMBRO', 'ESPALDA', 'CUELLO', 'OREJA', 'NARIZ', 'BOCA', 'CORAZON', 'PULMON', 'CINTURA', 'TOBILLO', 'MUÑECA'] },
]
