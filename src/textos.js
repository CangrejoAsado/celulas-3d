// Textos de las células y de sus partes.
// n: nombre · s: explicación sencilla · m: "saber más" · d: esquema · p: pasos del esquema
export const PARTES = {
  membrana: {
    n: 'Membrana plasmática', d: 'membrana',
    s: 'Es la piel de la célula. Separa el interior del exterior y decide qué entra y qué sale, como el portero de una discoteca.',
    m: 'Es una bicapa de fosfolípidos de unos 7 nm de grosor. Las cabezas de los fosfolípidos se llevan bien con el agua y las colas la repelen, así que se ordenan solas en dos capas. El oxígeno y el CO₂ la cruzan directamente; la glucosa y los iones necesitan proteínas que les abran paso.',
    p: ['El oxígeno es pequeño y cruza la membrana sin ayuda.', 'La glucosa no puede sola: pasa por una proteína que hace de puerta.', 'Lo que no encaja en ninguna puerta se queda fuera.'],
  },
  citoplasma: {
    n: 'Citoplasma', d: 'citoplasma',
    s: 'Es todo lo que hay entre la membrana y el núcleo: una especie de gelatina donde flotan las demás piezas. Aquí pasan muchas de las reacciones de la célula.',
    m: 'La parte líquida se llama citosol y es, sobre todo, agua (alrededor del 70 %) con sales, azúcares y muchísimas proteínas. En el citosol ocurre la glucólisis, el primer paso para sacar energía de la glucosa.',
    p: ['Las moléculas se mueven sin parar, chocando unas con otras.', 'Cuando una enzima encuentra su molécula, encajan.', 'La enzima la parte en dos y queda libre para repetir.'],
  },
  citoesqueleto: {
    n: 'Citoesqueleto', d: 'citoesqueleto',
    s: 'Es el esqueleto y la red de carreteras de la célula. Le da forma y por él viajan paquetes de un sitio a otro.',
    m: 'Tiene tres tipos de fibras: microtúbulos (los más gruesos, unos 25 nm), filamentos intermedios (resistencia) y filamentos de actina (los más finos, unos 7 nm, para moverse y cambiar de forma). Las proteínas motoras, como la quinesina, avanzan por los microtúbulos gastando ATP.',
    p: ['Una proteína motora engancha un paquete.', 'Avanza por el microtúbulo paso a paso, gastando energía (ATP).', 'Entrega el paquete en su destino.'],
  },
  nucleo: {
    n: 'Núcleo', d: 'nucleo',
    s: 'Es el centro de control. Guarda el ADN, que es el libro de instrucciones de la célula, y saca copias de las páginas que hacen falta.',
    m: 'Lo rodea una envoltura de dos membranas con miles de poros. Dentro, el ADN está enrollado en proteínas y forma la cromatina. El ADN nunca sale: se copia en ARN mensajero (transcripción) y esa copia es la que cruza el poro.',
    p: ['El ADN se abre por el trozo que hace falta leer.', 'Se copia ese trozo en una hebra nueva: el ARN mensajero.', 'La copia sale por un poro hacia los ribosomas. El ADN se queda dentro.'],
  },
  nucleolo: {
    n: 'Nucléolo', d: 'nucleolo',
    s: 'Es la bola densa que se ve dentro del núcleo. Es el taller donde se montan las piezas de los ribosomas.',
    m: 'No tiene membrana: es una zona donde se juntan ARN ribosómico y proteínas. Allí se forman la subunidad grande y la pequeña, que salen por los poros cada una por su lado. Las células que fabrican muchas proteínas tienen nucléolos más grandes.',
    p: ['El nucléolo fabrica ARN ribosómico y recibe proteínas de fuera.', 'Los junta y monta dos piezas: una grande y una pequeña.', 'Las piezas salen por los poros y se unen fuera, alrededor del ARN mensajero.'],
  },
  ribosomas: {
    n: 'Ribosomas', d: 'ribosoma',
    s: 'Son las impresoras 3D de la célula: leen las instrucciones del núcleo y fabrican proteínas pieza a pieza.',
    m: 'Leen el ARN mensajero de tres en tres letras (codones). Cada codón indica un aminoácido, que trae un ARN de transferencia. Este proceso se llama traducción. Hay ribosomas libres en el citoplasma y otros pegados al retículo rugoso.',
    p: ['El ribosoma se coloca sobre el ARN mensajero.', 'Cada tres letras, llega el aminoácido que toca.', 'Los aminoácidos se enganchan en cadena: eso es una proteína.'],
  },
  rer: {
    n: 'Retículo endoplasmático rugoso', d: 'rer',
    s: 'Son láminas plegadas pegadas al núcleo. Parecen rugosas porque están llenas de ribosomas. Aquí se fabrican y se doblan las proteínas que van a salir de la célula o a la membrana.',
    m: 'Su membrana es continuación de la envoltura del núcleo. Los ribosomas meten la proteína en el interior (el lumen) mientras la fabrican; allí se pliega y se le añaden azúcares. Si está bien hecha, sale en una vesícula hacia el Golgi.',
    p: ['El ribosoma mete la proteína dentro mientras la fabrica.', 'Dentro, la cadena se dobla hasta tener su forma.', 'Sale empaquetada en una burbuja, hacia el aparato de Golgi.'],
  },
  rel: {
    n: 'Retículo endoplasmático liso', d: 'rel',
    s: 'Es una red de tubos sin ribosomas. Fabrica grasas para la célula y ayuda a limpiar sustancias tóxicas.',
    m: 'Sintetiza lípidos de membrana y hormonas esteroideas, y guarda calcio. En las células del hígado abunda, porque allí modifica fármacos y alcohol para poder eliminarlos.',
    p: ['Entran piezas sencillas en los tubos.', 'Las enzimas de la pared las unen y forman lípidos.', 'También cambian los tóxicos para que se puedan eliminar.'],
  },
  golgi: {
    n: 'Aparato de Golgi', d: 'golgi',
    s: 'Es la oficina de correos. Recibe las proteínas, las termina, les pone la dirección y las manda a su sitio.',
    m: 'Es una pila de sacos aplanados (cisternas). Las vesículas llegan por la cara cis y salen por la cara trans. Por el camino se modifican los azúcares de las proteínas, que funcionan como etiqueta de destino: la membrana, el exterior o los lisosomas.',
    p: ['Llega una vesícula desde el retículo y suelta su carga.', 'La carga avanza por los sacos y se va terminando.', 'Sale etiquetada y empaquetada hacia su destino.'],
  },
  mitocondria: {
    n: 'Mitocondria', d: 'mitocondria',
    s: 'Es la central eléctrica. Usa el oxígeno que respiras y la comida para fabricar ATP, la energía que gasta toda la célula.',
    m: 'Tiene dos membranas; la interior se pliega en crestas para tener más superficie. La cadena respiratoria bombea protones y, al volver, estos hacen girar la ATP sintasa, que fabrica el ATP. Tiene su propio ADN, porque desciende de una bacteria que vivió dentro de otra célula.',
    p: ['Entran oxígeno y restos de la glucosa.', 'En las crestas se acumulan protones a un lado de la membrana.', 'Al volver, hacen girar un motor diminuto que fabrica ATP. Sobran agua y CO₂.'],
  },
  lisosoma: {
    n: 'Lisosoma', d: 'lisosoma',
    s: 'Es el centro de reciclaje. Una bolsa con enzimas que deshacen lo que está roto o sobra, para reutilizar las piezas.',
    m: 'Dentro hay unas 50 enzimas distintas que solo funcionan bien en un medio ácido (pH cercano a 5). Así, si una bolsa se rompe, el daño es pequeño. También digiere bacterias que la célula se ha tragado.',
    p: ['Se acerca una bolsa con algo que ya no sirve.', 'Se fusionan y las enzimas lo rompen.', 'Las piezas útiles vuelven a la célula.'],
  },
  peroxisoma: {
    n: 'Peroxisoma', d: 'peroxisoma',
    s: 'Es el equipo de desactivación. Deshace grasas y convierte un residuo peligroso, el agua oxigenada, en agua y oxígeno.',
    m: 'Al oxidar ácidos grasos se produce peróxido de hidrógeno (H₂O₂), que dañaría la célula. La enzima catalasa lo rompe al momento: 2 H₂O₂ → 2 H₂O + O₂.',
    p: ['Al romper grasas aparece agua oxigenada (H₂O₂), que es peligrosa.', 'La enzima catalasa la atrapa.', 'La convierte en agua y oxígeno, que no hacen daño.'],
  },
  centriolos: {
    n: 'Centriolos', d: 'centriolos',
    s: 'Son dos cilindros colocados en cruz. Ayudan a repartir los cromosomas cuando la célula se divide en dos.',
    m: 'Cada uno está hecho de 9 grupos de 3 microtúbulos. Juntos forman el centrosoma, desde donde crecen los microtúbulos. Antes de dividirse se duplican y cada pareja va a un extremo. Las plantas superiores no los tienen y se dividen igual.',
    p: ['Cada pareja de centriolos se va a un extremo.', 'Lanzan fibras que se enganchan a los cromosomas.', 'Las fibras tiran y cada lado se queda con una copia.'],
  },
  pared: {
    n: 'Pared celular', d: 'pared',
    s: 'Es el muro que rodea la membrana. Es rígida, protege a la célula y permite que una planta se mantenga de pie sin huesos.',
    m: 'Está hecha de fibras de celulosa cruzadas y pegadas con otros azúcares como la pectina. Deja pasar agua y sales. Cuando la vacuola se llena, empuja contra la pared: esa presión se llama turgencia.',
    p: ['Entra agua y la célula se hincha.', 'La pared aguanta el empujón.', 'Con esa presión la célula queda firme y no revienta.'],
  },
  plasmodesmos: {
    n: 'Plasmodesmos', d: 'plasmodesmos',
    s: 'Son túneles que atraviesan la pared y conectan una célula con la de al lado. Por ellos comparten agua, azúcar y mensajes.',
    m: 'La membrana de las dos células es continua a través del canal, y por el centro pasa un tubito de retículo llamado desmotúbulo. La planta puede abrirlos o cerrarlos, por ejemplo para frenar a un virus.',
    p: ['Dos células vecinas están separadas por sus paredes.', 'El túnel une los dos citoplasmas.', 'El azúcar y las señales pasan de una a otra.'],
  },
  vacuola: {
    n: 'Vacuola central', d: 'vacuola',
    s: 'Es un depósito de agua enorme que puede ocupar casi toda la célula. Llena, la planta está tiesa; vacía, la planta se pone mustia.',
    m: 'La rodea una membrana llamada tonoplasto. Además de agua guarda sales, azúcares, pigmentos (el morado de algunos pétalos) y desechos. Suele ocupar entre el 30 y el 80 % del volumen, y en algunas células más.',
    p: ['Con agua, la vacuola se llena y empuja la pared.', 'La planta está firme.', 'Sin agua se encoge y la planta se dobla. Por eso hay que regarla.'],
  },
  cloroplasto: {
    n: 'Cloroplasto', d: 'cloroplasto',
    s: 'Es el panel solar. Con luz, agua y CO₂ fabrica azúcar, y de paso suelta el oxígeno que respiramos.',
    m: 'Las pilas de discos verdes son los tilacoides (cada pila es un grana) y contienen clorofila: allí la luz se convierte en ATP y NADPH. En el líquido que los rodea, el estroma, el ciclo de Calvin usa esa energía para montar azúcares. También tiene ADN propio.',
    p: ['La luz llega a los discos verdes, llenos de clorofila.', 'Con esa energía se rompe el agua y se libera oxígeno.', 'El CO₂ del aire se convierte en azúcar.'],
  },
  capsula: {
    n: 'Cápsula', d: 'capsula',
    s: 'Es un abrigo pegajoso que llevan algunas bacterias. Las protege de secarse y hace que las defensas del cuerpo resbalen.',
    m: 'Suele estar hecha de azúcares largos (polisacáridos). Dificulta que los glóbulos blancos la atrapen, así que las bacterias con cápsula suelen causar infecciones más graves. Varias vacunas, como la del neumococo, apuntan justo a ella.',
    p: ['Un glóbulo blanco intenta atrapar la bacteria.', 'La cápsula es resbaladiza y no consigue agarrarla.', 'La bacteria se escapa.'],
  },
  nucleoide: {
    n: 'Nucleoide', d: 'nucleoide',
    s: 'Es la zona donde está el ADN de la bacteria. No hay núcleo: el ADN va suelto, en un solo anillo muy enrollado.',
    m: 'El cromosoma de E. coli tiene unos 4,6 millones de letras y, estirado, mediría alrededor de 1,5 mm: casi mil veces más que la bacteria. Como no hay núcleo, los ribosomas empiezan a leer el ARN mientras todavía se está copiando.',
    p: ['El ADN está suelto en el citoplasma, sin núcleo.', 'Se empieza a copiar en ARN mensajero.', 'Los ribosomas ya fabrican proteínas mientras se copia: por eso es tan rápida.'],
  },
  plasmidos: {
    n: 'Plásmidos', d: 'plasmido',
    s: 'Son anillos pequeños de ADN extra. Llevan trucos útiles, como resistir a un antibiótico, y las bacterias se los pasan entre ellas.',
    m: 'Se copian por su cuenta, aparte del cromosoma. Pasan de una bacteria a otra por conjugación, a través de un pilus. En los laboratorios se usan para que las bacterias fabriquen cosas como la insulina.',
    p: ['Una bacteria tiene un plásmido con un truco útil.', 'Se conecta con otra y le pasa una copia.', 'Ahora las dos lo tienen: así se extiende la resistencia a antibióticos.'],
  },
  flagelo: {
    n: 'Flagelo', d: 'flagelo',
    s: 'Es la hélice con la que nada la bacteria. En su base hay un motor de verdad que la hace girar.',
    m: 'El motor se mueve con protones que cruzan la membrana y puede dar cientos de vueltas por segundo. Si gira en un sentido, avanza recta; si cambia de sentido, da tumbos y elige otra dirección. Así va hacia la comida.',
    p: ['Los protones cruzan el motor y lo hacen girar.', 'El flagelo gira como una hélice y la bacteria avanza.', 'Si el motor cambia de sentido, da un tumbo y toma otro rumbo.'],
  },
  pili: {
    n: 'Fimbrias y pili', d: 'pili',
    s: 'Son pelitos que cubren la bacteria. Le sirven para agarrarse a las superficies, como el velcro.',
    m: 'Las fimbrias son cortas y muchas, y sirven para pegarse a tejidos o formar biopelículas, como la placa de los dientes. Los pili sexuales son más largos, hay pocos y conectan dos bacterias para pasar plásmidos.',
    p: ['La bacteria llega flotando a una superficie.', 'Las fimbrias se pegan a ella.', 'Aguanta aunque pase la corriente, y se juntan más.'],
  },
  yema: {
    n: 'Yema', d: 'yema',
    s: 'Es una levadura hija que está creciendo. En vez de partirse por la mitad, a la levadura le sale un bulto que se acaba separando.',
    m: 'Se llama gemación. El núcleo se divide y uno de los dos pasa a la yema por el cuello. Al separarse queda una cicatriz en la madre. En buenas condiciones, una levadura puede hacerlo cada 90 minutos más o menos.',
    p: ['Sale un bulto en un lado de la levadura.', 'Crece y recibe una copia del núcleo.', 'Se separa: ahora hay dos levaduras.'],
  },
};

