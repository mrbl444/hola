export type DocumentType = 'Encíclica' | 'Exhortación Apostólica' | 'Declaración';

export interface Chapter {
  id: string;
  title: string;
  content: string[];
}

export interface Summary {
  short: string;
  medium: string;
  keyPoints: string[];
}

export interface Encyclical {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  type: DocumentType;
  description: string;
  color: string;
  summary: Summary;
  chapters: Chapter[];
  vatikanUrl: string;
}

export const encyclicals: Encyclical[] = [
  {
    slug: 'lumen-fidei',
    title: 'Lumen Fidei',
    subtitle: 'La Luz de la Fe',
    date: '29 de junio de 2013',
    type: 'Encíclica',
    description: 'Primera encíclica del Papa Francisco, completada sobre la base del texto del Papa Benedicto XVI, sobre la fe cristiana.',
    color: 'from-amber-700 to-amber-900',
    vatikanUrl: 'https://www.vatican.va/content/francesco/es/encyclicals/documents/papa-francesco_20130629_enciclica-lumen-fidei.html',
    summary: {
      short: 'Lumen Fidei reflexiona sobre la naturaleza de la fe cristiana como luz que ilumina toda la existencia humana, desde la vida personal hasta la construcción de la sociedad.',
      medium: 'La encíclica Lumen Fidei (La Luz de la Fe) fue publicada el 29 de junio de 2013, fiesta de los apóstoles Pedro y Pablo. Aunque firmada por el Papa Francisco, fue en gran parte redactada por su predecesor, el Papa Benedicto XVI, quien había dedicado gran parte de su pontificado a reflexionar sobre la fe, la esperanza y la caridad.\n\nEl documento explora cómo la fe no es una ilusión, una huida de la realidad, sino una luz que ilumina nuestro camino. La fe nace de un encuentro con el Dios vivo que llama al hombre y revela su amor. La fe se transmite de generación en generación dentro de la comunidad eclesial y está íntimamente ligada al amor: "quien ama desea conocer mejor a aquel que ama".\n\nEl texto también aborda la relación entre fe y razón, fe y verdad, fe y bien común, recordando que la fe auténtica transforma la vida y las relaciones humanas.',
      keyPoints: [
        'La fe es luz que ilumina toda la existencia humana',
        'Fe y amor son inseparables: quien ama desea conocer mejor a quien ama',
        'La fe no contradice la razón, sino que la completa',
        'La fe se recibe dentro de la comunidad de la Iglesia',
        'La fe tiene dimensión social y contribuye al bien común',
        'Sin amor, la fe se apaga; sin fe, el amor no llega a su plenitud',
      ],
    },
    chapters: [
      {
        id: 'cap1',
        title: 'I. Hemos creído en el amor',
        content: [
          'La fe cristiana nace del encuentro con Jesucristo, el Hijo de Dios. "Hemos conocido el amor que Dios nos tiene, y hemos creído en él" (1 Jn 4,16). En esta frase de Juan, encontramos el corazón de la fe cristiana: la fe es la respuesta del hombre al amor gratuito de Dios que se ha revelado en Jesucristo.',
          'Quien cree, ve; ve con una luz que ilumina todo el itinerario del camino, porque viene del Cristo resucitado, estrella de la mañana que nunca se pone. La fe no es algo que se posee de una vez para siempre, sino que requiere ser constantemente alimentada y renovada en el encuentro personal con Dios.',
          'Abraham, nuestro padre en la fe, recibió una llamada a salir de su tierra, a abandonar la seguridad de lo conocido para adentrarse en lo desconocido. Esta actitud de apertura y confianza constituye el modelo de toda fe auténtica. La fe de Abraham no era una certeza tranquila, sino una confianza dinámica que lo ponía en camino.',
          'El pueblo de Israel aprendió a conocer a Dios en la historia de su liberación. Dios no es un concepto abstracto, sino el Señor de la historia, el que camina con su pueblo. La fe en este Dios personal es lo que da a Israel su identidad y su misión entre las naciones.',
        ],
      },
      {
        id: 'cap2',
        title: 'II. Si no creéis, no comprenderéis',
        content: [
          'La fe y la razón no son opuestas. Desde los primeros siglos, la fe cristiana se ha comprometido con el pensamiento, ha dialogado con la filosofía, buscando la verdad con todos los instrumentos que la razón puede ofrecer. La fe no teme la razón; la invita, la purifica, la eleva.',
          'La fe nos permite ver la realidad con ojos nuevos. No se trata de una visión ilusoria o escapista, sino de una percepción más profunda de lo real. La fe ve lo que el ojo no puede ver: el amor de Dios que sostiene toda la creación, la dignidad infinita de cada persona humana, la orientación última de la historia hacia su cumplimiento en Dios.',
          'La verdad que la fe conoce no es una verdad meramente privada, sino una verdad que tiene pretensión universal. Jesucristo, en quien la fe cristiana cree, no es solo "verdadero para mí", sino la Verdad que ilumina a todos los hombres. Esto no significa imposición, sino propuesta: la propuesta de una luz que todos pueden recibir libremente.',
          'La conexión entre fe y verdad se vuelve hoy particularmente urgente. Vivimos en una época en que la verdad misma se cuestiona, en que el relativismo parece la única posición intelectualmente honesta. Pero sin verdad no hay amor verdadero; sin verdad, el amor queda reducido a sentimiento, a emoción pasajera.',
        ],
      },
      {
        id: 'cap3',
        title: 'III. Os transmití lo que yo mismo recibí',
        content: [
          'La fe se transmite. No nace espontáneamente en cada individuo, sino que se recibe de otros, se transmite de generación en generación. La Iglesia es la comunidad que conserva y transmite la fe. En este sentido, la fe es siempre eclesial: nadie cree solo, todos creemos juntos.',
          'Los sacramentos son los grandes actos de transmisión de la fe. El Bautismo, especialmente, es el punto de partida del camino cristiano: en él recibimos la fe como don, somos incorporados a la comunidad creyente, comenzamos a ver con los ojos de la fe. La Eucaristía nos alimenta en el camino, nos da la fuerza para vivir lo que creemos.',
          'La Palabra de Dios es el alimento de la fe. La Sagrada Escritura no es solo un libro del pasado, sino la Palabra viva de Dios que habla hoy a cada creyente. Leer la Escritura con fe es dejarse interpelar por Dios, es escuchar su voz que llama, que consuela, que exige.',
          'La oración es el lugar privilegiado de la fe. En la oración, el creyente se pone en contacto directo con Dios, le habla y lo escucha. La oración no es un monólogo del hombre dirigido a un cielo vacío, sino un diálogo real con el Dios vivo que se ha revelado en Cristo.',
        ],
      },
      {
        id: 'cap4',
        title: 'IV. Dios prepara una ciudad para ellos',
        content: [
          'La fe tiene una dimensión social insuprimible. No es solo un asunto privado entre el individuo y Dios, sino que transforma las relaciones humanas, contribuye a la construcción de la sociedad, orienta la historia hacia el bien. La fe es, en este sentido, una fuerza civilizadora de primer orden.',
          'La familia es el primer lugar donde la fe se transmite y se vive. En la familia, los niños aprenden a rezar, a amar, a perdonar. En la familia, la fe se hace vida cotidiana. Por eso, cuidar la familia es cuidar la fe; fortalecer la familia es fortalecer la sociedad.',
          'La fe también ilumina el sufrimiento. Ante el dolor, la enfermedad, la muerte, la fe no ofrece explicaciones fáciles, sino presencia: la presencia del Dios que en Cristo ha asumido nuestro sufrimiento y lo ha transformado desde adentro. La cruz no es el final de la historia, sino el camino hacia la resurrección.',
          'Hacia el final, la fe mira a la vida eterna. No como huida del presente, sino como horizonte que da sentido al presente. La esperanza cristiana es la certeza de que el amor de Dios es más fuerte que la muerte, de que la última palabra de la historia no es el fracaso sino el triunfo del bien.',
        ],
      },
    ],
  },
  {
    slug: 'laudato-si',
    title: "Laudato Si'",
    subtitle: 'Sobre el cuidado de la casa común',
    date: '24 de mayo de 2015',
    type: 'Encíclica',
    description: 'La encíclica sobre el medio ambiente y el cuidado de la creación, que llama a una conversión ecológica integral.',
    color: 'from-green-700 to-green-900',
    vatikanUrl: "https://www.vatican.va/content/francesco/es/encyclicals/documents/papa-francesco_20150524_enciclica-laudato-si.html",
    summary: {
      short: "Laudato Si' es un llamado urgente al cuidado de nuestra casa común, la Tierra, ante la crisis ecológica global producida por el modelo de producción y consumo dominante.",
      medium: "Laudato Si' (Alabado seas), publicada el 24 de mayo de 2015, es una encíclica social sobre el medio ambiente y la ecología. Su título proviene del Cántico del Sol de San Francisco de Asís. Es el primer documento magisterial de peso dedicado íntegramente al cuidado de la creación.\n\nEl Papa Francisco describe la crisis ecológica actual con detalle: el cambio climático, la pérdida de biodiversidad, la contaminación del agua y del aire, el deterioro de la calidad de vida de los más pobres. Insiste en que el problema no es solo técnico sino profundamente moral y espiritual: hemos olvidado nuestra condición de criaturas, de custodios de la creación, no de dueños absolutos.\n\nLa encíclica propone una 'ecología integral' que une la preocupación por el medio ambiente con la justicia social, el cuidado de los pobres y la conversión interior. No basta con cambiar de bombillas: hace falta un cambio profundo de mentalidad y de estilo de vida.",
      keyPoints: [
        "La Tierra es nuestra casa común y está siendo saqueada",
        'El cambio climático afecta desproporcionadamente a los más pobres',
        'La crisis ecológica es síntoma de una crisis moral y espiritual más profunda',
        'Se propone una ecología integral que une naturaleza y justicia social',
        'Se critica el paradigma tecnocrático dominante',
        'Se llama a una conversión ecológica personal y comunitaria',
        'Los países ricos tienen mayor responsabilidad en la solución',
      ],
    },
    chapters: [
      {
        id: 'cap1',
        title: 'I. Lo que le está pasando a nuestra casa',
        content: [
          '"Laudato si, mi Signore" – "Alabado seas, mi Señor", cantaba San Francisco de Asís. En ese hermoso cántico nos recordaba que nuestra casa común es también como una hermana, con la cual compartimos la existencia, y como una madre bella que nos acoge entre sus brazos.',
          'Esta hermana clama por el daño que le provocamos a causa del uso irresponsable y del abuso de los bienes que Dios ha puesto en ella. Hemos crecido pensando que éramos sus propietarios y dominadores, autorizados a expoliarla. La violencia que hay en el corazón humano, herido por el pecado, también se manifiesta en los síntomas de enfermedad que advertimos en el suelo, en el agua, en el aire y en los seres vivientes.',
          'El calentamiento global tiene como consecuencia una cadena de problemas que van desde la pérdida de biodiversidad hasta el aumento del nivel del mar, pasando por sequías, inundaciones y tormentas más intensas. Los científicos han documentado con rigor estas realidades. El problema es que no actuamos con la urgencia que la situación requiere.',
          'Los pobres son los más afectados por la degradación ambiental. Quien vive en zonas de riesgo, quien depende de la lluvia para sus cosechas, quien no tiene recursos para protegerse de las catástrofes climáticas, sufre en carne propia las consecuencias de decisiones que otros toman. La injusticia ambiental y la injusticia social tienen el mismo rostro.',
        ],
      },
      {
        id: 'cap2',
        title: 'II. El Evangelio de la Creación',
        content: [
          'La fe cristiana tiene mucho que decir sobre la ecología. La Biblia comienza con la creación: Dios crea el mundo y lo ve "muy bueno". El ser humano es llamado a custodiar y cultivar el jardín, no a explotarlo sin límites. Esta visión cristiana de la creación es profundamente ecológica.',
          'El ser humano no es el amo absoluto de la creación, sino su custodio. Fuimos colocados en el jardín "para labrarlo y cuidarlo" (Gn 2,15). Esta misión de cuidado es parte constitutiva de nuestra vocación. Descuidar la creación es incumplir nuestra vocación, es pecado.',
          'Cada criatura tiene su propio valor ante Dios, independientemente de su utilidad para el ser humano. El árbol, el animal, la montaña, el río tienen una bondad propia que Dios les ha dado. Destruirlos sin necesidad es un acto de arrogancia que desconoce el orden de la creación.',
          'El Espíritu de Dios llena el mundo. Esta presencia universal del Espíritu invita a contemplar la creación con reverencia. El ecologista cristiano no solo cuida la naturaleza por razones utilitarias, sino porque la ve con los ojos de la fe: como manifestación del amor creador de Dios.',
        ],
      },
      {
        id: 'cap3',
        title: 'III. La raíz humana de la crisis ecológica',
        content: [
          'No basta describir los síntomas de la crisis ecológica; hay que llegar a sus raíces. La crisis ecológica es fundamentalmente una crisis espiritual y moral. Hemos perdido el sentido de la gratuidad, de la contemplación, de los límites. Hemos caído en lo que el Papa llama "el paradigma tecnocrático dominante".',
          'Este paradigma nos lleva a pensar que cualquier problema puede resolverse con más tecnología, que el crecimiento económico sin límites es posible y deseable, que la naturaleza está ahí para ser aprovechada. Es una visión profundamente equivocada que nos ha llevado al callejón sin salida en que nos encontramos.',
          'El relativismo práctico que rige la vida pública y privada en muchos países lleva también a tratar la naturaleza como algo disponible para el uso y abuso humano. Quien no reconoce límites en sí mismo, no reconocerá límites en su relación con la naturaleza. La crisis ecológica y la crisis moral van de la mano.',
          'Una ecología que no integre la justicia social es incompleta. No podemos pedir a los pobres que cuiden la naturaleza si no les damos medios para sobrevivir. La lucha por el clima y la lucha por la justicia social son la misma lucha. No hay ecología sin justicia; no hay justicia sin ecología.',
        ],
      },
      {
        id: 'cap4',
        title: 'IV. Ecología integral',
        content: [
          'La propuesta central de Laudato Si\' es la "ecología integral". Este concepto reconoce la interconexión de todos los sistemas: el ecológico, el económico, el social, el cultural, el ético. No se puede cuidar la naturaleza sin cuidar a las personas; no se puede promover la justicia sin respetar la creación.',
          'La ecología integral incluye también la ecología humana: el cuidado del cuerpo y del espíritu, de las relaciones familiares y comunitarias, de los valores y de la cultura. La degradación del ser humano y la degradación de la naturaleza van siempre de la mano.',
          'Se necesita también una ecología de la vida cotidiana: cómo diseñamos nuestras ciudades, cómo organizamos el trabajo, cómo nos movemos, cómo consumimos. Pequeñas acciones cotidianas tienen consecuencias globales. El cuidado de la casa común comienza en casa.',
          'El principio del bien común adquiere en este contexto una dimensión nueva: el bien común de las generaciones futuras. Tenemos la responsabilidad de dejar a nuestros hijos y nietos un mundo habitable. La justicia intergeneracional es una exigencia ética fundamental en el horizonte ecológico.',
        ],
      },
      {
        id: 'cap5',
        title: 'V. Líneas de orientación y acción',
        content: [
          'La ecología integral requiere cambios en todos los niveles: personal, familiar, local, nacional e internacional. No basta con buenas intenciones; se necesitan estructuras, políticas, acuerdos. Los gobiernos deben regular la actividad económica en función del bien común y de la sostenibilidad ambiental.',
          'Se necesita un diálogo honesto sobre las soluciones. No hay recetas mágicas. La transición ecológica debe ser justa, especialmente para los trabajadores de sectores que deben transformarse. La tecnología puede ayudar, pero no es suficiente sin un cambio de mentalidad.',
          'La educación ecológica es fundamental. Desde la familia, desde la escuela, desde las comunidades religiosas, hay que formar personas capaces de apreciar la belleza de la creación, de vivir con sobriedad, de relacionarse con la naturaleza con respeto y gratitud.',
          'La espiritualidad ecológica, finalmente, es el motor más profundo del cambio. No desde el miedo, sino desde el amor; no desde la culpa, sino desde la gratitud; no desde la obligación, sino desde la conversión. "Laudato si\', mi Signore" es la actitud fundamental del creyente ante la creación.',
        ],
      },
    ],
  },
  {
    slug: 'fratelli-tutti',
    title: 'Fratelli Tutti',
    subtitle: 'Sobre la fraternidad y la amistad social',
    date: '3 de octubre de 2020',
    type: 'Encíclica',
    description: 'Una visión de fraternidad y amistad social para un mundo mejor, rechazando el individualismo y la indiferencia.',
    color: 'from-blue-700 to-blue-900',
    vatikanUrl: 'https://www.vatican.va/content/francesco/es/encyclicals/documents/papa-francesco_20201003_enciclica-fratelli-tutti.html',
    summary: {
      short: 'Fratelli Tutti propone la fraternidad universal y la amistad social como camino para superar el individualismo, la indiferencia y los nacionalismos excluyentes que devastan el mundo.',
      medium: 'Fratelli Tutti (Todos hermanos), publicada el 3 de octubre de 2020, fiesta de San Francisco de Asís, es la tercera encíclica del Papa Francisco. Toma su título de los escritos de San Francisco de Asís, quien se dirigía así a todos sus hermanos y hermanas.\n\nEl documento parte de un diagnóstico sombrío del mundo contemporáneo: un mundo de muros, de indiferencia, de desigualdad creciente. La pandemia de COVID-19, que comenzó mientras el Papa escribía este texto, puso de manifiesto las fragilidades del sistema global y la necesidad de una nueva solidaridad.\n\nFrente a este panorama, el Papa propone la fraternidad y la amistad social como valores fundamentales para reconstruir el mundo. La parábola del Buen Samaritano sirve como guía: todos somos prójimos de todos, tenemos responsabilidad los unos por los otros, no podemos pasar de largo ante el que sufre.',
      keyPoints: [
        'El mundo está fragmentado por muros, miedos y desconfianza',
        'La pandemia reveló nuestra interconexión y fragilidad',
        'La parábola del Buen Samaritano es el modelo de acción social',
        'Se rechaza el individualismo y el populismo excluyente',
        'Se propone la cultura del encuentro frente a la cultura del descarte',
        'Se defiende la función social de la propiedad privada',
        'Se llama a superar la pena de muerte y la guerra',
        'El diálogo es el único camino para construir la paz',
      ],
    },
    chapters: [
      {
        id: 'cap1',
        title: 'I. Las sombras de un mundo cerrado',
        content: [
          '"Fratelli tutti", escribía San Francisco de Asís, dirigiéndose a todos sus hermanos y hermanas. De este modo les proponía un estilo de vida con sabor de Evangelio. Entre ellos quisiera destacar especialmente el que vivió en relación fraterna con todos. Qué feo sería un mundo cerrado, sin horizontes comunes, sin la luz que brilla en el encuentro con el otro.',
          'El sueño de una fraternidad universal parece más lejano que nunca. El mundo se llena de muros: muros físicos en las fronteras, muros mentales en los corazones, muros virtuales en las redes sociales donde cada uno vive en su burbuja. Los discursos del odio proliferan; los migrantes son tratados como enemigos; los pobres son ignorados o despreciados.',
          'La pandemia de COVID-19 vino a evidenciar lo que ya sabíamos pero preferíamos ignorar: somos vulnerables, somos interdependientes, no podemos sobrevivir solos. Pero la pandemia también mostró lo peor y lo mejor del ser humano: el acaparamiento egoísta de unos pocos y la solidaridad heroica de muchos.',
          'El paradigma del mercado total, que convierte todo en mercancía, ha creado una sociedad donde el tener vale más que el ser, donde los vínculos humanos son reemplazados por transacciones, donde la persona es reducida a factor productivo o consumidor. Esta lógica produce desigualdad, soledad, desesperación.',
        ],
      },
      {
        id: 'cap2',
        title: 'II. Un extraño en el camino',
        content: [
          'La parábola del Buen Samaritano (Lc 10,25-37) es el corazón de esta encíclica. Un hombre cae en manos de ladrones, lo golpean y lo dejan medio muerto. Un sacerdote pasa, lo ve y sigue de largo. Un levita hace lo mismo. Pero un samaritano, extranjero y considerado inferior, se detiene, se compadece, lo cuida y lo lleva a un lugar seguro.',
          'Esta parábola nos interpela hoy con una urgencia nueva. ¿Quiénes son los heridos al borde del camino en nuestro mundo? Los migrantes que mueren en el mar o en el desierto. Los niños que mueren de hambre en un mundo que produce más alimentos de los que necesita. Los ancianos abandonados. Los enfermos sin acceso a cuidados. Los presos olvidados.',
          '¿Quiénes somos nosotros en esta parábola? La tentación es identificarnos con el Buen Samaritano. Pero con frecuencia somos el sacerdote o el levita: vemos el problema, pero tenemos prisa, tenemos miedo, tenemos otros asuntos más importantes. O ni siquiera vemos, porque hemos aprendido a mirar hacia otro lado.',
          'El Señor nos pregunta: "¿Cuál de estos tres te parece que fue el prójimo del que cayó en manos de los ladrones?". La respuesta correcta no es el que pertenece a mi grupo, mi religión, mi nación. El prójimo es cualquier ser humano que necesita ayuda. No hay fronteras para la misericordia.',
        ],
      },
      {
        id: 'cap3',
        title: 'III. Pensar y gestar un mundo abierto',
        content: [
          'La apertura al otro no significa perder la propia identidad. Cada pueblo, cada cultura, cada tradición tiene riquezas propias que aportar a la humanidad. El encuentro entre culturas no es amenaza, sino enriquecimiento mutuo. La diversidad es don, no problema.',
          'El amor que trasciende las fronteras tiene un nombre en la tradición cristiana: caridad. Pero también las tradiciones no religiosas conocen este amor universal. La fraternidad humana, basada en la dignidad común de todos los seres humanos, es un valor que puede ser compartido por creyentes y no creyentes.',
          'El desafío es construir estructuras políticas, económicas e internacionales que hagan posible la fraternidad. No basta el voluntarismo individual; se necesitan instituciones justas. Un orden internacional más justo no es utopía, sino tarea urgente que muchos trabajadores, pensadores y políticos de buena voluntad están intentando construir.',
          'La función social de la propiedad privada debe ser recordada. La propiedad privada es un derecho, pero no absoluto. Los bienes de la tierra tienen un destino universal: están para todos los seres humanos, presentes y futuros. La acumulación ilegítima de riqueza en pocas manos es una injusticia que clama al cielo.',
        ],
      },
    ],
  },
  {
    slug: 'evangelii-gaudium',
    title: 'Evangelii Gaudium',
    subtitle: 'La Alegría del Evangelio',
    date: '24 de noviembre de 2013',
    type: 'Exhortación Apostólica',
    description: 'Programa pastoral del pontificado de Francisco: la alegría del Evangelio como motor de la evangelización y la reforma de la Iglesia.',
    color: 'from-yellow-600 to-orange-700',
    vatikanUrl: 'https://www.vatican.va/content/francesco/es/apost_exhortations/documents/papa-francesco_esortazione-ap_20131124_evangelii-gaudium.html',
    summary: {
      short: 'Evangelii Gaudium lanza el programa del pontificado franciscano: una Iglesia en salida, misionera, alegre, pobre y para los pobres, que pone el kerigma en el centro.',
      medium: 'Evangelii Gaudium (La Alegría del Evangelio), publicada el 24 de noviembre de 2013, es la primera gran exhortación apostólica del Papa Francisco y marca el programa de su pontificado. El texto tiene el tono cálido, directo y pastoral que caracteriza al Papa argentino.\n\nEl documento llama a una Iglesia "en salida", que no espera que los alejados vengan sino que va a su encuentro. Critica duramente el "mundanismo espiritual" que hace de la Iglesia un fin en sí misma, y propone un retorno al kerigma, el anuncio fundamental del Evangelio.\n\nEvangelii Gaudium incluye una fuerte crítica al sistema económico dominante, al que llama una "economía que mata". La opción por los pobres no es una opción política, sino una categoría teológica. La alegría es el signo del cristiano auténtico.',
      keyPoints: [
        'La alegría del Evangelio es el primer anuncio cristiano',
        'La Iglesia debe salir de sí misma y evangelizar',
        'Se critica el "mundanismo espiritual" y la autoreferencialidad eclesial',
        'La opción preferencial por los pobres es una categoría teológica',
        'Se critica la economía de la exclusión y la inequidad',
        'El kerigma debe ser el centro del anuncio cristiano',
        'La homilía es un momento privilegiado de evangelización',
        'Se propone una reforma de la Iglesia más sinodal y descentralizada',
      ],
    },
    chapters: [
      {
        id: 'cap1',
        title: 'I. La transformación misionera de la Iglesia',
        content: [
          'La alegría del Evangelio llena el corazón y la vida entera de los que se encuentran con Jesús. Quienes se dejan salvar por Él son liberados del pecado, de la tristeza, del vacío interior, del aislamiento. Con Jesucristo siempre nace y renace la alegría. En esta Exhortación quiero dirigirme a los fieles cristianos para invitarlos a una nueva etapa evangelizadora marcada por esa alegría.',
          'Invito a cada cristiano, en cualquier lugar y situación en que se encuentre, a renovar ahora mismo su encuentro personal con Jesucristo o, al menos, a tomar la decisión de dejarse encontrar por Él, de intentarlo cada día sin descanso. No hay razón para que alguien piense que esta invitación no es para él, porque nadie queda excluido de la alegría que nos trae el Señor.',
          'La Iglesia en salida es la comunidad de discípulos misioneros que primerean, que se involucran, que acompañan, que fructifican y festejan. "Primerear": disculpen el neologismo. La comunidad evangelizadora experimenta que el Señor tomó la iniciativa, la ha primereado en el amor, y por eso ella sabe adelantarse, tomar la iniciativa sin miedo.',
          'Prefiero una Iglesia accidentada, herida y manchada por salir a la calle, antes que una Iglesia enferma por el encierro y la comodidad de aferrarse a las propias seguridades. No quiero una Iglesia preocupada por ser el centro y que termine clausurada en una maraña de obsesiones y procedimientos.',
        ],
      },
      {
        id: 'cap2',
        title: 'II. En la crisis del compromiso comunitario',
        content: [
          'La acedia egoísta es el primer peligro de la vida eclesial. Es una acedia que tiene dos caras: la del cristiano consumidor, que no pone en el centro el encuentro con Jesucristo sino su propio confort espiritual; y la del cristiano que hace de la Iglesia un gueto cultural, enfrentado al mundo moderno.',
          'El gran riesgo del mundo actual, con su múltiple y abrumadora oferta de consumo, es una tristeza individualista que brota del corazón cómodo y avaro, de la búsqueda enfermiza de placeres superficiales, de la conciencia aislada. Cuando la vida interior se clausura en los propios intereses, ya no hay lugar para los demás, ya no entran los pobres.',
          'El mundanismo espiritual, que se esconde detrás de apariencias de religiosidad e incluso de amor a la Iglesia, es buscar, en lugar de la gloria del Señor, la gloria humana y el bienestar personal. Es lo que el Señor reprochaba a los fariseos.',
          'Una de las tentaciones más serias que asfixian el fervor y la audacia es el complejo de inferioridad, que nos lleva a relativizar u ocultar nuestra identidad cristiana y convicciones por un cierto complejo de inferioridad. Esto lleva a una especie de doblez: frente a los que rechazan la fe o son indiferentes, mostramos solo nuestra dimensión humana; frente a los creyentes, adoptamos el lenguaje cristiano.',
        ],
      },
      {
        id: 'cap3',
        title: 'III. El anuncio del Evangelio',
        content: [
          'Toda la renovación de la Iglesia tiene que tener como objetivo que el anuncio sea más vivo, más profundo, más capaz de tocar el corazón humano. La evangelización no es proselitismo, es atracción. La Iglesia crece no por reclutamiento sino por "atracción".',
          'Hay una jerarquía de verdades, según el Catecismo de la Iglesia Católica. Esto es válido también para el anuncio de la fe. Cuando predicamos, cuando catequizamos, cuando enseñamos, hay que poner en el centro el kerigma: Jesucristo te ama, dio su vida para salvarte, y ahora vive glorioso a tu lado cada día.',
          'La homilía es la piedra de toque para calibrar la cercanía y la capacidad de encuentro de un pastor con su pueblo. Pido que la preparación de la homilía sea un ministerio pastoral tan importante que se le dedique tiempo prolongado de estudio, oración, reflexión y creatividad pastoral.',
          'Una evangelización que ilumina los nuevos caminos para la Iglesia requiere una opción clara: anunciar que Jesús está vivo y que vale la pena conocerlo, seguirlo y entregarse a Él. Los métodos cambian, los estilos se adaptan, pero la esencia del anuncio es siempre la misma: Jesucristo, muerto y resucitado.',
        ],
      },
    ],
  },
  {
    slug: 'amoris-laetitia',
    title: 'Amoris Laetitia',
    subtitle: 'La Alegría del Amor',
    date: '19 de marzo de 2016',
    type: 'Exhortación Apostólica',
    description: 'Sobre el amor en la familia, fruto del Sínodo sobre la Familia. Aborda con misericordia las situaciones familiares complejas.',
    color: 'from-rose-600 to-rose-900',
    vatikanUrl: 'https://www.vatican.va/content/francesco/es/apost_exhortations/documents/papa-francesco_esortazione-ap_20160319_amoris-laetitia.html',
    summary: {
      short: 'Amoris Laetitia celebra la belleza del amor conyugal y familiar, y propone una pastoral de misericordia y acompañamiento para las familias en situaciones complejas.',
      medium: 'Amoris Laetitia (La Alegría del Amor), publicada el 19 de marzo de 2016, fiesta de San José, es el resultado del Sínodo de los Obispos sobre la Familia (2014-2015). Es el documento magisterial más extenso sobre la familia desde Familiaris Consortio (1981).\n\nEl Papa Francisco hace una lectura del himno al amor de 1 Corintios 13 aplicada a la vida conyugal y familiar, mostrando cómo el amor verdadero es concreto, paciente, misericordioso. Dedica un capítulo entero a la educación de los hijos y otro a la espiritualidad familiar.\n\nEl capítulo más discutido es el VIII, sobre las situaciones "irregulares" (divorciados vueltos a casar, convivientes, etc.). El Papa propone una pastoral de discernimiento, caso por caso, con la orientación de un pastor, en lugar de aplicar reglas generales de forma mecánica.',
      keyPoints: [
        'El amor conyugal es camino de santidad',
        'El himno al amor de 1 Cor 13 es guía para la vida familiar',
        'Los hijos tienen derecho a ser educados por sus padres',
        'Las familias heridas necesitan acompañamiento, no condena',
        'El discernimiento pastoral supera el legalismo',
        'La conciencia individual tiene un papel central en las decisiones morales',
        'La misericordia no elimina las exigencias del Evangelio',
      ],
    },
    chapters: [
      {
        id: 'cap1',
        title: 'I. A la luz de la Palabra',
        content: [
          'La Biblia está llena de familias, de generaciones, de historias de amor y de crisis familiares. Desde el primer capítulo del Génesis, donde Dios crea al ser humano varón y mujer, hasta el último libro del Apocalipsis, donde la humanidad aparece como la Esposa del Cordero, la familia es una constante de la Escritura.',
          'La familia es, ante todo, un amor. No una institución jurídica, aunque también lo sea; no solo un conjunto de personas, aunque también lo sea; sino sobre todo un amor, un vínculo de personas que se quieren, que se cuidan, que se perdonan, que crecen juntas. Este amor es reflejo del amor de Dios.',
          'El himno al amor de San Pablo (1 Cor 13) es la mejor descripción que existe del amor conyugal. La paciencia, la benignidad, la no envidia, la no jactancia, el no irritarse, el no guardar rencor, el aguantar todo, el esperar todo: cada una de estas actitudes describe al cónyuge que ama de verdad.',
          'El amor entre hombre y mujer en el matrimonio no es solo una realidad natural, sino una vocación, una llamada de Dios. Dios mismo ha creado el amor, ha inscrito en el corazón humano la capacidad de amar y ser amado. El matrimonio cristiano es sacramento: hace visible el amor de Cristo por su Iglesia.',
        ],
      },
      {
        id: 'cap2',
        title: 'II. Realidad y desafíos de las familias',
        content: [
          'No podemos ignorar las dificultades reales de las familias de hoy. La presión económica, el trabajo excesivo, la movilidad geográfica, el impacto de las tecnologías digitales, el individualismo cultural: todo esto pesa sobre las familias y las fragiliza. Hay que mirar la realidad con ojos limpios.',
          'La soledad afectiva es una de las grandes plagas de nuestra época. Paradójicamente, en el tiempo en que más conectados estamos digitalmente, más solos nos sentimos emotivamente. Muchas personas llegan al matrimonio sin haber aprendido a comunicarse de verdad, a gestionar los conflictos, a construir una intimidad profunda.',
          'La Iglesia debe estar cerca de las familias en sus dificultades, no para juzgar sino para acompañar. El ideal evangélico del matrimonio permanente y fiel no debe convertirse en un peso aplastante para quien ha fracasado. Jesús no condenó a la mujer adúltera, sino que le dijo: "Ve y no peques más".',
          'La multiplicidad de situaciones familiares que se presentan hoy pide una pastoral diferenciada. No todas las situaciones son iguales; no todas requieren la misma respuesta. La Iglesia, como buena madre, cuida a sus hijos según sus necesidades reales, no según esquemas prefabricados.',
        ],
      },
    ],
  },
  {
    slug: 'gaudete-et-exsultate',
    title: 'Gaudete et Exsultate',
    subtitle: 'Sobre la llamada a la santidad en el mundo actual',
    date: '19 de marzo de 2018',
    type: 'Exhortación Apostólica',
    description: 'Sobre la santidad ordinaria en la vida cotidiana, los enemigos de la santidad y las Bienaventuranzas como camino.',
    color: 'from-purple-700 to-purple-900',
    vatikanUrl: 'https://www.vatican.va/content/francesco/es/apost_exhortations/documents/papa-francesco_esortazione-ap_20180319_gaudete-et-exsultate.html',
    summary: {
      short: 'Gaudete et Exsultate llama a todos los bautizados a la santidad como vocación universal, no reservada a unos pocos sino accesible en la vida ordinaria de cada día.',
      medium: 'Gaudete et Exsultate (Alegraos y regocijaos), publicada el 19 de marzo de 2018, es una exhortación apostólica sobre la santidad en el mundo actual. Su título proviene del Evangelio de Mateo (5,12), de las palabras con que Jesús concluye cada bienaventuranza.\n\nEl Papa Francisco quiere hablar de la santidad no como algo heroico y excepcional, sino como la vocación ordinaria de todo bautizado. La santidad no es solo de los canonizados; hay también una santidad de la puerta de al lado, la de las personas que viven con fidelidad y amor su vocación cotidiana.\n\nEl documento identifica dos peligros actuales para la santidad: el gnosticismo (que hace de la fe un ejercicio intelectual) y el pelagianismo (que confía en las propias fuerzas). Propone las Bienaventuranzas como el retrato de Jesús y el camino de la santidad.',
      keyPoints: [
        'Todos los bautizados están llamados a la santidad',
        'Existe una santidad de la puerta de al lado en la vida cotidiana',
        'El gnosticismo y el pelagianismo son los dos grandes enemigos actuales de la santidad',
        'Las Bienaventuranzas son el retrato de Jesús y el camino cristiano',
        'Mateo 25 (el juicio final) define al cristiano auténtico',
        'La oración, la comunidad y el discernimiento son pilares de la vida santa',
        'La santidad tiene siempre dimensión social y comunitaria',
      ],
    },
    chapters: [
      {
        id: 'cap1',
        title: 'I. La llamada a la santidad',
        content: [
          '"Alegraos y regocijaos" (Mt 5,12), dice Jesús a los que son perseguidos o humillados por su causa. El Señor lo pide todo, y lo que ofrece es la vida verdadera, la felicidad para la cual fuimos creados. Él quiere que seamos santos y no espera que nos conformemos con una existencia mediocre, aguada, licuada.',
          'La santidad no es algo que viene de afuera, una especie de disfraz. Está en la misma raíz de nuestra vocación cristiana. Cada cristiano está llamado a ser santo en su lugar, en su trabajo, en su familia, en sus relaciones. La santidad no es para una elite; es para todos.',
          'En la Iglesia hay muchos santos y santas que no están canonizados. Hay madres de familia que crían a sus hijos con amor y paciencia, padres que van al trabajo cada día para dar de comer a sus familias, ancianos que rezan por los suyos, jóvenes que se comprometen con los más necesitados. Todos estos son santos de la puerta de al lado.',
          'No debemos desanimarnos por nuestros límites y pecados. La santidad no es perfección moral alcanzada por nuestro esfuerzo, sino apertura a la gracia de Dios. El santo no es quien nunca cae, sino quien se levanta cada vez que cae, confiando en el amor misericordioso de Dios.',
        ],
      },
      {
        id: 'cap2',
        title: 'II. Dos enemigos sutiles de la santidad',
        content: [
          'El gnosticismo es la primera tentación: hacer de la fe un ejercicio intelectual, una gnosis, un conocimiento esotérico reservado a los más cultivados. El gnóstico privilegia las ideas y los conceptos sobre el encuentro concreto con Dios y con el prójimo. Cree saber más que los demás; se alimenta del análisis y la crítica.',
          'El pelagianismo es la segunda tentación: confiar en las propias fuerzas, en la propia voluntad, en el propio esfuerzo. El pelagiano cree que puede salvarse por sus méritos, que es suficiente cumplir las normas, que Dios premia al que se esfuerza. No necesita la gracia; se basta a sí mismo.',
          'Estos dos peligros, señalados por los padres de la Iglesia hace siglos, están muy presentes en la vida cristiana actual. A veces en forma individual: el cristiano que se siente superior por sus conocimientos teológicos, o el que confía en sus prácticas devocionales como garantía de salvación. A veces en forma grupal: las comunidades que se cierran en sus certezas.',
          'La santidad, en cambio, es siempre don de Dios. Nace de la oración, del encuentro con Jesucristo, de la apertura a su Espíritu. No depende de nuestra inteligencia ni de nuestra voluntad, sino de nuestra disponibilidad a dejarnos amar y transformar por Dios.',
        ],
      },
    ],
  },
  {
    slug: 'christus-vivit',
    title: 'Christus Vivit',
    subtitle: 'Cristo vive',
    date: '25 de marzo de 2019',
    type: 'Exhortación Apostólica',
    description: 'Dirigida a los jóvenes, fruto del Sínodo sobre los Jóvenes. Anima a los jóvenes a encontrarse con el Cristo vivo.',
    color: 'from-cyan-600 to-cyan-900',
    vatikanUrl: 'https://www.vatican.va/content/francesco/es/apost_exhortations/documents/papa-francesco_esortazione-ap_20190325_christus-vivit.html',
    summary: {
      short: 'Christus Vivit es el mensaje del Papa Francisco a los jóvenes: Cristo vive y quiere encontrarse con ellos donde están, acompañarlos en sus búsquedas y darles sentido.',
      medium: 'Christus Vivit (Cristo vive), publicada el 25 de marzo de 2019, es el resultado del Sínodo de los Obispos sobre los Jóvenes (2018). El Papa habla directamente a los jóvenes, con su lenguaje cercano y afectuoso.\n\nEl documento parte de la afirmación central: Cristo vive. No es un personaje del pasado, sino el Resucitado que vive hoy y quiere encontrarse con cada joven. Cristo mismo fue joven, vivió la adolescencia y la juventud, conoció desde adentro las dudas, los sueños y los desafíos de esa etapa de la vida.\n\nEl Papa anima a los jóvenes a no dejarse robar la esperanza, a comprometerse en la Iglesia y en la sociedad, a buscar su vocación. También habla con crudeza de los abusos en la Iglesia y del dolor que han causado, pidiendo perdón.',
      keyPoints: [
        'Cristo es joven y vive hoy, no es figura del pasado',
        'Los jóvenes no deben dejar que nadie les robe la esperanza',
        'La vocación es un llamado personalísimo de Dios a cada uno',
        'Los abusos en la Iglesia son un escándalo que pide conversión',
        'La Iglesia necesita a los jóvenes para renovarse',
        'María, la joven de Nazaret, es modelo para los jóvenes',
        'La cultura del descarte afecta especialmente a los jóvenes',
      ],
    },
    chapters: [
      {
        id: 'cap1',
        title: 'I. Lo que la Palabra de Dios dice a los jóvenes',
        content: [
          'Jesús, el eterno joven, quiere que tengas vida y que la tengas en abundancia. Él te quiere feliz. Cristo vive y quiere que estés vivo. Cuando vayas a buscarlo, hallarás que Él ya te esperaba a ti. Cuando lo escuches, descubrirás que Él te había hablado antes de que tú pudieras escuchar.',
          'Cristo fue joven. Fue adolescente y aprendió el oficio de José. Fue joven cuando comenzó su ministerio público. Conoció desde adentro la alegría y la inquietud de los años jóvenes. No mira a los jóvenes desde afuera; los ha conocido desde adentro, desde su propia experiencia humana.',
          'En la Biblia hay muchos jóvenes que Dios llamó y que respondieron con generosidad. Jeremías, que dijo que era demasiado joven para profetizar y Dios le respondió que no pusiera excusas. Samuel, que escuchó la voz de Dios en el silencio de la noche. María, que con su joven corazón dijo sí a un proyecto que no comprendía del todo pero en el que confiaba.',
          'No dejes que nadie te diga que la juventud es una etapa de preparación para lo que viene después. La juventud es una etapa de la vida en sí misma, con sus dones propios, sus preguntas propias, su modo propio de vivir y de amar. Vívela con plenitud.',
        ],
      },
      {
        id: 'cap2',
        title: 'II. Lo que la Iglesia dice a los jóvenes',
        content: [
          'Quiero pedirles perdón por los escándalos que han ocurrido en muchos lugares, como los abusos contra menores. Pido perdón por los casos en que personas de la Iglesia han abusado de la confianza de los jóvenes y de los niños. Es una vergüenza que pedimos perdón por ella y que nos exige una conversión radical.',
          'La Iglesia necesita que los jóvenes les digan dónde están fallando, les señalen los caminos nuevos, los interpelen. El Papa necesita a los jóvenes que le digan la verdad. Una Iglesia sin jóvenes es una Iglesia que va hacia atrás; una Iglesia con jóvenes es una Iglesia que puede enfrentar el futuro.',
          'Quiero animarlos a comprometerse en la Iglesia y en la sociedad, cada uno desde su lugar y su vocación. No esperen a ser perfectos para comprometerse; el Señor llama a personas imperfectas y trabaja con ellas. Lo que necesita de ustedes es su disponibilidad, su generosidad, su entusiasmo.',
          'María de Nazaret era joven cuando el ángel se le apareció. Tenía sus dudas, sus preguntas. Pero dijo sí. Ese sí joven y confiado de María cambió la historia del mundo. El sí que ustedes digan hoy también puede cambiar su historia y la historia de muchos.',
        ],
      },
    ],
  },
  {
    slug: 'querida-amazonia',
    title: 'Querida Amazonia',
    subtitle: 'Sobre la Amazonia y sus pueblos',
    date: '2 de febrero de 2020',
    type: 'Exhortación Apostólica',
    description: 'Fruto del Sínodo sobre la Amazonia, expresa los sueños del Papa para la región: ecológico, cultural, social y eclesial.',
    color: 'from-emerald-600 to-emerald-900',
    vatikanUrl: 'https://www.vatican.va/content/francesco/es/apost_exhortations/documents/papa-francesco_esortazione-ap_20200202_querida-amazonia.html',
    summary: {
      short: 'Querida Amazonia expresa cuatro sueños del Papa Francisco para la Amazonia: una región que luche por los derechos de los pobres, preserve su riqueza natural, defienda su cultura y tenga una Iglesia de rostro amazónico.',
      medium: 'Querida Amazonia, publicada el 2 de febrero de 2020, es la exhortación apostólica resultado del Sínodo Especial para la Amazonia (octubre 2019). La Amazonia es presentada como lugar teológico: no solo un territorio a evangelizar, sino una fuente de revelación sobre Dios y sobre el ser humano.\n\nEl Papa propone cuatro grandes sueños para la región: sueño social (justicia para los pobres), sueño cultural (respeto a las culturas indígenas), sueño ecológico (cuidado de la biodiversidad amazónica), y sueño eclesial (una Iglesia con rostro amazónico, inculturada).\n\nEl documento fue muy esperado por sus posibles pronunciamientos sobre el sacerdocio de hombres casados (los llamados "viri probati"), pero el Papa optó por no hacer ese paso, generando debate sobre la cuestión del ministerio ordenado en zonas sin acceso a la Eucaristía.',
      keyPoints: [
        'La Amazonia es un lugar teológico donde Dios se revela',
        'Cuatro sueños: social, cultural, ecológico y eclesial',
        'Los pueblos indígenas tienen una sabiduría propia que la Iglesia debe aprender',
        'La biodiversidad amazónica es patrimonio de la humanidad',
        'Se pide una Iglesia con rostro amazónico e inculturada',
        'La deforestación y la explotación son crímenes contra la humanidad',
        'Las comunidades indígenas tienen derecho a su tierra y su cultura',
      ],
    },
    chapters: [
      {
        id: 'cap1',
        title: 'I. Un sueño social',
        content: [
          'Quiero una Amazonia que luche por los derechos de los más pobres, de los pueblos originarios, de los últimos, donde su voz sea escuchada, donde su dignidad sea promovida, donde sus valores propios sean reconocidos y donde su bienestar integral, material y espiritual, sea garantizado.',
          'Los pueblos indígenas de la Amazonia han vivido durante siglos en armonía con la naturaleza. Han desarrollado una sabiduría propia sobre la tierra, sobre las plantas, sobre las estaciones, sobre las relaciones entre los seres vivos. Esta sabiduría no es solo folclore; es un conocimiento profundo que la humanidad necesita.',
          'Las empresas mineras, madereras y agroindustriales que entran en la Amazonia destruyen no solo la naturaleza, sino también las culturas y las comunidades. La deforestación tiene un nombre y apellido: es la codicia de unos pocos que destruye el futuro de todos. No es desarrollo; es depredación.',
          'El Estado tiene la responsabilidad de proteger a los pueblos indígenas y sus territorios. No basta con declarar zonas protegidas en los mapas; hay que defenderlas en la realidad. Los defensores de la tierra y del medioambiente que son amenazados, perseguidos y asesinados son mártires de nuestro tiempo.',
        ],
      },
    ],
  },
  {
    slug: 'laudate-deum',
    title: 'Laudate Deum',
    subtitle: 'Sobre la crisis climática',
    date: '4 de octubre de 2023',
    type: 'Exhortación Apostólica',
    description: 'Actualización urgente de Laudato Si\' ante la aceleración de la crisis climática y el fracaso de las cumbres internacionales.',
    color: 'from-teal-600 to-teal-900',
    vatikanUrl: 'https://www.vatican.va/content/francesco/es/apost_exhortations/documents/20231004-laudate-deum.html',
    summary: {
      short: "Laudate Deum es un grito de urgencia ante la crisis climática que se acelera: los datos científicos son incontrovertibles, las respuestas políticas son insuficientes y el tiempo se acaba.",
      medium: "Laudate Deum (Alabad a Dios), publicada el 4 de octubre de 2023, es una actualización urgente de Laudato Si' (2015). Fue publicada en vista de la COP28 de Dubai, con la intención de presionar a los líderes mundiales a tomar decisiones más valientes y vinculantes sobre el cambio climático.\n\nEl Papa cita datos científicos actualizados sobre el calentamiento global, más graves que los disponibles en 2015. Critica con dureza a quienes niegan el cambio climático o minimizan su gravedad, calificándolo de pensamiento 'obtuso'. También señala el fracaso de las cumbres climáticas anteriores, que han producido compromisos insuficientes o directamente incumplidos.\n\nEl documento hace una crítica al paradigma tecnocrático dominante, que confía en la tecnología para resolver el problema climático sin cuestionar el modelo de producción y consumo. Destaca el papel de los países ricos y de las grandes empresas en la generación del problema y en la responsabilidad de la solución.",
      keyPoints: [
        'La crisis climática se ha acelerado desde Laudato Si\' (2015)',
        'Los datos científicos sobre el calentamiento son incontrovertibles',
        'Los negacionistas climáticos son criticados duramente',
        'Las cumbres climáticas anteriores han sido insuficientes',
        'Los países ricos tienen mayor responsabilidad',
        'La tecnología sola no es la solución; se necesita cambio de modelo',
        'La COP28 debe producir compromisos vinculantes y ambiciosos',
        'El tiempo para actuar se acaba',
      ],
    },
    chapters: [
      {
        id: 'cap1',
        title: 'I. La crisis climática',
        content: [
          'Hace unos ocho años he publicado la encíclica Laudato Si\', donde exponía las preocupaciones que comparto con tantos científicos, filósofos, teólogos y organizaciones sociales acerca de la dramática situación de nuestro planeta, que queda expuesto a una serie de riesgos que derivan de la actividad humana.',
          'El cambio climático es real, es causado por la actividad humana y representa una amenaza existencial para la humanidad. Esto ya no está en debate entre los científicos. El consenso científico es abrumador. Quienes lo niegan están en el mismo nivel que quienes niegan la redondez de la Tierra.',
          'Los eventos climáticos extremos se han multiplicado desde 2015. Sequías, inundaciones, huracanes, incendios forestales de una magnitud nunca vista. El Mediterráneo arde en verano; Australia sufrió incendios catastróficos; el Sahel se desertifica; los glaciares retroceden en todo el mundo. Estas no son anécdotas; son el nuevo patrón climático.',
          'Los países más pobres, que menos han contribuido al problema, son los que más sufren sus consecuencias. Esta injusticia climática es una de las formas más graves de injusticia del mundo actual. Los que han contaminado más tienen la responsabilidad moral de ayudar más a los que sufren las consecuencias.',
        ],
      },
    ],
  },
  {
    slug: 'fiducia-supplicans',
    title: 'Fiducia Supplicans',
    subtitle: 'Sobre la bendición de parejas en situación irregular',
    date: '18 de diciembre de 2023',
    type: 'Declaración',
    description: 'Declaración del Dicasterio para la Doctrina de la Fe, aprobada por el Papa, sobre la posibilidad de bendecir parejas en situación irregular.',
    color: 'from-indigo-600 to-indigo-900',
    vatikanUrl: 'https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_ddf_doc_20231218_fiducia-supplicans_sp.html',
    summary: {
      short: 'Fiducia Supplicans permite bendiciones pastorales, espontáneas y no ritualizadas, a parejas en situación irregular, sin aprobar su unión, respondiendo a su petición de cercanía de Dios.',
      medium: 'Fiducia Supplicans (La confianza suplicante), publicada el 18 de diciembre de 2023 por el Dicasterio para la Doctrina de la Fe y aprobada por el Papa Francisco, es una declaración sobre las bendiciones de parejas en situación irregular y del mismo sexo.\n\nEl documento hace una distinción crucial entre bendiciones litúrgicas y ritualizadas (que están reservadas a lo que la Iglesia aprueba) y bendiciones pastorales y espontáneas (que pueden darse a cualquier persona que busca la gracia de Dios). En el segundo sentido, se permite bendecir a parejas en situación irregular, sin aprobar su unión.\n\nLa declaración generó un debate intenso en la Iglesia. Algunos episcopados africanos y del este de Europa expresaron reservas o rechazo. El Papa respondió aclarando que la intención es pastoral y misericordiosa, no doctrinal. La discusión sobre la recepción diferenciada de un documento del magisterio universal fue en sí misma significativa.',
      keyPoints: [
        'Distinción entre bendiciones litúrgicas (ritualizadas) y pastorales (espontáneas)',
        'Las bendiciones pastorales pueden darse a parejas en situación irregular',
        'La bendición no aprueba la unión, sino que responde a la petición de gracia',
        'La doctrina del matrimonio no cambia',
        'El documento generó debates y resistencias en algunas Iglesias locales',
        'La misericordia pastoral se distingue del cambio doctrinal',
      ],
    },
    chapters: [
      {
        id: 'cap1',
        title: 'I. El significado de las bendiciones',
        content: [
          'La Iglesia siempre ha entendido la bendición como un gesto de Dios que se inclina sobre su pueblo, que lo cuida, que le desea el bien. Bendecir no es aprobar; es invocar la bondad de Dios sobre una persona, una situación, un objeto. La bendición viene de Dios y va hacia el necesitado.',
          'Hay que distinguir entre dos tipos de bendición. Las bendiciones litúrgicas, que son parte de los ritos sacramentales y que la Iglesia otorga en el contexto de sus celebraciones, siguiendo normas precisas. Y las bendiciones pastorales y espontáneas, que los sacerdotes y los fieles dan en las situaciones cotidianas, como gesto de cercanía y de amor.',
          'Cuando alguien se acerca a pedir una bendición, está expresando su necesidad de Dios, su reconocimiento de que necesita ayuda, su confianza en la misericordia divina. Esta actitud de humildad y de fe merece siempre una respuesta positiva de la Iglesia.',
          'La misericordia de Dios no tiene condiciones. Dios bendice a los pecadores, a los imperfectos, a los que están en camino. La historia de la salvación está llena de bendiciones de Dios a personas que no merecían, humanamente hablando, esa bendición. No porque Dios ignore el pecado, sino porque su amor es más grande que el pecado.',
        ],
      },
    ],
  },
  {
    slug: 'dilexit-nos',
    title: 'Dilexit Nos',
    subtitle: 'Sobre el amor humano y divino del Corazón de Jesús',
    date: '24 de octubre de 2024',
    type: 'Encíclica',
    description: 'Cuarta encíclica de Francisco sobre la devoción al Sagrado Corazón de Jesús y su relevancia para el mundo actual.',
    color: 'from-red-700 to-red-900',
    vatikanUrl: 'https://www.vatican.va/content/francesco/es/encyclicals/documents/20241024-enciclica-dilexit-nos.html',
    summary: {
      short: 'Dilexit Nos redescubre la devoción al Sagrado Corazón de Jesús como camino de amor, misericordia y ternura para un mundo que ha olvidado el corazón.',
      medium: 'Dilexit Nos (Nos amó), publicada el 24 de octubre de 2024, es la cuarta encíclica del Papa Francisco. En ella redescubre y actualiza la devoción al Sagrado Corazón de Jesús, una de las más populares de la historia de la Iglesia, que en el siglo XX había perdido centralidad.\n\nEl título viene de Romanos 8,37: "en todo esto somos más que vencedores gracias a aquel que nos amó". El Corazón de Jesús no es una devoción piadosa y sentimental; es el símbolo del amor total, oblativo, misericordioso de Dios por la humanidad.\n\nEl Papa sitúa esta devoción en el contexto de un mundo que ha "perdido el corazón": un mundo dominado por la razón instrumental, el pragmatismo, el consumismo, donde las emociones y los sentimientos son vistos como debilidades. Redescubrir el corazón es redescubrir lo esencial del ser humano.',
      keyPoints: [
        'El Sagrado Corazón simboliza el amor total de Dios por la humanidad',
        'El mundo actual ha "perdido el corazón" dominado por el pragmatismo',
        'La devoción al Corazón de Jesús tiene raíces bíblicas profundas',
        'Amor y misericordia son las actitudes fundamentales del cristiano',
        'La ternura es una virtud cristiana, no una debilidad',
        'El corazón es el centro de la persona humana',
        'La reparación por los pecados del mundo tiene sentido desde el amor',
      ],
    },
    chapters: [
      {
        id: 'cap1',
        title: 'I. La importancia del corazón',
        content: [
          '"Nos amó" (Rom 8,37): esta certeza es el corazón de todo el Evangelio. Dios nos amó primero, cuando todavía éramos pecadores. Nos amó no porque lo mereciéramos, sino porque así es Dios: amor. El Corazón de Jesús es el símbolo de este amor que no tiene condiciones, que no se retira ante el rechazo, que sigue adelante a pesar del pecado.',
          'El corazón es el centro de la persona humana. No en sentido anatómico, sino en sentido bíblico y antropológico. El corazón es donde se toman las decisiones definitivas, donde se ama o se odia, donde se abre o se cierra uno a Dios y al prójimo. El corazón determina la dirección de toda la vida.',
          'Nuestro mundo ha perdido el corazón. Hemos aprendido a pensar, a calcular, a producir, a consumir. Pero hemos olvidado a amar, a contemplar, a agradecer. El pragmatismo dominante trata las emociones como obstáculos para la eficiencia. La ternura es considerada debilidad. El amor, si no produce resultados medibles, no tiene valor.',
          'El Corazón de Jesús nos recuerda que el amor es la realidad fundamental del universo. Antes de cualquier cálculo, antes de cualquier eficiencia, antes de cualquier utilidad, está el amor. Dios creó el mundo por amor; lo redimió por amor; lo lleva a su plenitud por amor. Y nosotros somos llamados a participar en este amor.',
        ],
      },
      {
        id: 'cap2',
        title: 'II. La devoción al Sagrado Corazón en la historia',
        content: [
          'La devoción al Corazón de Jesús tiene raíces profundas en la historia de la espiritualidad cristiana. Ya los padres de la Iglesia contemplaban el costado de Cristo abierto en la cruz como fuente de gracia. En la Edad Media, los místicos del Rhin y de los Países Bajos desarrollaron una espiritualidad centrada en el amor del corazón divino.',
          'Santa Margarita María Alacoque, en el siglo XVII, recibió revelaciones sobre el Sagrado Corazón que impulsaron la devoción en su forma moderna. El Señor le mostró su corazón ardiente de amor por los hombres, frecuentemente ignorado y rechazado. La consagración al Sagrado Corazón se extendió por todo el mundo católico.',
          'En el siglo XX, esta devoción vivió una primavera: consagraciones nacionales, construcción de basílicas, primeros viernes de mes, horas santas. Los grandes teólogos como Hans Urs von Balthasar encontraron en el Corazón de Jesús el centro de toda la teología cristiana: el amor trinitario que se revela en la entrega del Hijo.',
          'El Papa Francisco invita a redescubrir esta devoción no como reliquia del pasado, sino como respuesta profética a las necesidades del mundo actual. Un mundo sin corazón necesita el corazón de Cristo. Una Iglesia que a veces parece más preocupada por las normas que por el amor necesita volver al Corazón de su Señor.',
        ],
      },
    ],
  },
];

export function getEncyclical(slug: string): Encyclical | undefined {
  return encyclicals.find((e) => e.slug === slug);
}
