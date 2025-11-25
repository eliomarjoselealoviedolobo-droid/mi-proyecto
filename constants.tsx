
import React from 'react';
import { Book, Star, Award, Trophy, Crown, Sparkles, User, CircleDollarSign, Eye, Flame, Heart, Gamepad2, Wind, Zap } from 'lucide-react';
import { BookSection, Achievement, Avatar, DailyVerse } from './types';

export const DAILY_VERSES: DailyVerse[] = [
  { text: "Esforzaos y cobrad ánimo; no temáis, ni tengáis miedo de ellos, porque Jehová tu Dios es el que va contigo.", reference: "Deuteronomio 31:6" },
  { text: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes.", reference: "Josué 1:9" },
  { text: "Jehová es mi pastor; nada me faltará.", reference: "Salmos 23:1" },
  { text: "Todo lo puedo en Cristo que me fortalece.", reference: "Filipenses 4:13" },
  { text: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz.", reference: "Jeremías 29:11" },
  { text: "Mas los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas.", reference: "Isaías 40:31" },
  { text: "El amor es sufrido, es benigno; el amor no tiene envidia.", reference: "1 Corintios 13:4" },
  { text: "Lámpara es a mis pies tu palabra, y lumbrera a mi camino.", reference: "Salmos 119:105" },
  { text: "Confiad en Jehová perpetuamente, porque en Jehová el Señor está la fortaleza de los siglos.", reference: "Isaías 26:4" },
  { text: "La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da.", reference: "Juan 14:27" }
];

export const GAME_DATA: BookSection[] = [
  {
    bookId: 'genesis',
    title: '1. Génesis: El Origen',
    color: 'from-blue-400 to-cyan-400', 
    levels: [
      { id: 1, clue: "Formado del polvo de la tierra, fue el primer ser humano creado a imagen de Dios.", answer: "ADAN", verse: "Génesis 2:7" },
      { id: 2, clue: "Jardín de delicias plantado por Dios al oriente, donde puso al hombre.", answer: "EDEN", verse: "Génesis 2:8" },
      { id: 3, clue: "Construyó un arca de madera de gofer para salvar a su familia del diluvio.", answer: "NOE", verse: "Génesis 6:14" },
      { id: 4, clue: "La señal del pacto eterno que Dios puso en las nubes tras la lluvia.", answer: "ARCOIRIS", verse: "Génesis 9:13" },
      { id: 5, clue: "Lugar donde los hombres intentaron llegar al cielo y sus lenguas fueron confundidas.", answer: "BABEL", verse: "Génesis 11:9" },
      { id: 6, clue: "Llamado de Ur de los caldeos para ser padre de una gran nación.", answer: "ABRAHAM", verse: "Génesis 12:1-2" },
      { id: 7, clue: "El hijo de la promesa nacido de Sara en su vejez, cuyo nombre significa risa.", answer: "ISAAC", verse: "Génesis 21:3" },
      { id: 8, clue: "Cazador que menospreció su primogenitura por un plato de lentejas.", answer: "ESAU", verse: "Génesis 25:30-34" },
      { id: 9, clue: "Tuvo un sueño en Betel donde vio una escalera que tocaba el cielo.", answer: "JACOB", verse: "Génesis 28:12" },
      { id: 10, clue: "El soñador que fue vendido por sus hermanos y llegó a ser gobernador de Egipto.", answer: "JOSE", verse: "Génesis 37:19" },
      { id: 11, clue: "Esposa de Isaac, elegida junto al pozo, madre de mellizos.", answer: "REBECA", verse: "Génesis 24:15" },
      { id: 12, clue: "Ciudad malvada destruida junto con Gomorra por fuego y azufre.", answer: "SODOMA", verse: "Génesis 19:24" },
      { id: 13, clue: "El más astuto de los animales del campo que engañó a la mujer.", answer: "SERPIENTE", verse: "Génesis 3:1" },
      { id: 14, clue: "Sobrino de Abraham que escogió la llanura del Jordán y tuvo que huir de Sodoma.", answer: "LOT", verse: "Génesis 13:11" },
      { id: 15, clue: "El primer homicida de la historia, labrador de la tierra.", answer: "CAIN", verse: "Génesis 4:8" },
      { id: 16, clue: "Tuvo un hijo a los 90 años y rió ante la promesa de Dios.", answer: "SARA", verse: "Génesis 17:17" },
      { id: 17, clue: "Montes sobre los cuales reposó el arca en el mes séptimo.", answer: "ARARAT", verse: "Génesis 8:4" },
      { id: 18, clue: "Misterioso Rey de Salem y sacerdote del Dios Altísimo que bendijo a Abraham.", answer: "MELQUISEDEC", verse: "Génesis 14:18" },
      { id: 19, clue: "La amada esposa por la que Jacob trabajó catorce años pastoreando.", answer: "RAQUEL", verse: "Génesis 29:18" },
      { id: 20, clue: "Nombre que el Faraón dio a José tras interpretar sus sueños (Zafnat...).", answer: "PANEAH", verse: "Génesis 41:45" }
    ]
  },
  {
    bookId: 'exodo',
    title: '2. Éxodo y Jueces',
    color: 'from-amber-400 to-orange-400', 
    levels: [
      { id: 21, clue: "Rescatado de las aguas y elegido para liberar a Israel de la esclavitud.", answer: "MOISES", verse: "Éxodo 2:10" },
      { id: 22, clue: "Fenómeno sobrenatural en Horeb: un arbusto ardía pero no se consumía.", answer: "ZARZA", verse: "Éxodo 3:2" },
      { id: 23, clue: "Hermano de Moisés y primer Sumo Sacerdote de la nación de Israel.", answer: "AARON", verse: "Éxodo 4:14" },
      { id: 24, clue: "Masa de agua que Dios dividió en dos para que el pueblo cruzara en seco.", answer: "ROJO", verse: "Éxodo 14:21" },
      { id: 25, clue: "El pan que llovió del cielo durante cuarenta años en el desierto.", answer: "MANA", verse: "Éxodo 16:31" },
      { id: 26, clue: "Monte humeante donde Dios entregó las tablas de la Ley.", answer: "SINAI", verse: "Éxodo 19:18" },
      { id: 27, clue: "Ídolo fundido que fabricó el pueblo mientras Moisés estaba en la montaña.", answer: "BECERRO", verse: "Éxodo 32:4" },
      { id: 28, clue: "Caja de madera de acacia recubierta de oro que contenía el testimonio.", answer: "ARCA", verse: "Éxodo 25:10" },
      { id: 29, clue: "Sucesor de Moisés que lideró la conquista y derribó Jericó.", answer: "JOSUE", verse: "Josué 1:2" },
      { id: 30, clue: "Mujer de Jericó que escondió a los espías bajo manojos de lino.", answer: "RAHAB", verse: "Josué 2:1" },
      { id: 31, clue: "Nazareo de fuerza sobrenatural cuyo secreto residía en su cabello.", answer: "SANSON", verse: "Jueces 16:17" },
      { id: 32, clue: "Mujer del valle de Sorec que presionó a Sansón hasta descubrir su secreto.", answer: "DALILA", verse: "Jueces 16:4" },
      { id: 33, clue: "Moabita que dijo a su suegra: 'Tu pueblo será mi pueblo, y tu Dios mi Dios'.", answer: "RUT", verse: "Rut 1:16" },
      { id: 34, clue: "Juez que derrotó a los madianitas con solo 300 hombres, cántaros y trompetas.", answer: "GEDEON", verse: "Jueces 7:7" },
      { id: 35, clue: "Fue dedicado a Jehová por su madre Ana y creció sirviendo en el tabernáculo.", answer: "SAMUEL", verse: "1 Samuel 1:20" },
      { id: 36, clue: "De la tribu de Benjamín, fue el primer rey ungido sobre Israel.", answer: "SAUL", verse: "1 Samuel 9:2" },
      { id: 37, clue: "Pastor de ovejas, músico y rey, conocido como 'un hombre conforme al corazón de Dios'.", answer: "DAVID", verse: "1 Samuel 13:14" },
      { id: 38, clue: "Campeón filisteo de Gat, cuya altura era de seis codos y un palmo.", answer: "GOLIAT", verse: "1 Samuel 17:4" },
      { id: 39, clue: "Hijo de Saúl que hizo un pacto de amistad entrañable con David.", answer: "JONATAN", verse: "1 Samuel 18:1" },
      { id: 40, clue: "Rey que pidió sabiduría a Dios para gobernar y construyó el Primer Templo.", answer: "SALOMON", verse: "1 Reyes 3:9" }
    ]
  },
  {
    bookId: 'reyes',
    title: '3. Reyes y Reino',
    color: 'from-indigo-400 to-purple-400', 
    levels: [
      { id: 41, clue: "Hijo de David y Betsabé, famoso por su riqueza y edificación del Templo.", answer: "SALOMON", verse: "2 Samuel 12:24" },
      { id: 42, clue: "Profeta tisbita que hizo descender fuego del cielo en el Carmelo.", answer: "ELIAS", verse: "1 Reyes 18:38" },
      { id: 43, clue: "Discípulo de Elías que pidió una doble porción de su espíritu.", answer: "ELISEO", verse: "2 Reyes 2:9" },
      { id: 44, clue: "General del ejército sirio que fue sanado de lepra al lavarse en el Jordán.", answer: "NAAMAN", verse: "2 Reyes 5:14" },
      { id: 45, clue: "Reina judía que arriesgó su vida presentándose ante el rey Asuero sin ser llamada.", answer: "ESTER", verse: "Ester 4:16" },
      { id: 46, clue: "Hombre de Uz, recto y temeroso de Dios, que soportó grandes pruebas.", answer: "JOB", verse: "Job 1:1" },
      { id: 47, clue: "Huyó a Tarsis para no predicar y pasó tres días en el vientre de un pez.", answer: "JONAS", verse: "Jonás 1:17" },
      { id: 48, clue: "Gran ciudad asiria que se arrepintió con ayuno tras la predicación de Jonás.", answer: "NINIVE", verse: "Jonás 3:5" },
      { id: 49, clue: "Joven hebreo que propuso en su corazón no contaminarse con la comida del rey.", answer: "DANIEL", verse: "Daniel 1:8" },
      { id: 50, clue: "Lugar ardiente donde fueron echados Sadrac, Mesac y Abed-nego.", answer: "HORNO", verse: "Daniel 3:23" },
      { id: 51, clue: "Conocido como el profeta llorón, profetizó 70 años de cautiverio.", answer: "JEREMIAS", verse: "Jeremías 25:11" },
      { id: 52, clue: "Profeta que tuvo la visión de un valle de huesos secos que cobraban vida.", answer: "EZEQUIEL", verse: "Ezequiel 37:1" },
      { id: 53, clue: "Frase inicial del Salmo 23: Jehová es mi...", answer: "PASTOR", verse: "Salmos 23:1" },
      { id: 54, clue: "Rey de Babilonia que vivió como bestia del campo por siete tiempos.", answer: "NABUCODONOSOR", verse: "Daniel 4:33" },
      { id: 55, clue: "Copero del rey que regresó para reconstruir los muros de Jerusalén.", answer: "NEHEMIAS", verse: "Nehemías 2:5" },
      { id: 56, clue: "Profeta que escribió detalladamente sobre el siervo sufriente y la virgen que concebiría.", answer: "ISAIAS", verse: "Isaías 53" },
      { id: 57, clue: "Esposa de Acab que incitó al rey a hacer lo malo y persiguió a los profetas.", answer: "JEZABEL", verse: "1 Reyes 21:25" },
      { id: 58, clue: "Monte donde Elías desafió a 450 profetas de Baal.", answer: "CARMELO", verse: "1 Reyes 18:19" },
      { id: 59, clue: "Sacerdote y escriba diligente que preparó su corazón para enseñar la ley.", answer: "ESDRAS", verse: "Esdras 7:10" },
      { id: 60, clue: "Vio la gloria de Dios junto al río Quebar y ruedas llenas de ojos.", answer: "EZEQUIEL", verse: "Ezequiel 1:1" }
    ]
  },
  {
    bookId: 'salmos',
    title: '4. Salmos y Sabiduría',
    color: 'from-teal-400 to-emerald-500',
    levels: [
        { id: 61, clue: "Dulce cantor de Israel, autor de la mayoría de los Salmos.", answer: "DAVID", verse: "2 Samuel 23:1" },
        { id: 62, clue: "Según Proverbios, esto es el principio de la sabiduría.", answer: "TEMOR", verse: "Proverbios 1:7" },
        { id: 63, clue: "Salmo 119: Lámpara es a mis pies tu...", answer: "PALABRA", verse: "Salmos 119:105" },
        { id: 64, clue: "Salmo 46: Dios es nuestro amparo y...", answer: "FORTALEZA", verse: "Salmos 46:1" },
        { id: 65, clue: "Salmo 19: Los cielos cuentan la _____ de Dios.", answer: "GLORIA", verse: "Salmos 19:1" },
        { id: 66, clue: "Libro sapiencial que repite: 'Vanidad de vanidades, todo es vanidad'.", answer: "ECLESIASTES", verse: "Eclesiastés 1:2" },
        { id: 67, clue: "La joven amada descrita en el Cantar de los Cantares.", answer: "SULAMITA", verse: "Cantares 6:13" },
        { id: 68, clue: "Eclesiastés 3 afirma que todo tiene su...", answer: "TIEMPO", verse: "Eclesiastés 3:1" },
        { id: 69, clue: "Instruye al niño en su _____, y aun cuando fuere viejo no se apartará.", answer: "CAMINO", verse: "Proverbios 22:6" },
        { id: 70, clue: "Proverbios 31 pregunta: Mujer virtuosa, ¿quién la...?", answer: "HALLARA", verse: "Proverbios 31:10" },
        { id: 71, clue: "Salmo 1: Bienaventurado el varón que no anduvo en consejo de...", answer: "MALOS", verse: "Salmos 1:1" },
        { id: 72, clue: "Dice el necio en su corazón: No hay...", answer: "DIOS", verse: "Salmos 14:1" },
        { id: 73, clue: "Salmo 23: Unges mi cabeza con...", answer: "ACEITE", verse: "Salmos 23:5" },
        { id: 74, clue: "Entrad por sus puertas con _____ (Salmo 100).", answer: "ACCION", verse: "Salmos 100:4" },
        { id: 75, clue: "Salmo 121: Alzaré mis ojos a los...", answer: "MONTES", verse: "Salmos 121:1" },
        { id: 76, clue: "Salmo 127: Herencia de Jehová son los...", answer: "HIJOS", verse: "Salmos 127:3" },
        { id: 77, clue: "Salmo 84: Mejor es un día en tus...", answer: "ATRIOS", verse: "Salmos 84:10" },
        { id: 78, clue: "Palabra clave de Eclesiastés que significa efímero o pasajero.", answer: "VANIDAD", verse: "Eclesiastés 2:11" },
        { id: 79, clue: "Hierro con hierro se aguza; y así el hombre aguza el rostro de su...", answer: "AMIGO", verse: "Proverbios 27:17" },
        { id: 80, clue: "Sobre toda cosa guardada, guarda tu...", answer: "CORAZON", verse: "Proverbios 4:23" }
    ]
  },
  {
    bookId: 'profetas',
    title: '5. Profetas Mayores',
    color: 'from-rose-400 to-red-500',
    levels: [
        { id: 81, clue: "Profeta que vio al Señor sentado en un trono alto y sublime.", answer: "ISAIAS", verse: "Isaías 6:1" },
        { id: 82, clue: "Profeta que tuvo la visión de las ruedas y los seres vivientes.", answer: "EZEQUIEL", verse: "Ezequiel 1:15" },
        { id: 83, clue: "Conocido como el profeta llorón, autor de Lamentaciones.", answer: "JEREMIAS", verse: "Lamentaciones 1:16" },
        { id: 84, clue: "Joven sabio que interpretó el sueño de la estatua de Nabucodonosor.", answer: "DANIEL", verse: "Daniel 2:31" },
        { id: 85, clue: "Tuvo que acostarse sobre su lado izquierdo por 390 días como señal.", answer: "EZEQUIEL", verse: "Ezequiel 4:4-5" },
        { id: 86, clue: "Libro poético que expresa el dolor por la destrucción de Jerusalén.", answer: "LAMENTACIONES", verse: "Lamentaciones 1:1" },
        { id: 87, clue: "Nombre babilónico dado a Daniel.", answer: "BELTSASAR", verse: "Daniel 1:7" },
        { id: 88, clue: "Rey que vio una mano escribiendo en la pared durante un banquete.", answer: "BELSASAR", verse: "Daniel 5:5" },
        { id: 89, clue: "Amigo de Daniel: Sadrac, Mesac y...", answer: "ABEDNEGO", verse: "Daniel 1:7" },
        { id: 90, clue: "Fue arrojado al foso por orar a Dios a pesar del edicto real.", answer: "DANIEL", verse: "Daniel 6:16" },
        { id: 91, clue: "Alimento del rey que Daniel y sus amigos rechazaron.", answer: "VIANDAS", verse: "Daniel 1:8" },
        { id: 92, clue: "Profeta que describió al Mesías como 'Varón de dolores'.", answer: "ISAIAS", verse: "Isaías 53:3" },
        { id: 93, clue: "Título frecuente con el que Dios se dirige a Ezequiel: 'Hijo de...'", answer: "HOMBRE", verse: "Ezequiel 2:1" },
        { id: 94, clue: "Usó un yugo de madera para simbolizar la sumisión a Babilonia.", answer: "JEREMIAS", verse: "Jeremías 27:2" },
        { id: 95, clue: "Parte de la estatua del sueño que representaba al imperio romano (hierro).", answer: "PIERNAS", verse: "Daniel 2:33" },
        { id: 96, clue: "Animales cuya boca cerró el ángel de Dios para salvar a Daniel.", answer: "LEONES", verse: "Daniel 6:22" },
        { id: 97, clue: "Profeta que habló del Nuevo Pacto que Dios haría con la casa de Israel.", answer: "JEREMIAS", verse: "Jeremías 31:31" },
        { id: 98, clue: "Nombre profético del Mesías que significa 'Dios con nosotros'.", answer: "EMMANUEL", verse: "Isaías 7:14" },
        { id: 99, clue: "Función que Dios le dio a Ezequiel para avisar al pueblo del peligro.", answer: "ATALAYA", verse: "Ezequiel 3:17" },
        { id: 100, clue: "Profecía de tiempo dada a Daniel sobre la venida del Mesías.", answer: "SEMANAS", verse: "Daniel 9:24" }
    ]
  },
  {
    bookId: 'evangelios',
    title: '6. Vida de Jesús',
    color: 'from-emerald-400 to-teal-400', 
    levels: [
      { id: 101, clue: "Joven virgen elegida para ser la madre del Salvador.", answer: "MARIA", verse: "Lucas 1:27" },
      { id: 102, clue: "Pequeña aldea de Judea donde nació el Mesías.", answer: "BELEN", verse: "Miqueas 5:2" },
      { id: 103, clue: "Señal celestial que guió a los sabios del oriente.", answer: "ESTRELLA", verse: "Mateo 2:2" },
      { id: 104, clue: "Río donde Jesús fue bautizado para cumplir toda justicia.", answer: "JORDAN", verse: "Mateo 3:13" },
      { id: 105, clue: "El precursor que vestía pelo de camello y comía langostas.", answer: "JUAN", verse: "Mateo 3:4" },
      { id: 106, clue: "Elemento en el que se transformó el agua en las bodas de Caná.", answer: "VINO", verse: "Juan 2:9" },
      { id: 107, clue: "Discípulo impulsivo que caminó sobre las aguas hacia Jesús.", answer: "PEDRO", verse: "Mateo 14:29" },
      { id: 108, clue: "Se refería a sí mismo como 'el discípulo a quien Jesús amaba'.", answer: "JUAN", verse: "Juan 13:23" },
      { id: 109, clue: "Tesorero del grupo que entregó a Jesús con un beso.", answer: "JUDAS", verse: "Lucas 22:47-48" },
      { id: 110, clue: "Aseguró tres veces no conocer a Jesús antes de que cantara el gallo.", answer: "PEDRO", verse: "Lucas 22:61" },
      { id: 111, clue: "Lugar de la crucifixión, llamado 'Lugar de la Calavera'.", answer: "GOLGOTA", verse: "Juan 19:17" },
      { id: 112, clue: "Gobernador romano que se lavó las manos ante la multitud.", answer: "PILATO", verse: "Mateo 27:24" },
      { id: 113, clue: "Hombre de Cirene obligado a cargar la cruz de Jesús.", answer: "SIMON", verse: "Lucas 23:26" },
      { id: 114, clue: "Amigo de Betania a quien Jesús llamó de la tumba tras cuatro días.", answer: "LAZARO", verse: "Juan 11:43" },
      { id: 115, clue: "Hermana de Lázaro que ungió los pies de Jesús con nardo puro.", answer: "MARIA", verse: "Juan 12:3" },
      { id: 116, clue: "Jefe de publicanos, bajo de estatura, que subió a un sicómoro.", answer: "ZAQUEO", verse: "Lucas 19:2" },
      { id: 117, clue: "Protagonista de la parábola que ayudó al herido en el camino.", answer: "SAMARITANO", verse: "Lucas 10:33" },
      { id: 118, clue: "Tentó a Jesús en el desierto ofreciéndole los reinos del mundo.", answer: "SATANAS", verse: "Mateo 4:8" },
      { id: 119, clue: "Ciudad de Galilea donde Jesús creció y vivió hasta su ministerio.", answer: "NAZARET", verse: "Lucas 2:51" },
      { id: 120, clue: "Carpintero justo, esposo de María y padre terrenal de Jesús.", answer: "JOSE", verse: "Mateo 1:19" }
    ]
  },
  {
    bookId: 'parabolas',
    title: '7. Parábolas y Milagros',
    color: 'from-green-400 to-lime-500',
    levels: [
        { id: 121, clue: "Semilla comparada con el Reino por ser la más pequeña y hacerse árbol.", answer: "MOSTAZA", verse: "Mateo 13:31" },
        { id: 122, clue: "Hijo menor que malgastó su herencia y volvió arrepentido.", answer: "PRODIGO", verse: "Lucas 15:11" },
        { id: 123, clue: "Animal perdido que el pastor buscó dejando a las noventa y nueve.", answer: "OVEJA", verse: "Lucas 15:4" },
        { id: 124, clue: "En la parábola del sembrador, lo que cae en distintos terrenos.", answer: "SEMILLA", verse: "Lucas 8:5" },
        { id: 125, clue: "Número de leprosos sanados, de los cuales solo uno volvió a agradecer.", answer: "DIEZ", verse: "Lucas 17:12" },
        { id: 126, clue: "Alimentos multiplicados para alimentar a cinco mil hombres.", answer: "PECES", verse: "Mateo 14:19" },
        { id: 127, clue: "Mendigo ciego de Jericó que gritaba 'Hijo de David, ten misericordia'.", answer: "BARTIMEO", verse: "Marcos 10:46" },
        { id: 128, clue: "Tenía flujo de sangre y sanó al tocar el borde del manto de Jesús.", answer: "MUJER", verse: "Marcos 5:25" },
        { id: 129, clue: "Orden que Jesús dio a Lázaro estando ya en el sepulcro.", answer: "FUERA", verse: "Juan 11:43" },
        { id: 130, clue: "Mujer que Jesús sanó de una gran fiebre en casa de Pedro.", answer: "SUEGRA", verse: "Mateo 8:14" },
        { id: 131, clue: "Moneda entregada a los siervos para que negociaran en la parábola.", answer: "TALENTOS", verse: "Mateo 25:15" },
        { id: 132, clue: "Hombre imprudente que edificó su casa sobre la arena.", answer: "NECIO", verse: "Mateo 7:26" },
        { id: 133, clue: "Hombre prudente que edificó su casa sobre la roca.", answer: "PRUDENTE", verse: "Mateo 7:24" },
        { id: 134, clue: "Mendigo lleno de llagas que fue llevado al seno de Abraham.", answer: "LAZARO", verse: "Lucas 16:20" },
        { id: 135, clue: "Mala hierba sembrada por el enemigo entre el trigo.", answer: "CIZAÑA", verse: "Mateo 13:25" },
        { id: 136, clue: "Objeto valioso que un mercader compró vendiendo todo lo que tenía.", answer: "PERLA", verse: "Mateo 13:46" },
        { id: 137, clue: "Milagro sobre la naturaleza: Jesús caminó sobre el...", answer: "MAR", verse: "Mateo 14:25" },
        { id: 138, clue: "Lo que Jesús reprendió para calmar la gran tempestad.", answer: "VIENTO", verse: "Marcos 4:39" },
        { id: 139, clue: "Líquido en las tinajas de piedra en Caná.", answer: "AGUA", verse: "Juan 2:7" },
        { id: 140, clue: "Oficial romano que creyó que la palabra de Jesús bastaba para sanar.", answer: "CENTURION", verse: "Mateo 8:5" }
    ]
  },
  {
    bookId: 'hechos',
    title: '8. Hechos de los Apóstoles',
    color: 'from-orange-300 to-yellow-500',
    levels: [
        { id: 141, clue: "Fiesta judía donde descendió el Espíritu Santo con poder.", answer: "PENTECOSTES", verse: "Hechos 2:1" },
        { id: 142, clue: "Aparecieron sobre las cabezas de los discípulos como de...", answer: "FUEGO", verse: "Hechos 2:3" },
        { id: 143, clue: "Diácono lleno de gracia y poder, primer mártir de la iglesia.", answer: "ESTEBAN", verse: "Hechos 7:59" },
        { id: 144, clue: "Nombre hebreo del apóstol Pablo antes de su conversión.", answer: "SAULO", verse: "Hechos 9:4" },
        { id: 145, clue: "Ciudad hacia donde iba Saulo cuando le rodeó una luz del cielo.", answer: "DAMASCO", verse: "Hechos 9:3" },
        { id: 146, clue: "Compañero de Pablo en la prisión de Filipos donde cantaron himnos.", answer: "SILAS", verse: "Hechos 16:25" },
        { id: 147, clue: "Vendedora de púrpura de Tiatira, primera convertida en Europa.", answer: "LIDIA", verse: "Hechos 16:14" },
        { id: 148, clue: "Nombre que recibieron los discípulos por primera vez en Antioquía.", answer: "CRISTIANOS", verse: "Hechos 11:26" },
        { id: 149, clue: "Hechicero que intentó comprar el poder del Espíritu Santo con dinero.", answer: "SIMON", verse: "Hechos 8:18" },
        { id: 150, clue: "Profeta que leía el etíope eunuco en su carro.", answer: "ISAIAS", verse: "Hechos 8:30" },
        { id: 151, clue: "Paralítico en Lida que Pedro sanó en nombre de Jesucristo.", answer: "ENEAS", verse: "Hechos 9:33" },
        { id: 152, clue: "Discípula de Jope, llena de buenas obras, resucitada por Pedro.", answer: "DORCAS", verse: "Hechos 9:36" },
        { id: 153, clue: "Oficial romano de la compañía la Italiana, primer gentil convertido.", answer: "CORNELIO", verse: "Hechos 10:1" },
        { id: 154, clue: "Objeto que Pedro vio bajar del cielo lleno de animales en visión.", answer: "LIENZO", verse: "Hechos 10:11" },
        { id: 155, clue: "Apóstol hermano de Juan, muerto a espada por Herodes.", answer: "JACOBO", verse: "Hechos 12:2" },
        { id: 156, clue: "Ser celestial que sacó a Pedro de la cárcel rompiendo las cadenas.", answer: "ANGEL", verse: "Hechos 12:7" },
        { id: 157, clue: "Ciudad donde apedrearon a Pablo y lo arrastraron fuera.", answer: "LISTRA", verse: "Hechos 14:19" },
        { id: 158, clue: "Suceso que abrió las puertas de la cárcel en Filipos a medianoche.", answer: "TERREMOTO", verse: "Hechos 16:26" },
        { id: 159, clue: "Ciudad de filósofos donde Pablo predicó sobre el 'Dios no conocido'.", answer: "ATENAS", verse: "Hechos 17:22" },
        { id: 160, clue: "Isla donde Pablo fue mordido por una víbora tras el naufragio.", answer: "MALTA", verse: "Hechos 28:1" }
    ]
  },
  {
    bookId: 'cartas',
    title: '9. Las Cartas',
    color: 'from-pink-400 to-rose-400',
    levels: [
        { id: 161, clue: "Apóstol que escribió la mayoría de las epístolas del Nuevo Testamento.", answer: "PABLO", verse: "Romanos 1:1" },
        { id: 162, clue: "Romanos 1:17: Mas el justo por la fe...", answer: "VIVIRA", verse: "Romanos 1:17" },
        { id: 163, clue: "Romanos 6:23: Porque la paga del pecado es...", answer: "MUERTE", verse: "Romanos 6:23" },
        { id: 164, clue: "1 Corintios 13: Y ahora permanecen la fe, la esperanza y el...", answer: "AMOR", verse: "1 Corintios 13:13" },
        { id: 165, clue: "Gálatas 5: Mas el fruto del Espíritu es amor, _____, paz...", answer: "GOZO", verse: "Gálatas 5:22" },
        { id: 166, clue: "Parte de la armadura de Dios que protege la cabeza (Salvación).", answer: "YELMO", verse: "Efesios 6:17" },
        { id: 167, clue: "Efesios 6: La espada del Espíritu, que es la _____ de Dios.", answer: "PALABRA", verse: "Efesios 6:17" },
        { id: 168, clue: "Joven pastor destinatario de dos cartas, llamado 'hijo en la fe'.", answer: "TIMOTEO", verse: "1 Timoteo 1:2" },
        { id: 169, clue: "1 Timoteo 6:10: Porque raíz de todos los males es el amor al...", answer: "DINERO", verse: "1 Timoteo 6:10" },
        { id: 170, clue: "Epístola dirigida a los judíos creyentes cuyo autor es incierto.", answer: "HEBREOS", verse: "Hebreos 1:1" },
        { id: 171, clue: "Hebreos 11:1: Es, pues, la fe la _____ de lo que se espera.", answer: "CERTEZA", verse: "Hebreos 11:1" },
        { id: 172, clue: "Santiago 2:26: Porque como el cuerpo sin espíritu está muerto, así también la fe sin obras está...", answer: "MUERTA", verse: "Santiago 2:26" },
        { id: 173, clue: "1 Juan 1:5: Este es el mensaje: Dios es _____ y no hay ningunas tinieblas.", answer: "LUZ", verse: "1 Juan 1:5" },
        { id: 174, clue: "Apóstol del amor, escribió tres epístolas y el Apocalipsis.", answer: "JUAN", verse: "2 Juan 1:1" },
        { id: 175, clue: "Autor de una breve carta, hermano de Jacobo, no el Iscariote.", answer: "JUDAS", verse: "Judas 1:1" },
        { id: 176, clue: "Mandato a los esposos en Efesios 5: Amad a vuestras...", answer: "MUJERES", verse: "Efesios 5:25" },
        { id: 177, clue: "Mandato a los hijos en Efesios 6: Obedeced a vuestros...", answer: "PADRES", verse: "Efesios 6:1" },
        { id: 178, clue: "1 Tesalonicenses 5:17: Orad sin...", answer: "CESAR", verse: "1 Tesalonicenses 5:17" },
        { id: 179, clue: "Efesios 5:18: No os embriaguéis con _____, en lo cual hay disolución.", answer: "VINO", verse: "Efesios 5:18" },
        { id: 180, clue: "1 Timoteo 6:12: Pelea la buena _____ de la fe.", answer: "BATALLA", verse: "1 Timoteo 6:12" }
    ]
  },
  {
    bookId: 'final',
    title: '10. Apocalipsis',
    color: 'from-violet-400 to-purple-500', 
    levels: [
      { id: 181, clue: "Libro final de la Biblia, significa 'Revelación'.", answer: "APOCALIPSIS", verse: "Apocalipsis 1:1" },
      { id: 182, clue: "Discípulo amado que recibió la revelación en el día del Señor.", answer: "JUAN", verse: "Apocalipsis 1:9" },
      { id: 183, clue: "Isla rocosa donde Juan estaba desterrado por la palabra de Dios.", answer: "PATMOS", verse: "Apocalipsis 1:9" },
      { id: 184, clue: "Título de Jesús: 'Yo soy el _____ y la Omega'.", answer: "ALFA", verse: "Apocalipsis 1:8" },
      { id: 185, clue: "Juan vio siete candeleros de este metal precioso.", answer: "ORO", verse: "Apocalipsis 1:12" },
      { id: 186, clue: "Iglesia a la que Jesús dijo: 'Por cuanto eres tibio, te vomitaré'.", answer: "LAODICEA", verse: "Apocalipsis 3:16" },
      { id: 187, clue: "Título mesiánico: El León de la tribu de...", answer: "JUDA", verse: "Apocalipsis 5:5" },
      { id: 188, clue: "El único digno de tomar el libro y abrir sus siete sellos.", answer: "CORDERO", verse: "Apocalipsis 5:6" },
      { id: 189, clue: "Color del primer caballo, cuyo jinete salió venciendo.", answer: "BLANCO", verse: "Apocalipsis 6:2" },
      { id: 190, clue: "Color del segundo caballo, al que se le dio quitar la paz.", answer: "ROJO", verse: "Apocalipsis 6:4" },
      { id: 191, clue: "Color del tercer caballo, cuyo jinete tenía una balanza (hambre).", answer: "NEGRO", verse: "Apocalipsis 6:5" },
      { id: 192, clue: "Color del cuarto caballo, cuyo jinete se llamaba Muerte.", answer: "AMARILLO", verse: "Apocalipsis 6:8" },
      { id: 193, clue: "Número de la bestia, que es número de hombre.", answer: "SEISCIENTOS", verse: "Apocalipsis 13:18" },
      { id: 194, clue: "La gran ciudad que cayó, madre de las rameras.", answer: "BABILONIA", verse: "Apocalipsis 18:2" },
      { id: 195, clue: "Evento glorioso: Bienaventurados los llamados a la cena de las...", answer: "BODAS", verse: "Apocalipsis 19:9" },
      { id: 196, clue: "Periodo de tiempo en que Satanás será atado.", answer: "MILENIO", verse: "Apocalipsis 20:2" },
      { id: 197, clue: "Destino final del diablo, la bestia y el falso profeta: Lago de...", answer: "FUEGO", verse: "Apocalipsis 20:10" },
      { id: 198, clue: "La Ciudad Santa que desciende del cielo: La Nueva...", answer: "JERUSALEN", verse: "Apocalipsis 21:2" },
      { id: 199, clue: "Promesa final de Jesús: 'Ciertamente vengo en...'", answer: "BREVE", verse: "Apocalipsis 22:20" },
      { id: 200, clue: "Última palabra de la Biblia, significa 'Así sea'.", answer: "AMEN", verse: "Apocalipsis 22:21" }
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  // NIVELES
  { id: 'lvl5', title: 'Primeros Pasos', desc: 'Completa 5 niveles', icon: <Star size={20}/>, condition: u => u.completedLevels.length >= 5 },
  { id: 'lvl10', title: 'Aprendiz', desc: 'Completa 10 niveles', icon: <Star size={20}/>, condition: u => u.completedLevels.length >= 10 },
  { id: 'lvl25', title: 'Explorador', desc: 'Completa 25 niveles', icon: <Star size={20}/>, condition: u => u.completedLevels.length >= 25 },
  { id: 'lvl50', title: 'Maestro Bíblico', desc: 'Completa 50 niveles', icon: <Award size={20}/>, condition: u => u.completedLevels.length >= 50 },
  { id: 'lvl75', title: 'Guía', desc: 'Completa 75 niveles', icon: <Star size={20}/>, condition: u => u.completedLevels.length >= 75 },
  { id: 'lvl100', title: 'Profeta Menor', desc: 'Completa 100 niveles', icon: <Trophy size={20}/>, condition: u => u.completedLevels.length >= 100 },
  { id: 'lvl150', title: 'Evangelista', desc: 'Completa 150 niveles', icon: <Trophy size={20}/>, condition: u => u.completedLevels.length >= 150 },
  { id: 'lvl200', title: 'Leyenda Bíblica', desc: 'Completa los 200 niveles', icon: <Crown size={20}/>, condition: u => u.completedLevels.length >= 200 },

  // LIBROS
  { id: 'book1', title: 'El Origen', desc: 'Génesis Completo', icon: <Book size={20}/>, condition: u => u.completedLevels.length >= 20 }, 
  { id: 'book2', title: 'El Libertador', desc: 'Éxodo Completo', icon: <Book size={20}/>, condition: u => u.completedLevels.length >= 40 },
  { id: 'book3', title: 'La Corona', desc: 'Reyes Completo', icon: <Book size={20}/>, condition: u => u.completedLevels.length >= 60 },
  { id: 'book4', title: 'El Adorador', desc: 'Salmos Completo', icon: <Book size={20}/>, condition: u => u.completedLevels.length >= 80 },
  { id: 'book5', title: 'La Visión', desc: 'Profetas Completo', icon: <Book size={20}/>, condition: u => u.completedLevels.length >= 100 },
  { id: 'book6', title: 'El Caminante', desc: 'Evangelios Completo', icon: <Book size={20}/>, condition: u => u.completedLevels.length >= 120 },
  { id: 'book7', title: 'El Sembrador', desc: 'Parábolas Completo', icon: <Book size={20}/>, condition: u => u.completedLevels.length >= 140 },
  { id: 'book8', title: 'El Misionero', desc: 'Hechos Completo', icon: <Book size={20}/>, condition: u => u.completedLevels.length >= 160 },
  { id: 'book9', title: 'El Mensajero', desc: 'Cartas Completo', icon: <Book size={20}/>, condition: u => u.completedLevels.length >= 180 },
  { id: 'book10', title: 'El Revelador', desc: 'Apocalipsis Completo', icon: <Book size={20}/>, condition: u => u.completedLevels.length >= 200 },

  // MONEDAS
  { id: 'coin100', title: 'Ofrenda a Dios', desc: 'Ten 100 monedas', icon: <Sparkles size={20}/>, condition: u => u.coins >= 100 },
  { id: 'coin500', title: 'Tesorero Real', desc: 'Ten 500 monedas', icon: <Sparkles size={20}/>, condition: u => u.coins >= 500 },
  { id: 'coin1000', title: 'Riqueza de Salomón', desc: 'Ten 1000 monedas', icon: <Sparkles size={20}/>, condition: u => u.coins >= 1000 },

  // LOGROS DE MINIJUEGOS
  { id: 'mem_win_1', title: 'Memoria Novata', desc: 'Gana 1 vez en Memoria', icon: <Gamepad2 size={20}/>, condition: u => u.minigameStats.memoryWins >= 1 },
  { id: 'mem_win_5', title: 'Mente Ágil', desc: 'Gana 5 veces en Memoria', icon: <Gamepad2 size={20}/>, condition: u => u.minigameStats.memoryWins >= 5 },
  { id: 'mem_win_10', title: 'Memoria Fotográfica', desc: 'Gana 10 veces en Memoria', icon: <Gamepad2 size={20}/>, condition: u => u.minigameStats.memoryWins >= 10 },
  
  { id: 'flap_score_10', title: 'Primer Vuelo', desc: 'Puntuación 10 en Vuelo de Fe', icon: <Wind size={20}/>, condition: u => u.minigameStats.flappyHighScore >= 10 },
  { id: 'flap_score_30', title: 'Águila', desc: 'Puntuación 30 en Vuelo de Fe', icon: <Wind size={20}/>, condition: u => u.minigameStats.flappyHighScore >= 30 },
  { id: 'flap_score_50', title: 'Vuelo Celestial', desc: 'Puntuación 50 en Vuelo de Fe', icon: <Wind size={20}/>, condition: u => u.minigameStats.flappyHighScore >= 50 },
  
  { id: 'flap_coins_50', title: 'Recolector Aéreo', desc: 'Recoge 50 monedas volando', icon: <CircleDollarSign size={20}/>, condition: u => u.minigameStats.totalFlappyCoins >= 50 },
  { id: 'flap_coins_200', title: 'Tesorero del Aire', desc: 'Recoge 200 monedas volando', icon: <CircleDollarSign size={20}/>, condition: u => u.minigameStats.totalFlappyCoins >= 200 },
  
  { id: 'gamer_all', title: 'Jugador Versátil', desc: 'Juega ambos minijuegos', icon: <Zap size={20}/>, condition: u => u.lastPlayedMemory !== '' && u.lastPlayedFlappy !== '' },
];

export const AVATARS: Avatar[] = [
  { 
    id: 'default', 
    name: 'Samuel', 
    description: 'El joven profeta.', 
    cost: 0, 
    imgUrl: 'https://i.ibb.co/Q3nVj9Bf/samuel-bonificacion.png',
    icon: <User size={32} />, 
    effect: 'none', 
    effectValue: 0 
  },
  { 
    id: 'judas', 
    name: 'El Tesorero', 
    description: 'Bonificación: +2 Oro al ganar.', 
    cost: 5, 
    imgUrl: 'https://i.ibb.co/bjGv5qwS/judas-bonificacion.png',
    icon: <CircleDollarSign size={32} />, 
    effect: 'extra_gold', 
    effectValue: 2 
  },
  { 
    id: 'job', 
    name: 'El Paciente', 
    description: 'Inicia nivel con 1 letra revelada.', 
    cost: 8, 
    imgUrl: 'https://i.ibb.co/20YJJfd8/job-bonificacion.png',
    icon: <Eye size={32} />, 
    effect: 'reveal_start', 
    effectValue: 1 
  },
  { 
    id: 'abraham', 
    name: 'Padre de la Fe', 
    description: 'Bonificación: +5 Oro al ganar.', 
    cost: 10, 
    imgUrl: 'https://i.ibb.co/C3H7vzW6/abraham-bonificacion.png',
    icon: <Star size={32} />, 
    effect: 'extra_gold', 
    effectValue: 5 
  },
  { 
    id: 'elias', 
    name: 'Profeta de Fuego', 
    description: 'Bonificación: +8 Oro al ganar.', 
    cost: 12, 
    imgUrl: 'https://i.ibb.co/fds2YBQ3/elias-bonificacion.png',
    icon: <Flame size={32} />, 
    effect: 'extra_gold', 
    effectValue: 8 
  },
  { 
    id: 'salomon', 
    name: 'Sabiduría Real', 
    description: 'Inicia nivel con 2 letras reveladas.', 
    cost: 15, 
    imgUrl: 'https://i.ibb.co/8gF44xCJ/salomon-bonificacion.png',
    icon: <Book size={32} />, 
    effect: 'reveal_start', 
    effectValue: 2 
  },
  { 
    id: 'paul', 
    name: 'El Misionero', 
    description: 'Bonificación: +12 Oro al ganar.', 
    cost: 20, 
    imgUrl: 'https://i.ibb.co/6cw8GqMg/pablo-bonificacion.png',
    icon: <Award size={32} />, 
    effect: 'extra_gold', 
    effectValue: 12 
  },
  { 
    id: 'jesus', 
    name: 'El Maestro', 
    description: 'Bendición total: +15 Oro al ganar.', 
    cost: 25, 
    imgUrl: 'https://i.ibb.co/gFrhTsxv/cristo-bonificacion.png',
    icon: <Sparkles size={32} />, 
    effect: 'extra_gold', 
    effectValue: 15 
  }
];