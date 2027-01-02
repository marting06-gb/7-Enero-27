/*
  PERSONALIZA ESTA INVITACIÓN EDITANDO ESTE ARCHIVO.
  Puedes cambiar mensajes, claves, actividades, firma y canción.
*/
window.INVITACION = {
  fecha: "7 de enero de 2027",
  fechaApertura: "2026-01-07T00:00:00-05:00",
  frasePortada: "Estás invitada, ponte hermosa",
  textoPortada: "Mi amorcito, el día de hoy te entrego esta invitación la cuál nos acompañará este próximo:",
  firma: "Preparado con mucho amor, para mi princesita",

  // Añadiremos aquí la canción cuando me compartas el enlace o archivo.
  // Para audio directo, pega una URL que termine en .mp3 o .m4a.
  cancionUrl: "",
  nombreCancion: "Nuestra canción",

  // Claves de ejemplo: cámbialas por palabras que tú le dirás en persona.
  claveAlmuerzo: "PINGIS",
  claveCarta: "A",
  claveSorpresa: "A",
  claveActividades: "A",

  etapas: [
    {
      id: "almuerzo",
      etiqueta: "Un almuerzo especial",
      titulo: "Feliz día mi amor",
      subtitulo: "Una mesa para dos para compartir y disfrutar.",
      mensaje: "Mi amorcito, quiero empezar este 7 tan especial, compartiendo un momento muy hermoso juntos, comiendo algo delicioso que sé que te va a gustar y será especial.",
      detalle: "Nuestra primera parada: un almuerzo juntos.",
      instruccion: "Preparate para la próxima clave."
    },
    {
      id: "carta",
      carta: "Mi amor, quiero que este, más que un almuerzo, sea un momento especial para los dos. Quiero que sea muy especial y compartamos un momento muy lindo.\n\nHoy, sentados juntos aquí, soy el hombre más feliz del mundo. Tenerte en mi vida es lo mejor que me ha podido pasar."
    },
    {
      id: "sorpresa",
      etiqueta: "Una sorpresa",
      titulo: "La historia continúa",
      subtitulo: "Todavía tengo algo preparado para nosotros.",
      mensaje: "No quiero adelantarte demasiado. Me hace ilusión ver tu cara cuando descubras lo que sigue. Preparé un espacio para desconectarnos un rato del mundo, estar tranquilos y disfrutar de nuestra compañía. Déjate sorprender; yo me encargo del resto.",
      detalle: "Un lugar secreto nos espera...",
      instruccion: "Cuando lleguemos al siguiente destino, te compartiré la clave."
    },
    {
      id: "actividades",
      etiqueta: "Crear recuerdos",
      titulo: "Un ratito de nuestro mundo",
      subtitulo: "No se trata de hacerlo perfecto, sino de hacerlo juntos.",
      // Cada botón "Actividad 1, 2, 3, 4" muestra uno de estos textos, en orden.
      actividades: [
        "Pintar un cuadro cada uno y guardar ese recuerdo.",
        "Preparar un brindis y disfrutar algo rico.",
        "Elegir música, conversar y dejar que la tarde fluya.",
        "Aquí va la actividad 4."
      ]
    }
  ]
};
