/**
 * src/app/core/data/milestones.ts
 *
 * Cronología de hitos históricos, artísticos y de infraestructura que cubren
 * los 19 países iberoamericanos del atlas (1539–2024), organizados por época.
 */
import type { Hito } from '../models';

export const milestones: Hito[] = [
  // ── Época Virreinal ──────────────────────────────────────────────────────
  {
    year: 1539,
    title: 'Primera Imprenta de América',
    country: 'MX',
    type: 'Arte',
    epoca: 'Época Virreinal',
    desc: 'El obispo Zumárraga y Juan Pablos instalan la primera imprenta del continente en la Ciudad de México.',
    detalle:
      'Autorizada por la Corona española y operada por el impresor italiano Giovanni Paoli (Juan Pablos), la Casa de la Primera Imprenta en América publicó vocabularios indígenas, crónicas y tratados doctrinales en español, náhuatl y latín.',
    impacto: 'Marcó el nacimiento de la industria editorial americana y de la literatura impresa novohispana.',
  },
  {
    year: 1541,
    title: 'Catedral Primada de América',
    country: 'DO',
    type: 'Infraestructura',
    epoca: 'Época Virreinal',
    desc: 'Consagración de la Catedral de Santa María la Menor en Santo Domingo, obra pionera de la arquitectura americana.',
    detalle:
      'Construida en piedra caliza con bóvedas de crucería góticas y portada plateresca renacentista, se convirtió en el primer templo catedralicio erigido en el Nuevo Mundo y modelo constructivo para las capitales virreinales.',
    impacto: 'Hito fundacional del urbanismo y la arquitectura monumental del Caribe hispano.',
  },
  {
    year: 1551,
    title: 'Fundación de la Universidad de San Marcos',
    country: 'PE',
    type: 'Historia',
    epoca: 'Época Virreinal',
    desc: 'Se crea por Real Cédula en Lima la universidad en funcionamiento continuo más antigua de América.',
    detalle:
      'Erigida el 12 de mayo de 1551 en el Convento de Santo Domingo bajo gestión de fray Tomás de San Martín, formó a juristas, médicos, naturalistas y próceres de la independencia sudamericana durante casi cinco siglos.',
    impacto: 'Consolidó a Lima como polo académico e intelectual del Virreinato del Perú.',
  },
  {
    year: 1572,
    title: 'Real Casa de Moneda de Potosí',
    country: 'BO',
    type: 'Infraestructura',
    epoca: 'Época Virreinal',
    desc: 'Se inicia la acuñación sistemática de reales de a ocho al pie del Cerro Rico de Potosí.',
    detalle:
      'Impulsada por el virrey Francisco de Toledo con tecnología hidráulica en la Ribera de los Ingenios, produjo el célebre real de a ocho ("peso fuerte"), moneda aceptada como medio de cambio en América, Europa y Asia.',
    impacto: 'Articuló el primer circuito monetario verdaderamente global desde los Andes.',
  },
  {
    year: 1680,
    title: 'Apogeo de la Escuela Cusqueña',
    country: 'PE',
    type: 'Arte',
    epoca: 'Época Virreinal',
    desc: 'El obispo Mollinedo promueve un intenso mecenazgo que consagra a maestros andinos como Diego Quispe Tito.',
    detalle:
      'Los talleres del Cusco fusionaron técnicas barrocas europeas con iconografía andina, uso profuso de pan de oro ("brocateado") y fauna local, exportando miles de lienzos hacia Quito, Alto Perú, Chile y el Río de la Plata.',
    impacto: 'Representa la síntesis pictórica más influyente del barroco mestizo sudamericano.',
  },
  {
    year: 1783,
    title: 'Real Expedición Botánica del Nuevo Reino de Granada',
    country: 'CO',
    type: 'Historia',
    epoca: 'Época Virreinal',
    desc: 'José Celestino Mutis dirige el mayor inventario científico de flora y fauna tropical del continente.',
    detalle:
      'Durante más de tres décadas, botánicos y dibujantes criollos catalogaron más de 20 000 especies vegetales en láminas de extraordinario rigor artístico y científico, formando a figuras clave de la Ilustración americana como Francisco José de Caldas.',
    impacto: 'Sentó las bases de la ciencia natural moderna y del pensamiento ilustrado en los Andes del norte.',
  },

  // ── Siglo XIX ────────────────────────────────────────────────────────────
  {
    year: 1810,
    title: 'Grito de Dolores',
    country: 'MX',
    type: 'Historia',
    epoca: 'Siglo XIX',
    desc: 'Miguel Hidalgo convoca al levantamiento popular en Guanajuato, iniciando la independencia de México.',
    detalle:
      'En la madrugada del 16 de septiembre de 1810, el llamado en el atrio de Dolores desató una insurgencia que, tras once años de campañas de Morelos, Guerrero e Iturbide, culminó con la soberanía mexicana en 1821.',
    impacto: 'Punto de partida del ciclo independentista en la América septentrional.',
  },
  {
    year: 1821,
    title: 'Batalla de Carabobo',
    country: 'VE',
    type: 'Historia',
    epoca: 'Siglo XIX',
    desc: 'Triunfo decisivo del ejército libertador encabezado por Simón Bolívar que asegura la independencia de Venezuela.',
    detalle:
      'Librada el 24 de junio de 1821 en la sabana de Carabobo, la maniobra envolvente de las divisiones de Páez, Cedeño y Plaza quebró el dominio realista y consolidó la integración de la Gran Colombia.',
    impacto: 'Selló la emancipación venezolana y liberó fuerzas para la campaña del sur.',
  },
  {
    year: 1824,
    title: 'Batalla de Ayacucho',
    country: 'PE',
    type: 'Historia',
    epoca: 'Siglo XIX',
    desc: 'Victoria definitiva en la Pampa de la Quinua que sella la independencia de las repúblicas sudamericanas.',
    detalle:
      'El 9 de diciembre de 1824, el Ejército Unido Libertador comandado por Antonio José de Sucre derrotó a las últimas fuerzas virreinales en el continente, firmándose la Capitulación de Ayacucho.',
    impacto: 'Puso fin al dominio militar colonial en América del Sur.',
  },
  {
    year: 1837,
    title: 'Primer Ferrocarril de Iberoamérica',
    country: 'CU',
    type: 'Infraestructura',
    epoca: 'Siglo XIX',
    desc: 'Se inaugura el tramo ferroviario La Habana–Bejucal en Cuba, primero en todo el mundo hispano.',
    detalle:
      'Inaugurado el 19 de noviembre de 1837 —incluso antes que el primer ferrocarril de la España peninsular—, conectó las zonas productoras con el puerto habanero mediante locomotoras a vapor de última generación.',
    impacto: 'Inauguró la era ferroviaria en América Latina y transformó el transporte agroindustrial.',
  },
  {
    year: 1839,
    title: 'Registro Arqueológico e Ilustrado de Copán',
    country: 'HN',
    type: 'Arte',
    epoca: 'Siglo XIX',
    desc: 'John Lloyd Stephens y Frederick Catherwood documentan con grabados detallados la civilización maya de Copán.',
    detalle:
      'Las detalladas litografías de las estelas, altares y la Escalinata de los Jeroglíficos revelaron al mundo la sofisticación escultórica y arquitectónica del periodo clásico maya en Honduras.',
    impacto: 'Impulsó el estudio moderno de la epigrafía y el arte maya en Mesoamérica.',
  },
  {
    year: 1856,
    title: 'Inauguración del Teatro Solís',
    country: 'UY',
    type: 'Arte',
    epoca: 'Siglo XIX',
    desc: 'Montevideo abre uno de los coliseos líricos y dramáticos más antiguos y prestigiosos de Sudamérica.',
    detalle:
      'Diseñado por Carlo Zucchi con fachada neoclásica y sala elíptica de acústica sobresaliente, se convirtió en escenario esencial de la ópera, el teatro nacional y los grandes debates culturales del Uruguay.',
    impacto: 'Referente patrimonial y escénico ininterrumpido del Cono Sur durante más de 165 años.',
  },
  {
    year: 1888,
    title: 'Publicación de "Azul..." y Auge del Modernismo',
    country: 'NI',
    type: 'Arte',
    epoca: 'Siglo XIX',
    desc: 'El poeta nicaragüense Rubén Darío publica "Azul...", renovando para siempre la lengua española.',
    detalle:
      'Editado en Valparaíso en 1888, el libro de cuentos y poemas introdujo una musicalidad, métrica y sensibilidad estética inéditas, dando origen al primer movimiento literario nacido en América que influyó directamente en España.',
    impacto: 'Transformó la poesía y la prosa hispánicas en ambos lados del Atlántico.',
  },
  {
    year: 1897,
    title: 'Inauguración del Teatro Nacional de Costa Rica',
    country: 'CR',
    type: 'Arte',
    epoca: 'Siglo XIX',
    desc: 'Financiado con un impuesto voluntario al café, San José estrena su joya arquitectónica neoclásica.',
    detalle:
      'Decorado con mármoles europeos, murales alegóricos como "Alegoría del café y el banano" y un sistema mecánico para nivelar el piso de la platea, simbolizó la vocación cívica y cultural de la república centroamericana.',
    impacto: 'Símbolo nacional de identidad artística y patrocinio ciudadano de las artes.',
  },

  // ── Siglo XX ─────────────────────────────────────────────────────────────
  {
    year: 1908,
    title: 'Inauguración del Teatro Colón',
    country: 'AR',
    type: 'Arte',
    epoca: 'Siglo XX',
    desc: 'Buenos Aires inaugura uno de los cinco teatros de ópera con mejor acústica del planeta.',
    detalle:
      'Concebido por Francesco Tamburini, Víctor Meano y Jules Dormal, su sala en herradura para 2 500 espectadores, vitrales y cúpula pintada por Raúl Soldi albergaron a las mayores figuras de la música clásica mundial.',
    impacto: 'Consagró a Buenos Aires como capital cultural y lírica de América Latina.',
  },
  {
    year: 1914,
    title: 'Apertura del Canal de Panamá',
    country: 'PA',
    type: 'Infraestructura',
    epoca: 'Siglo XX',
    desc: 'La vía interoceánica de 80 km une el Atlántico y el Pacífico, redefiniendo el comercio marítimo mundial.',
    detalle:
      'Con su sistema de esclusas escalonadas y el Lago Gatún como embalse artificial, redujo en miles de millas náuticas las rutas entre ambas costas de América, Europa y Asia.',
    impacto: 'Alteró la geopolítica global y consolidó a Panamá como centro logístico internacional.',
  },
  {
    year: 1922,
    title: 'Inicio del Muralismo Mexicano',
    country: 'MX',
    type: 'Arte',
    epoca: 'Siglo XX',
    desc: 'Diego Rivera, David Alfaro Siqueiros y José Clemente Orozco llevan el arte monumental a los muros públicos.',
    detalle:
      'Impulsado por la Secretaría de Educación Pública de José Vasconcelos, el movimiento rescató raíces prehispánicas, narró la historia social en edificios estatales y convirtió al muro en un medio de educación colectiva.',
    impacto: 'Movilizó la plástica latinoamericana del siglo XX con proyección internacional.',
  },
  {
    year: 1945,
    title: 'Premio Nobel de Literatura a Gabriela Mistral',
    country: 'CL',
    type: 'Arte',
    epoca: 'Siglo XX',
    desc: 'La poeta y pedagoga chilena se convierte en la primera autora latinoamericana en recibir el Nobel.',
    detalle:
      'La Academia Sueca distinguió en 1945 su poesía lírica inspirada en emociones profundas y su labor educativa en Chile y México, abriendo paso a la universalización de las letras hispanoamericanas.',
    impacto: 'Primer Premio Nobel de Literatura para Iberoamérica y referente histórico de la mujer en la cultura.',
  },
  {
    year: 1948,
    title: 'Abolición del Ejército en Costa Rica',
    country: 'CR',
    type: 'Historia',
    epoca: 'Siglo XX',
    desc: 'Costa Rica disuelve sus fuerzas armadas permanentes para redirigir el presupuesto hacia educación y salud.',
    detalle:
      'El 1 de diciembre de 1948 se abolió constitucionalmente el ejército como institución permanente, transformando el antiguo Cuartel Bellavista en el Museo Nacional de Costa Rica.',
    impacto: 'Consolidó la estabilidad democrática más prolongada de Centroamérica.',
  },
  {
    year: 1953,
    title: 'Ciudad Universitaria de Caracas',
    country: 'VE',
    type: 'Infraestructura',
    epoca: 'Siglo XX',
    desc: 'Carlos Raúl Villanueva materializa la "Síntesis de las Artes" en el campus moderno de la UCV.',
    detalle:
      'El complejo integró arquitectura brutalista y tropical con obras de Alexander Calder (las célebres Nubes Acústicas del Aula Magna), Fernand Léger, Mateo Manaure y Jesús Soto como un espacio urbano unitario.',
    impacto: 'Declarada Patrimonio Cultural de la Humanidad por la UNESCO en el año 2000.',
  },
  {
    year: 1963,
    title: 'Inauguración del Observatorio de Arecibo',
    country: 'PR',
    type: 'Infraestructura',
    epoca: 'Siglo XX',
    desc: 'Entra en operación en Puerto Rico el radiotelescopio de plato único más grande del mundo durante más de 50 años.',
    detalle:
      'Construido en una depresión kárstica natural con un reflector esférico de 305 metros, permitió descubrir los primeros exoplanetas, estudiar púlsares binarios y emitir el célebre Mensaje de Arecibo de 1974.',
    impacto: 'Colocó a Puerto Rico en la vanguardia de la radioastronomía y la ciencia planetaria.',
  },
  {
    year: 1967,
    title: 'Publicación de "Cien años de soledad"',
    country: 'CO',
    type: 'Arte',
    epoca: 'Siglo XX',
    desc: 'Gabriel García Márquez publica la obra cumbre del realismo mágico y del Boom latinoamericano.',
    detalle:
      'La saga de la familia Buendía en el pueblo mítico de Macondo sintetizó historia, mito y oralidad caribeña, traduciéndose a más de 45 idiomas y valiéndole el Premio Nobel de Literatura en 1982.',
    impacto: 'Obra universal clave de la narrativa contemporánea en lengua española.',
  },
  {
    year: 1978,
    title: 'Quito, Primer Patrimonio Mundial Urbano',
    country: 'EC',
    type: 'Historia',
    epoca: 'Siglo XX',
    desc: 'La UNESCO incluye al Centro Histórico de Quito entre los primeros sitios declarados Patrimonio de la Humanidad.',
    detalle:
      'Junto con Cracovia, Quito inauguró la lista urbana mundial gracias a la excepcional conservación de sus iglesias, conventos y plazas andino-barrocas del siglo XVI al XVIII.',
    impacto: 'Impulsó las políticas modernas de conservación patrimonial en toda América Latina.',
  },
  {
    year: 1979,
    title: 'Antigua Guatemala, Patrimonio de la Humanidad',
    country: 'GT',
    type: 'Historia',
    epoca: 'Siglo XX',
    desc: 'La antigua Capitanía General de Guatemala recibe el reconocimiento mundial por su traza y arquitectura barroca.',
    detalle:
      'Rodeada por los volcanes de Agua, Fuego y Acatenango, conservó su retícula renacentista de 1543, fachadas estucadas, arcos y conventos tras los sismos de Santa Marta de 1773.',
    impacto: 'Consolidó a Guatemala como referente de preservación histórica en Centroamérica.',
  },
  {
    year: 1984,
    title: 'Puesta en Marcha de la Represa de Itaipú',
    country: 'PY',
    type: 'Infraestructura',
    epoca: 'Siglo XX',
    desc: 'Comienza la generación comercial de energía limpia en la central hidroeléctrica binacional sobre el río Paraná.',
    detalle:
      'Construida entre Paraguay y Brasil con 20 unidades generadoras de 700 MW, llegó a cubrir más del 85 % de la demanda eléctrica paraguaya y batió récords mundiales de producción hidroeléctrica acumulada.',
    impacto: 'Transformó a Paraguay en uno de los mayores exportadores mundiales de energía renovable.',
  },
  {
    year: 1992,
    title: 'Acuerdos de Paz de Chapultepec',
    country: 'SV',
    type: 'Historia',
    epoca: 'Siglo XX',
    desc: 'El Salvador firma la paz histórica que pone fin a doce años de conflicto armado y abre la transición democrática.',
    detalle:
      'Suscritos el 16 de enero de 1992 con mediación de las Naciones Unidas, reformaron las instituciones civiles, crearon la Policía Nacional Civil y la Procuraduría de Derechos Humanos.',
    impacto: 'Punto de inflexión institucional y ejemplo de resolución negociada en Centroamérica.',
  },

  // ── Siglo XXI ────────────────────────────────────────────────────────────
  {
    year: 2014,
    title: 'Inauguración de "Mi Teleférico" en La Paz y El Alto',
    country: 'BO',
    type: 'Infraestructura',
    epoca: 'Siglo XXI',
    desc: 'Bolivia estrena la red de transporte urbano por cable más extensa y alta del mundo.',
    detalle:
      'Diseñada para vencer los más de 400 metros de desnivel entre el altiplano de El Alto y la hoyada de La Paz a más de 3 600 m s. n. m., integró diez líneas aéreas eléctricas de baja emisión.',
    impacto: 'Revolucionó la movilidad metropolitana en ciudades de alta montaña.',
  },
  {
    year: 2016,
    title: 'Ampliación del Canal de Panamá',
    country: 'PA',
    type: 'Infraestructura',
    epoca: 'Siglo XXI',
    desc: 'Inauguración del tercer juego de esclusas (Agua Clara y Cocolí) para buques Neopanamax.',
    detalle:
      'Con tinas de reutilización que ahorran 60 % del agua por esclusaje y capacidad para portacontenedores de hasta 14 000 TEU, duplicó la capacidad de carga de la ruta interoceánica.',
    impacto: 'Adaptó el principal corredor marítimo americano al comercio global del siglo XXI.',
  },
  {
    year: 2023,
    title: 'Operación Comercial del Metro de Quito',
    country: 'EC',
    type: 'Infraestructura',
    epoca: 'Siglo XXI',
    desc: 'Entra en servicio la primera línea subterránea de transporte masivo en la capital ecuatoriana.',
    detalle:
      'Con 22 kilómetros y 15 estaciones entre Quitumbe y El Labrador a 2 850 metros de altitud, reduce de más de una hora a apenas 34 minutos el recorrido norte-sur por debajo del Centro Histórico.',
    impacto: 'Modernizó la movilidad sostenible en los Andes ecuatorianos.',
  },
  {
    year: 2024,
    title: 'Inauguración del Megapuerto de Chancay',
    country: 'PE',
    type: 'Infraestructura',
    epoca: 'Siglo XXI',
    desc: 'Perú habilita un terminal multipropósito de aguas profundas orientado al comercio directo entre Sudamérica y Asia.',
    detalle:
      'Con muelles de hasta 17,8 metros de calado capaces de recibir buques de más de 18 000 TEU y un túnel viaducto subterráneo de enlace logístico, recorta hasta en diez días los tiempos marítimos transpacíficos.',
    impacto: 'Posiciona a la costa central peruana como hub portuario estratégico del Pacífico Sur.',
  },
];