const re = {
  ...PARTES.rer, n: 'Retículo endoplasmático',
  s: 'Es una red de láminas y tubos alrededor del núcleo y bajo la membrana. La parte con ribosomas fabrica proteínas; la lisa, grasas.',
};

export const CELULAS = [
  {
    id: 'animal', n: 'Célula animal', corto: 'Animal', t: 'Entre 10 y 30 micras',
    s: 'Es la célula de la que estás hecho tú: tienes unos 30 billones. No tiene pared, así que es blanda y puede cambiar de forma.',
    m: 'Es eucariota: guarda el ADN en un núcleo. No puede fabricar su propio alimento, así que saca la energía de lo que comes. Según su trabajo cambia muchísimo: una neurona, un glóbulo blanco y una célula de la piel son todas animales.',
    dato: ['Tiene núcleo', 'Sin pared', 'Se alimenta de otros'],
    partes: ['membrana', 'citoplasma', 'citoesqueleto', 'nucleo', 'nucleolo', 'ribosomas', 'rer', 'rel', 'golgi', 'mitocondria', 'lisosoma', 'peroxisoma', 'centriolos'],
    fuera: 1, fondo: '#2a0f33', luz: '#ff7a9c',
  },
  {
    id: 'vegetal', n: 'Célula vegetal', corto: 'Vegetal', t: 'Entre 10 y 100 micras',
    s: 'Es la célula de las plantas. Tiene un muro rígido, un gran depósito de agua y paneles solares propios para fabricar su comida.',
    m: 'También es eucariota y comparte casi todo con la animal: núcleo, mitocondrias, Golgi. Las tres diferencias que caen en el examen son la pared celular, los cloroplastos y la vacuola central. A cambio, las plantas superiores no tienen centriolos.',
    dato: ['Tiene núcleo', 'Con pared de celulosa', 'Fabrica su comida'],
    partes: ['pared', 'plasmodesmos', 'membrana', 'citoplasma', 'vacuola', 'cloroplasto', 'nucleo', 'nucleolo', 'ribosomas', 'rer', 'rel', 'golgi', 'mitocondria', 'peroxisoma', 'citoesqueleto'],
    fuera: 3, fondo: '#06302b', luz: '#9be564',
    cambia: {
      mitocondria: { s: 'Sí, las plantas también tienen. El cloroplasto fabrica el azúcar y la mitocondria lo convierte en ATP, la energía que gasta la célula, de día y de noche.' },
      citoesqueleto: { s: 'Son las vías por las que se mueven los paquetes y los cloroplastos. Además, guían dónde se colocan las fibras de la pared.' },
    },
  },
  {
    id: 'bacteria', n: 'Bacteria', corto: 'Bacteria', t: 'Entre 1 y 5 micras',
    s: 'Es la más sencilla y la más antigua: lleva en la Tierra más de 3.500 millones de años. No tiene núcleo ni orgánulos con membrana, y no los necesita.',
    m: 'Es procariota: su ADN va suelto. En un milímetro cabrían unas 500 en fila. Algunas causan enfermedades, pero la mayoría no: hay billones en tu intestino que te ayudan a digerir. En buenas condiciones, E. coli se duplica cada 20 minutos. Este modelo tiene cápsula, flagelos y pili; no todas las bacterias los llevan.',
    dato: ['Sin núcleo', 'Con pared de mureína', 'Se divide muy rápido'],
    partes: ['flagelo', 'pili', 'capsula', 'pared', 'membrana', 'citoplasma', 'nucleoide', 'plasmidos', 'ribosomas'],
    fuera: 5, fondo: '#3a1a08', luz: '#ffb03a',
    cambia: {
      pared: {
        s: 'Es la armadura que le da forma e impide que reviente al llenarse de agua. La penicilina funciona justo porque estropea esta pared.',
        m: 'Está hecha de peptidoglicano (o mureína), una malla de azúcares y proteínas que las células humanas no tienen. Las bacterias Gram positivas la tienen gruesa; las Gram negativas, fina y con una segunda membrana por fuera.',
      },
      membrana: { m: 'Es una bicapa de fosfolípidos, como la nuestra. Como la bacteria no tiene mitocondrias, es aquí donde fabrica casi toda su energía (ATP).' },
      citoplasma: { s: 'Es la gelatina que llena la bacteria. Como no hay compartimentos, todo pasa aquí mezclado: copiar el ADN, fabricar proteínas y sacar energía.' },
      ribosomas: {
        s: 'Son las impresoras 3D de la bacteria: fabrican sus proteínas. Tiene miles y ocupan buena parte de su interior.',
        m: 'Son algo más pequeños que los nuestros (70S en vez de 80S). Esa diferencia es muy útil: algunos antibióticos bloquean los ribosomas de las bacterias sin tocar los tuyos.',
      },
    },
  },
  {
    id: 'levadura', n: 'Hongo (levadura)', corto: 'Levadura', t: 'Entre 3 y 8 micras',
    s: 'Es un hongo de una sola célula. Con ella se hacen el pan y la cerveza: come azúcar y suelta CO₂, que son las burbujas.',
    m: 'Es eucariota, como tú, y de hecho se parece más a una célula animal que a una planta: no hace la fotosíntesis. Tiene pared, pero de glucanos y quitina, el material del caparazón de los insectos. La más conocida es Saccharomyces cerevisiae.',
    dato: ['Tiene núcleo', 'Pared con quitina', 'Se alimenta de otros'],
    partes: ['pared', 'membrana', 'citoplasma', 'nucleo', 'nucleolo', 'ribosomas', 're', 'golgi', 'vacuola', 'mitocondria', 'peroxisoma', 'citoesqueleto', 'yema'],
    fuera: 2, fondo: '#101f4d', luz: '#c9a6ff',
    cambia: {
      pared: {
        s: 'Es una coraza resistente pero algo elástica. La protege y evita que reviente cuando entra agua.',
        m: 'Está hecha de glucanos, proteínas con azúcares y un poco de quitina. No lleva celulosa, a diferencia de las plantas. Muchos medicamentos contra los hongos atacan esta pared.',
      },
      vacuola: {
        n: 'Vacuola', d: 'lisosoma', p: PARTES.lisosoma.p,
        s: 'En los hongos hace de almacén y también de centro de reciclaje: guarda sustancias y deshace lo que sobra.',
        m: 'Hace el trabajo que en tus células hacen los lisosomas: es ácida y tiene enzimas digestivas. Además guarda aminoácidos, fosfato e iones.',
      },
      golgi: { m: 'En esta levadura los sacos no están apilados como en tus células, sino repartidos por el citoplasma. El trabajo es el mismo: terminar, etiquetar y enviar proteínas.' },
      mitocondria: { m: 'Con oxígeno, la usa para sacar mucha energía de la glucosa. Sin oxígeno, la levadura fermenta: obtiene menos energía y produce alcohol y CO₂. Así se hacen la cerveza y el pan.' },
      peroxisoma: { m: 'En la levadura, toda la rotura de ácidos grasos ocurre aquí. El H₂O₂ que se forma lo elimina la catalasa: 2 H₂O₂ → 2 H₂O + O₂.' },
      nucleo: { m: 'Tiene una envoltura con poros, como la nuestra, y 16 cromosomas. Al dividirse, la envoltura no se deshace: el núcleo se estira y se parte entre la madre y la yema.' },
    },
  },
];

export function parte(cel, id) {
  const base = id === 're' ? re : PARTES[id];
  return { id, ...base, ...(cel.cambia?.[id] || {}) };
}
