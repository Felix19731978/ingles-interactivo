// Banco Principal de Inglés Interactivo (50 actividades × 13 grados = 650 actividades con traducción y selección)
const baseDatosEjercicios = {
  "1.º Grado": [
    {
      "modalidad": "seleccion",
      "tema": "Greetings • Saludos",
      "pregunta": "How do you say 'Hola' in English?",
      "traduccion": "¿Cómo se dice 'Hola' en inglés?",
      "respuesta": "Hello",
      "traduccionRespuesta": "Hola",
      "opciones": [
        {
          "en": "Hello",
          "es": "Hola"
        },
        {
          "en": "Goodbye",
          "es": "Adiós"
        },
        {
          "en": "Please",
          "es": "Por favor"
        },
        {
          "en": "Sorry",
          "es": "Lo siento"
        }
      ],
      "explicacion": "La palabra 'Hello' (o su forma corta 'Hi') se usa en cualquier momento del día para saludar cordialmente a alguien."
    },
    {
      "modalidad": "seleccion",
      "tema": "Greetings • Saludos",
      "pregunta": "What do you say before going to sleep?",
      "traduccion": "¿Qué dices antes de ir a dormir?",
      "respuesta": "Good night",
      "traduccionRespuesta": "Buenas noches (despedida)",
      "opciones": [
        {
          "en": "Good night",
          "es": "Buenas noches"
        },
        {
          "en": "Good morning",
          "es": "Buenos días"
        },
        {
          "en": "Good afternoon",
          "es": "Buenas tardes"
        },
        {
          "en": "Hello",
          "es": "Hola"
        }
      ],
      "explicacion": "'Good night' se utiliza únicamente como despedida cuando alguien se va a dormir o termina la noche."
    },
    {
      "modalidad": "completar",
      "tema": "Greetings • Saludos",
      "pregunta": "Complete: Good ___! (Buenos días)",
      "traduccion": "Completa: ¡Buenos días!",
      "respuesta": "morning",
      "traduccionRespuesta": "mañana / buenos días",
      "opciones": [
        {
          "en": "morning",
          "es": "mañana"
        },
        {
          "en": "night",
          "es": "noche"
        },
        {
          "en": "bye",
          "es": "adiós"
        },
        {
          "en": "name",
          "es": "nombre"
        }
      ],
      "explicacion": "La expresión completa 'Good morning' significa 'Buenos días' y se usa desde que amanece hasta el mediodía."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "What color is the sun?",
      "traduccion": "¿De qué color es el sol?",
      "respuesta": "Yellow",
      "traduccionRespuesta": "Amarillo",
      "opciones": [
        {
          "en": "Yellow",
          "es": "Amarillo"
        },
        {
          "en": "Blue",
          "es": "Azul"
        },
        {
          "en": "Purple",
          "es": "Morado"
        },
        {
          "en": "Black",
          "es": "Negro"
        }
      ],
      "explicacion": "En inglés, 'Yellow' significa amarillo. En inglés los colores no cambian entre masculino y femenino."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "What color is the sky on a clear day?",
      "traduccion": "¿De qué color es el cielo en un día despejado?",
      "respuesta": "Blue",
      "traduccionRespuesta": "Azul",
      "opciones": [
        {
          "en": "Blue",
          "es": "Azul"
        },
        {
          "en": "Red",
          "es": "Rojo"
        },
        {
          "en": "Green",
          "es": "Verde"
        },
        {
          "en": "Orange",
          "es": "Anaranjado"
        }
      ],
      "explicacion": "'Blue' significa azul y sirve tanto para singular como para plural (ejemplo: 'blue eyes' = ojos azules)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "What color are fresh leaves on a tree?",
      "traduccion": "¿De qué color son las hojas frescas de un árbol?",
      "respuesta": "Green",
      "traduccionRespuesta": "Verde",
      "opciones": [
        {
          "en": "Green",
          "es": "Verde"
        },
        {
          "en": "White",
          "es": "Blanco"
        },
        {
          "en": "Gray",
          "es": "Gris"
        },
        {
          "en": "Pink",
          "es": "Rosado"
        }
      ],
      "explicacion": "'Green' significa verde. Recuerda que en inglés el color se escribe antes del objeto: 'a green leaf' (una hoja verde)."
    },
    {
      "modalidad": "completar",
      "tema": "Colors • Colores",
      "pregunta": "Complete: Milk is ___. (La leche es blanca)",
      "traduccion": "Completa: La leche es blanca.",
      "respuesta": "white",
      "traduccionRespuesta": "blanco / blanca",
      "opciones": [
        {
          "en": "white",
          "es": "blanco"
        },
        {
          "en": "black",
          "es": "negro"
        },
        {
          "en": "brown",
          "es": "café"
        },
        {
          "en": "red",
          "es": "rojo"
        }
      ],
      "explicacion": "'White' significa blanco o blanca. En inglés los adjetivos de color son invariables en género y número."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-10 • Números",
      "pregunta": "Which number comes after two (2)?",
      "traduccion": "¿Qué número viene después del dos (2)?",
      "respuesta": "Three",
      "traduccionRespuesta": "Tres (3)",
      "opciones": [
        {
          "en": "Three",
          "es": "Tres (3)"
        },
        {
          "en": "One",
          "es": "Uno (1)"
        },
        {
          "en": "Five",
          "es": "Cinco (5)"
        },
        {
          "en": "Four",
          "es": "Cuatro (4)"
        }
      ],
      "explicacion": "La secuencia básica del 1 al 5 es: one (1), two (2), three (3), four (4), five (5)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-10 • Números",
      "pregunta": "How many fingers do you have on one hand?",
      "traduccion": "¿Cuántos dedos tienes en una mano?",
      "respuesta": "Five",
      "traduccionRespuesta": "Cinco (5)",
      "opciones": [
        {
          "en": "Five",
          "es": "Cinco (5)"
        },
        {
          "en": "Three",
          "es": "Tres (3)"
        },
        {
          "en": "Eight",
          "es": "Ocho (8)"
        },
        {
          "en": "Ten",
          "es": "Diez (10)"
        }
      ],
      "explicacion": "'Five' es el número 5. En ambas manos tenemos 'ten' (10) dedos."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Which animal says 'Woof'?",
      "traduccion": "¿Qué animal dice 'Guau'?",
      "respuesta": "Dog",
      "traduccionRespuesta": "Perro",
      "opciones": [
        {
          "en": "Dog",
          "es": "Perro"
        },
        {
          "en": "Cat",
          "es": "Gato"
        },
        {
          "en": "Cow",
          "es": "Vaca"
        },
        {
          "en": "Duck",
          "es": "Pato"
        }
      ],
      "explicacion": "'Dog' significa perro. Si queremos decir 'un perro', usamos el artículo 'a': 'a dog'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Which animal says 'Meow'?",
      "traduccion": "¿Qué animal dice 'Miau'?",
      "respuesta": "Cat",
      "traduccionRespuesta": "Gato",
      "opciones": [
        {
          "en": "Cat",
          "es": "Gato"
        },
        {
          "en": "Dog",
          "es": "Perro"
        },
        {
          "en": "Fish",
          "es": "Pez"
        },
        {
          "en": "Bird",
          "es": "Pájaro"
        }
      ],
      "explicacion": "'Cat' significa gato. Su plural regular se forma agregando -s: 'cats' (gatos)."
    },
    {
      "modalidad": "completar",
      "tema": "Introduction • Presentación",
      "pregunta": "Complete: My ___ is Ana. (Mi nombre es Ana)",
      "traduccion": "Completa: Mi nombre es Ana.",
      "respuesta": "name",
      "traduccionRespuesta": "nombre",
      "opciones": [
        {
          "en": "name",
          "es": "nombre"
        },
        {
          "en": "book",
          "es": "libro"
        },
        {
          "en": "color",
          "es": "color"
        },
        {
          "en": "dog",
          "es": "perro"
        }
      ],
      "explicacion": "La estructura 'My name is...' es la forma estándar para presentarse diciendo tu nombre en inglés."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview • Entrevista",
      "pregunta": "How do you answer: 'What is your name?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu nombre?'?",
      "respuesta": "My name is Carlos.",
      "traduccionRespuesta": "Mi nombre es Carlos.",
      "opciones": [
        {
          "en": "My name is Carlos.",
          "es": "Mi nombre es Carlos."
        },
        {
          "en": "I am fine, thank you.",
          "es": "Estoy bien, gracias."
        },
        {
          "en": "Goodbye, teacher!",
          "es": "¡Adiós, profesor!"
        },
        {
          "en": "It is blue.",
          "es": "Es azul."
        }
      ],
      "explicacion": "Cuando alguien pregunta 'What is your name?', respondemos con sujeto + verbo + nombre: 'My name is...'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer politely: 'How are you today?'",
      "traduccion": "¿Cómo respondes con cortesía a: '¿Cómo estás hoy?'?",
      "respuesta": "I am fine, thank you!",
      "traduccionRespuesta": "¡Estoy bien, gracias!",
      "opciones": [
        {
          "en": "I am fine, thank you!",
          "es": "¡Estoy bien, gracias!"
        },
        {
          "en": "My name is Ana.",
          "es": "Mi nombre es Ana."
        },
        {
          "en": "Five apples, please.",
          "es": "Cinco manzanas, por favor."
        },
        {
          "en": "Good night!",
          "es": "¡Buenas noches!"
        }
      ],
      "explicacion": "'I am fine, thank you!' combina el verbo To Be ('I am') con la expresión de cortesía 'thank you' (gracias)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language.",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today.",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat?",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place?",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason?",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 2 • 1.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 2 • 1.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 2 • 1.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 2 • 1.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 2 • 1.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 2 • 1.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 2 • 1.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 2 • 1.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 3 • 1.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 3 • 1.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 3 • 1.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 3 • 1.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 3 • 1.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 3 • 1.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 3 • 1.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 3 • 1.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 4 • 1.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 4 • 1.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 4 • 1.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 4 • 1.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 4 • 1.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 4 • 1.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 4 • 1.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 4 • 1.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 5 • 1.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 5 • 1.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 5 • 1.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 5 • 1.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    }
  ],
  "2.º Grado": [
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Who is your mother's mother?",
      "traduccion": "¿Quién es la madre de tu mamá?",
      "respuesta": "Grandmother",
      "traduccionRespuesta": "Abuela",
      "opciones": [
        {
          "en": "Grandmother",
          "es": "Abuela"
        },
        {
          "en": "Sister",
          "es": "Hermana"
        },
        {
          "en": "Aunt",
          "es": "Tía"
        },
        {
          "en": "Cousin",
          "es": "Prima"
        }
      ],
      "explicacion": "'Grandmother' (o de cariño 'Grandma') significa abuela. El prefijo 'grand-' indica una generación anterior."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Who is your father's son?",
      "traduccion": "¿Quién es el hijo de tu papá?",
      "respuesta": "Brother",
      "traduccionRespuesta": "Hermano",
      "opciones": [
        {
          "en": "Brother",
          "es": "Hermano"
        },
        {
          "en": "Uncle",
          "es": "Tío"
        },
        {
          "en": "Grandfather",
          "es": "Abuelo"
        },
        {
          "en": "Father",
          "es": "Papá"
        }
      ],
      "explicacion": "'Brother' significa hermano varón, mientras que 'Sister' significa hermana mujer."
    },
    {
      "modalidad": "completar",
      "tema": "Articles • Artículos A / An",
      "pregunta": "Complete: I eat ___ apple every day.",
      "traduccion": "Completa: Yo como una manzana cada día.",
      "respuesta": "an",
      "traduccionRespuesta": "un / una (antes de vocal)",
      "opciones": [
        {
          "en": "an",
          "es": "una (antes de vocal)"
        },
        {
          "en": "a",
          "es": "una (antes de consonante)"
        },
        {
          "en": "are",
          "es": "son / están"
        },
        {
          "en": "am",
          "es": "soy / estoy"
        }
      ],
      "explicacion": "Regla de oro: usamos 'an' en lugar de 'a' cuando la siguiente palabra empieza con sonido de vocal ('an apple', 'an elephant')."
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be • Verbo Ser/Estar",
      "pregunta": "Complete: She ___ my sister.",
      "traduccion": "Completa: Ella es mi hermana.",
      "respuesta": "is",
      "traduccionRespuesta": "es / está",
      "opciones": [
        {
          "en": "is",
          "es": "es / está (singular)"
        },
        {
          "en": "am",
          "es": "soy / estoy (solo con I)"
        },
        {
          "en": "are",
          "es": "son / están (plural)"
        },
        {
          "en": "do",
          "es": "hacer"
        }
      ],
      "explicacion": "Con los pronombres singulares 'He' (él), 'She' (ella) e 'It' (eso), el verbo To Be siempre es 'is'."
    },
    {
      "modalidad": "seleccion",
      "tema": "House • La Casa",
      "pregunta": "Where do you sleep at night?",
      "traduccion": "¿Dónde duermes por la noche?",
      "respuesta": "Bedroom",
      "traduccionRespuesta": "Dormitorio",
      "opciones": [
        {
          "en": "Bedroom",
          "es": "Dormitorio"
        },
        {
          "en": "Kitchen",
          "es": "Cocina"
        },
        {
          "en": "Bathroom",
          "es": "Baño"
        },
        {
          "en": "Garden",
          "es": "Jardín"
        }
      ],
      "explicacion": "'Bedroom' se forma uniendo 'bed' (cama) + 'room' (habitación) = habitación de la cama o dormitorio."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview • Entrevista",
      "pregunta": "How do you answer: 'Where are you from?'",
      "traduccion": "¿Cómo respondes a: '¿De dónde eres?'?",
      "respuesta": "I am from Ecuador.",
      "traduccionRespuesta": "Soy de Ecuador.",
      "opciones": [
        {
          "en": "I am from Ecuador.",
          "es": "Soy de Ecuador."
        },
        {
          "en": "I am seven years old.",
          "es": "Tengo siete años."
        },
        {
          "en": "I like apples.",
          "es": "Me gustan las manzanas."
        },
        {
          "en": "She is my mother.",
          "es": "Ella es mi madre."
        }
      ],
      "explicacion": "Para indicar nuestro país o ciudad de origen usamos la estructura 'I am from...' seguida del lugar."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language.",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today.",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat?",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place?",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason?",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 2 • 2.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 2 • 2.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 2 • 2.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 2 • 2.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 2 • 2.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 2 • 2.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 2 • 2.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 2 • 2.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 3 • 2.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 3 • 2.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 3 • 2.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 3 • 2.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 3 • 2.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 3 • 2.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 3 • 2.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 3 • 2.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 4 • 2.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 4 • 2.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 4 • 2.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 4 • 2.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 4 • 2.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 4 • 2.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 4 • 2.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 4 • 2.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 5 • 2.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 5 • 2.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 5 • 2.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 5 • 2.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 5 • 2.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 5 • 2.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 5 • 2.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 5 • 2.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 6 • 2.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 6 • 2.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 6 • 2.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 6 • 2.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    }
  ],
  "3.º Grado": [
    {
      "modalidad": "seleccion",
      "tema": "Days of Week • Días",
      "pregunta": "Which day comes after Monday?",
      "traduccion": "¿Qué día viene después del lunes?",
      "respuesta": "Tuesday",
      "traduccionRespuesta": "Martes",
      "opciones": [
        {
          "en": "Tuesday",
          "es": "Martes"
        },
        {
          "en": "Sunday",
          "es": "Domingo"
        },
        {
          "en": "Friday",
          "es": "Viernes"
        },
        {
          "en": "Thursday",
          "es": "Jueves"
        }
      ],
      "explicacion": "En inglés, los días de la semana siempre se escriben con letra inicial mayúscula: Monday, Tuesday, Wednesday..."
    },
    {
      "modalidad": "completar",
      "tema": "Prepositions • Preposiciones",
      "pregunta": "The book is ___ the table. (encima)",
      "traduccion": "Completa: El libro está encima de la mesa.",
      "respuesta": "on",
      "traduccionRespuesta": "sobre / encima de",
      "opciones": [
        {
          "en": "on",
          "es": "sobre / encima de"
        },
        {
          "en": "in",
          "es": "dentro de"
        },
        {
          "en": "under",
          "es": "debajo de"
        },
        {
          "en": "at",
          "es": "en (punto exacto)"
        }
      ],
      "explicacion": "'On' indica contacto sobre una superficie ('on the table'), 'in' es dentro ('in the box') y 'under' es debajo."
    },
    {
      "modalidad": "completar",
      "tema": "Have / Has • Tener",
      "pregunta": "Complete: She ___ a pink backpack.",
      "traduccion": "Completa: Ella tiene una mochila rosada.",
      "respuesta": "has",
      "traduccionRespuesta": "tiene",
      "opciones": [
        {
          "en": "has",
          "es": "tiene (He/She/It)"
        },
        {
          "en": "have",
          "es": "tengo / tienen"
        },
        {
          "en": "is",
          "es": "es / está"
        },
        {
          "en": "are",
          "es": "son / están"
        }
      ],
      "explicacion": "El verbo 'tener' cambia a 'has' únicamente con la tercera persona singular (He, She, It). Con I, You, We, They se usa 'have'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview • Entrevista",
      "pregunta": "How do you answer: 'What day is today?'",
      "traduccion": "¿Cómo respondes a: '¿Qué día es hoy?'?",
      "respuesta": "Today is Wednesday.",
      "traduccionRespuesta": "Hoy es miércoles.",
      "opciones": [
        {
          "en": "Today is Wednesday.",
          "es": "Hoy es miércoles."
        },
        {
          "en": "My birthday is in May.",
          "es": "Mi cumpleaños es en mayo."
        },
        {
          "en": "It is seven o'clock.",
          "es": "Son las siete en punto."
        },
        {
          "en": "I go by bus.",
          "es": "Voy en autobús."
        }
      ],
      "explicacion": "Usamos 'Today is...' seguido del día de la semana con mayúscula inicial."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language.",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today.",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat?",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place?",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason?",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 2 • 3.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 2 • 3.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 2 • 3.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 2 • 3.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 2 • 3.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 2 • 3.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 2 • 3.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 2 • 3.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 3 • 3.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 3 • 3.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 3 • 3.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 3 • 3.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 3 • 3.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 3 • 3.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 3 • 3.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 3 • 3.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 4 • 3.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 4 • 3.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 4 • 3.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 4 • 3.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 4 • 3.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 4 • 3.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 4 • 3.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 4 • 3.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 5 • 3.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 5 • 3.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 5 • 3.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 5 • 3.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 5 • 3.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 5 • 3.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 5 • 3.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 5 • 3.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 6 • 3.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 6 • 3.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 6 • 3.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 6 • 3.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 6 • 3.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 6 • 3.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    }
  ],
  "4.º Grado": [
    {
      "modalidad": "seleccion",
      "tema": "Can / Can't • Habilidades",
      "pregunta": "Birds ___ fly, but dogs ___.",
      "traduccion": "Las aves pueden volar, pero los perros no pueden.",
      "respuesta": "can / can't",
      "traduccionRespuesta": "pueden / no pueden",
      "opciones": [
        {
          "en": "can / can't",
          "es": "pueden / no pueden"
        },
        {
          "en": "can't / can",
          "es": "no pueden / pueden"
        },
        {
          "en": "is / isn't",
          "es": "es / no es"
        },
        {
          "en": "do / don't",
          "es": "hacen / no hacen"
        }
      ],
      "explicacion": "'Can' expresa capacidad o habilidad y no cambia con ninguna persona (I can, she can, they can). Su negativo es 'cannot' o 'can't'."
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Complete: Look! She ___ playing soccer now.",
      "traduccion": "Completa: ¡Mira! Ella está jugando fútbol ahora.",
      "respuesta": "is",
      "traduccionRespuesta": "está",
      "opciones": [
        {
          "en": "is",
          "es": "está (singular)"
        },
        {
          "en": "are",
          "es": "están (plural)"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "do",
          "es": "auxiliar"
        }
      ],
      "explicacion": "El Presente Continuo describe acciones que ocurren en este preciso momento y requiere 'am/is/are + verbo terminado en -ing'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview • Entrevista",
      "pregunta": "How do you answer: 'What can you do very well?'",
      "traduccion": "¿Cómo respondes a: '¿Qué sabes hacer muy bien?'?",
      "respuesta": "I can play soccer and draw.",
      "traduccionRespuesta": "Puedo jugar fútbol y dibujar.",
      "opciones": [
        {
          "en": "I can play soccer and draw.",
          "es": "Puedo jugar fútbol y dibujar."
        },
        {
          "en": "I am wearing jeans.",
          "es": "Estoy usando jeans."
        },
        {
          "en": "It is sunny today.",
          "es": "Hoy está soleado."
        },
        {
          "en": "They are my shoes.",
          "es": "Son mis zapatos."
        }
      ],
      "explicacion": "Después del verbo modal 'can', el verbo principal siempre va en su forma base sin 'to' ('I can play', nunca 'I can to play')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language.",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today.",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat?",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place?",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason?",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 2 • 4.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 2 • 4.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 2 • 4.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 2 • 4.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 2 • 4.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 2 • 4.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 2 • 4.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 2 • 4.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 3 • 4.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 3 • 4.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 3 • 4.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 3 • 4.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 3 • 4.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 3 • 4.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 3 • 4.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 3 • 4.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 4 • 4.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 4 • 4.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 4 • 4.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 4 • 4.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 4 • 4.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 4 • 4.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 4 • 4.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 4 • 4.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 5 • 4.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 5 • 4.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 5 • 4.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 5 • 4.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 5 • 4.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 5 • 4.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 5 • 4.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 5 • 4.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 6 • 4.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 6 • 4.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 6 • 4.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 6 • 4.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 6 • 4.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 6 • 4.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 6 • 4.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    }
  ],
  "5.º Grado": [
    {
      "modalidad": "completar",
      "tema": "Present Simple • Rutinas",
      "pregunta": "Complete: She ___ to school every morning.",
      "traduccion": "Completa: Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "traduccionRespuesta": "camina",
      "opciones": [
        {
          "en": "walks",
          "es": "camina (3.ª persona)"
        },
        {
          "en": "walk",
          "es": "camino / caminan"
        },
        {
          "en": "walking",
          "es": "caminando"
        },
        {
          "en": "is walk",
          "es": "incorrecto"
        }
      ],
      "explicacion": "Regla de oro del Presente Simple: en oraciones afirmativas con 'He, She, It', se agrega '-s' al verbo ('walks')."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "Complete: He ___ like broccoli.",
      "traduccion": "Completa: A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "traduccionRespuesta": "no (auxiliar negativo 3.ª persona)",
      "opciones": [
        {
          "en": "doesn't",
          "es": "no (para He/She/It)"
        },
        {
          "en": "don't",
          "es": "no (para I/You/We/They)"
        },
        {
          "en": "isn't",
          "es": "no es / no está"
        },
        {
          "en": "aren't",
          "es": "no son"
        }
      ],
      "explicacion": "Para negar acciones en Presente Simple con 'He/She/It' usamos 'doesn't', y el verbo principal ('like') ya no lleva '-s'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview • Entrevista",
      "pregunta": "How do you answer: 'What is your daily routine in the morning?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu rutina diaria en la mañana?'?",
      "respuesta": "I wake up at six and have breakfast.",
      "traduccionRespuesta": "Me despierto a las seis y desayuno.",
      "opciones": [
        {
          "en": "I wake up at six and have breakfast.",
          "es": "Me despierto a las seis y desayuno."
        },
        {
          "en": "I am sleeping now.",
          "es": "Estoy durmiendo ahora."
        },
        {
          "en": "She went yesterday.",
          "es": "Ella fue ayer."
        },
        {
          "en": "There are two books.",
          "es": "Hay dos libros."
        }
      ],
      "explicacion": "Las rutinas habituales se expresan en Presente Simple junto con preposiciones de hora ('at six')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language.",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today.",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat?",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place?",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason?",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 2 • 5.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 2 • 5.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 2 • 5.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 2 • 5.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 2 • 5.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 2 • 5.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 2 • 5.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 2 • 5.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 3 • 5.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 3 • 5.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 3 • 5.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 3 • 5.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 3 • 5.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 3 • 5.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 3 • 5.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 3 • 5.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 4 • 5.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 4 • 5.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 4 • 5.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 4 • 5.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 4 • 5.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 4 • 5.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 4 • 5.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 4 • 5.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 5 • 5.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 5 • 5.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 5 • 5.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 5 • 5.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 5 • 5.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 5 • 5.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 5 • 5.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 5 • 5.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 6 • 5.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 6 • 5.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 6 • 5.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 6 • 5.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 6 • 5.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 6 • 5.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 6 • 5.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    }
  ],
  "6.º Grado": [
    {
      "modalidad": "completar",
      "tema": "Comparatives • Comparativos",
      "pregunta": "Complete: An elephant is ___ than a mouse.",
      "traduccion": "Completa: Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "traduccionRespuesta": "más grande",
      "opciones": [
        {
          "en": "bigger",
          "es": "más grande"
        },
        {
          "en": "big",
          "es": "grande"
        },
        {
          "en": "biggest",
          "es": "el más grande"
        },
        {
          "en": "more big",
          "es": "forma incorrecta"
        }
      ],
      "explicacion": "Los adjetivos cortos de 1 sílaba terminados en consonante-vocal-consonante ('big') duplican la última consonante antes de '-er': 'bigger than'."
    },
    {
      "modalidad": "completar",
      "tema": "Countable / Uncountable",
      "pregunta": "Complete: How ___ water do you drink a day?",
      "traduccion": "Completa: ¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "traduccionRespuesta": "cuánto / cuánta (incontable)",
      "opciones": [
        {
          "en": "much",
          "es": "cuánto (incontables)"
        },
        {
          "en": "many",
          "es": "cuántos (contables)"
        },
        {
          "en": "any",
          "es": "algún / ninguno"
        },
        {
          "en": "few",
          "es": "pocos"
        }
      ],
      "explicacion": "Los líquidos como 'water' (agua) o 'milk' (leche) son sustantivos incontables en inglés, por eso preguntamos con 'How much'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'Where were you yesterday afternoon?'",
      "traduccion": "¿Cómo respondes a: '¿Dónde estuviste ayer por la tarde?'?",
      "respuesta": "I was at home doing my homework.",
      "traduccionRespuesta": "Estuve en casa haciendo mi tarea.",
      "opciones": [
        {
          "en": "I was at home doing my homework.",
          "es": "Estuve en casa haciendo mi tarea."
        },
        {
          "en": "I am at school now.",
          "es": "Estoy en la escuela ahora."
        },
        {
          "en": "We will go tomorrow.",
          "es": "Iremos mañana."
        },
        {
          "en": "She has a cat.",
          "es": "Ella tiene un gato."
        }
      ],
      "explicacion": "El pasado del verbo To Be para 'I' es 'was' ('I was at home'). Para 'You, We, They' se usa 'were'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language.",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today.",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat?",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place?",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason?",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 2 • 6.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 2 • 6.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 2 • 6.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 2 • 6.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 2 • 6.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 2 • 6.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 2 • 6.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 2 • 6.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 3 • 6.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 3 • 6.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 3 • 6.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 3 • 6.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 3 • 6.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 3 • 6.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 3 • 6.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 3 • 6.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 4 • 6.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 4 • 6.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 4 • 6.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 4 • 6.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 4 • 6.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 4 • 6.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 4 • 6.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 4 • 6.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 5 • 6.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 5 • 6.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 5 • 6.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 5 • 6.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 5 • 6.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 5 • 6.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 5 • 6.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 5 • 6.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 6 • 6.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 6 • 6.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 6 • 6.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 6 • 6.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 6 • 6.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 6 • 6.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 6 • 6.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    }
  ],
  "7.º Grado": [
    {
      "modalidad": "completar",
      "tema": "Past Simple • Pasado Simple",
      "pregunta": "Complete: She ___ for the English test last night.",
      "traduccion": "Completa: Ella estudió para el examen de inglés anoche.",
      "respuesta": "studied",
      "traduccionRespuesta": "estudió",
      "opciones": [
        {
          "en": "studied",
          "es": "estudió"
        },
        {
          "en": "study",
          "es": "estudiar"
        },
        {
          "en": "studies",
          "es": "estudia"
        },
        {
          "en": "studying",
          "es": "estudiando"
        }
      ],
      "explicacion": "Cuando un verbo regular termina en consonante + 'y' ('study'), cambiamos la 'y' por 'i' y agregamos '-ed': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives • Superlativos",
      "pregunta": "Mount Everest is the ___ mountain in the world.",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "traduccionRespuesta": "la más alta",
      "opciones": [
        {
          "en": "highest",
          "es": "la más alta"
        },
        {
          "en": "higher",
          "es": "más alta (comparativo)"
        },
        {
          "en": "high",
          "es": "alta"
        },
        {
          "en": "most high",
          "es": "forma incorrecta"
        }
      ],
      "explicacion": "Para destacar el grado máximo dentro de un grupo (superlativo), los adjetivos cortos usan 'the + adjetivo-est' ('the highest')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview • Entrevista",
      "pregunta": "How do you answer: 'What did you do last weekend?'",
      "traduccion": "¿Cómo respondes a: '¿Qué hiciste el fin de semana pasado?'?",
      "respuesta": "I visited my grandparents and played soccer.",
      "traduccionRespuesta": "Visité a mis abuelos y jugué fútbol.",
      "opciones": [
        {
          "en": "I visited my grandparents and played soccer.",
          "es": "Visité a mis abuelos y jugué fútbol."
        },
        {
          "en": "I visit them tomorrow.",
          "es": "Los visito mañana."
        },
        {
          "en": "She is playing now.",
          "es": "Ella está jugando ahora."
        },
        {
          "en": "You should rest.",
          "es": "Deberías descansar."
        }
      ],
      "explicacion": "Aunque la pregunta usa el auxiliar 'did' y el verbo base 'do', en la respuesta afirmativa conjugamos los verbos en pasado ('visited', 'played')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language.",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today.",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat?",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place?",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason?",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 2 • 7.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 2 • 7.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 2 • 7.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 2 • 7.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 2 • 7.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 2 • 7.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 2 • 7.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 2 • 7.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 3 • 7.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 3 • 7.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 3 • 7.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 3 • 7.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 3 • 7.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 3 • 7.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 3 • 7.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 3 • 7.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 4 • 7.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 4 • 7.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 4 • 7.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 4 • 7.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 4 • 7.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 4 • 7.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 4 • 7.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 4 • 7.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 5 • 7.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 5 • 7.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 5 • 7.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 5 • 7.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 5 • 7.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 5 • 7.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 5 • 7.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 5 • 7.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 6 • 7.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 6 • 7.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 6 • 7.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 6 • 7.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 6 • 7.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 6 • 7.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 6 • 7.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    }
  ],
  "8.º Grado": [
    {
      "modalidad": "completar",
      "tema": "Irregular Past • Pasado Irregular",
      "pregunta": "Complete: Yesterday I ___ to the museum with my class.",
      "traduccion": "Completa: Ayer fui al museo con mi clase.",
      "respuesta": "went",
      "traduccionRespuesta": "fui / fue",
      "opciones": [
        {
          "en": "went",
          "es": "fui / fue (pasado de go)"
        },
        {
          "en": "go",
          "es": "ir (presente)"
        },
        {
          "en": "goed",
          "es": "forma incorrecta"
        },
        {
          "en": "going",
          "es": "yendo"
        }
      ],
      "explicacion": "'Go' es un verbo irregular muy frecuente cuyo pasado simple es 'went' para todas las personas."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "Complete: At 8 PM yesterday, I ___ studying.",
      "traduccion": "Completa: Ayer a las 8 PM, yo estaba estudiando.",
      "respuesta": "was",
      "traduccionRespuesta": "estaba",
      "opciones": [
        {
          "en": "was",
          "es": "estaba (I/He/She/It)"
        },
        {
          "en": "were",
          "es": "estaban (You/We/They)"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "did",
          "es": "auxiliar"
        }
      ],
      "explicacion": "El Pasado Continuo describe una acción que estaba en progreso en un momento específico del pasado ('was/were + verbo-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview • Entrevista",
      "pregunta": "How do you answer: 'What rules do you have at home?'",
      "traduccion": "¿Cómo respondes a: '¿Qué reglas tienes en casa?'?",
      "respuesta": "I have to clean my room and do my homework.",
      "traduccionRespuesta": "Tengo que limpiar mi cuarto y hacer mi tarea.",
      "opciones": [
        {
          "en": "I have to clean my room and do my homework.",
          "es": "Tengo que limpiar mi cuarto y hacer mi tarea."
        },
        {
          "en": "I went to the beach.",
          "es": "Fui a la playa."
        },
        {
          "en": "It is raining heavily.",
          "es": "Está lloviendo fuerte."
        },
        {
          "en": "She speaks very well.",
          "es": "Ella habla muy bien."
        }
      ],
      "explicacion": "'Have to' expresa responsabilidades u obligaciones cotidianas, seguido del verbo en forma base."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language.",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today.",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat?",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place?",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason?",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 2 • 8.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 2 • 8.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 2 • 8.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 2 • 8.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 2 • 8.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 2 • 8.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 2 • 8.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 2 • 8.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 3 • 8.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 3 • 8.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 3 • 8.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 3 • 8.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 3 • 8.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 3 • 8.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 3 • 8.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 3 • 8.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 4 • 8.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 4 • 8.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 4 • 8.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 4 • 8.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 4 • 8.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 4 • 8.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 4 • 8.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 4 • 8.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 5 • 8.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 5 • 8.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 5 • 8.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 5 • 8.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 5 • 8.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 5 • 8.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 5 • 8.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 5 • 8.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 6 • 8.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 6 • 8.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 6 • 8.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 6 • 8.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 6 • 8.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 6 • 8.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 6 • 8.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    }
  ],
  "9.º Grado": [
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "Complete: I ___ visited three provinces in Ecuador.",
      "traduccion": "Completa: He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "traduccionRespuesta": "he (auxiliar Present Perfect)",
      "opciones": [
        {
          "en": "have",
          "es": "he / han (I/You/We/They)"
        },
        {
          "en": "has",
          "es": "ha (He/She/It)"
        },
        {
          "en": "am",
          "es": "soy / estoy"
        },
        {
          "en": "was",
          "es": "fui / estuve"
        }
      ],
      "explicacion": "El Presente Perfecto se forma con 'have/has + participio pasado' y conecta experiencias pasadas con el presente."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home.",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "traduccionRespuesta": "auxiliar de futuro (nos quedaremos)",
      "opciones": [
        {
          "en": "will",
          "es": "auxiliar futuro (will stay)"
        },
        {
          "en": "would",
          "es": "condicional (would stay)"
        },
        {
          "en": "did",
          "es": "pasado"
        },
        {
          "en": "are",
          "es": "somos / estamos"
        }
      ],
      "explicacion": "El Primer Condicional expresa consecuencias reales o muy probables: 'If + Presente Simple, will + verbo base'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'How long have you studied at your school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuánto tiempo has estudiado en tu colegio?'?",
      "respuesta": "I have studied here for three years.",
      "traduccionRespuesta": "He estudiado aquí durante tres años.",
      "opciones": [
        {
          "en": "I have studied here for three years.",
          "es": "He estudiado aquí durante tres años."
        },
        {
          "en": "I study tomorrow.",
          "es": "Estudio mañana."
        },
        {
          "en": "If it rains, I stay.",
          "es": "Si llueve, me quedo."
        },
        {
          "en": "It is too hot.",
          "es": "Está demasiado caliente."
        }
      ],
      "explicacion": "Usamos 'for' para indicar la duración total de tiempo ('for three years') y 'since' para el punto exacto de inicio ('since 2023')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language.",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today.",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat?",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place?",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason?",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 2 • 9.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 2 • 9.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 2 • 9.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 2 • 9.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 2 • 9.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 2 • 9.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 2 • 9.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 2 • 9.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 3 • 9.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 3 • 9.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 3 • 9.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 3 • 9.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 3 • 9.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 3 • 9.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 3 • 9.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 3 • 9.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 4 • 9.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 4 • 9.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 4 • 9.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 4 • 9.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 4 • 9.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 4 • 9.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 4 • 9.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 4 • 9.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 5 • 9.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 5 • 9.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 5 • 9.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 5 • 9.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 5 • 9.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 5 • 9.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 5 • 9.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 5 • 9.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 6 • 9.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 6 • 9.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 6 • 9.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 6 • 9.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 6 • 9.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 6 • 9.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 6 • 9.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    }
  ],
  "10.º Grado": [
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel the world.",
      "traduccion": "Si tuviera un millón de dólares, viajaría por el mundo.",
      "respuesta": "had",
      "traduccionRespuesta": "tuviera (Pasado Simple)",
      "opciones": [
        {
          "en": "had",
          "es": "tuviera (Pasado Simple)"
        },
        {
          "en": "have",
          "es": "tengo (Presente)"
        },
        {
          "en": "will have",
          "es": "tendré (Futuro)"
        },
        {
          "en": "would have",
          "es": "tendría"
        }
      ],
      "explicacion": "El Segundo Condicional plantea situaciones imaginarias o hipotéticas en el presente: 'If + Pasado Simple, would + verbo base'."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice • Voz Pasiva",
      "pregunta": "Complete: Coffee ___ grown in many regions of Ecuador.",
      "traduccion": "Completa: El café es cultivado en muchas regiones del Ecuador.",
      "respuesta": "is",
      "traduccionRespuesta": "es (auxiliar pasivo)",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular presente)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "has",
          "es": "ha"
        },
        {
          "en": "did",
          "es": "hizo"
        }
      ],
      "explicacion": "En la Voz Pasiva el enfoque recae sobre la acción o el producto ('Coffee') y se construye con 'to be + participio pasado' ('is grown')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview • Entrevista",
      "pregunta": "How do you answer: 'What would you do if you could visit any country?'",
      "traduccion": "¿Cómo respondes a: '¿Qué harías si pudieras visitar cualquier país?'?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "traduccionRespuesta": "Si pudiera visitar cualquier país, iría a Japón.",
      "opciones": [
        {
          "en": "If I could visit any country, I would go to Japan.",
          "es": "Si pudiera visitar cualquier país, iría a Japón."
        },
        {
          "en": "I used to play soccer.",
          "es": "Solía jugar fútbol."
        },
        {
          "en": "Coffee is grown here.",
          "es": "El café se cultiva aquí."
        },
        {
          "en": "Turn off the lights.",
          "es": "Apaga las luces."
        }
      ],
      "explicacion": "Observa la simetría del Segundo Condicional: 'could' (pasado de can) en la condición y 'would go' en el resultado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language.",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today.",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat?",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place?",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason?",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 2 • 10.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 2 • 10.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 2 • 10.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 2 • 10.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 2 • 10.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 2 • 10.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 2 • 10.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 2 • 10.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 3 • 10.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 3 • 10.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 3 • 10.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 3 • 10.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 3 • 10.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 3 • 10.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 3 • 10.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 3 • 10.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 4 • 10.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 4 • 10.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 4 • 10.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 4 • 10.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 4 • 10.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 4 • 10.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 4 • 10.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 4 • 10.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 5 • 10.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 5 • 10.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 5 • 10.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 5 • 10.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 5 • 10.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 5 • 10.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 5 • 10.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 5 • 10.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 6 • 10.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 6 • 10.º Grado]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 6 • 10.º Grado]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 6 • 10.º Grado]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 6 • 10.º Grado]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 6 • 10.º Grado]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 6 • 10.º Grado]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    }
  ],
  "1.º Bachillerato": [
    {
      "modalidad": "completar",
      "tema": "Past Perfect • Pasado Perfecto",
      "pregunta": "Complete: When we arrived at the station, the train ___ already left.",
      "traduccion": "Completa: Cuando llegamos a la estación, el tren ya había salido.",
      "respuesta": "had",
      "traduccionRespuesta": "había (auxiliar Past Perfect)",
      "opciones": [
        {
          "en": "had",
          "es": "había (Past Perfect)"
        },
        {
          "en": "has",
          "es": "ha (Present Perfect)"
        },
        {
          "en": "was",
          "es": "estaba"
        },
        {
          "en": "did",
          "es": "hizo"
        }
      ],
      "explicacion": "El Pasado Perfecto ('had + participio') se utiliza para dejar claro qué acción ocurrió primero en el pasado (primero salió el tren, luego llegamos)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech • Estilo Indirecto",
      "pregunta": "Direct: 'I am tired.' → Reported: She said she ___ tired.",
      "traduccion": "Directo: 'Estoy cansada.' → Indirecto: Ella dijo que estaba cansada.",
      "respuesta": "was",
      "traduccionRespuesta": "estaba",
      "opciones": [
        {
          "en": "was",
          "es": "estaba (retroceso a pasado)"
        },
        {
          "en": "is",
          "es": "está (presente)"
        },
        {
          "en": "will be",
          "es": "estará"
        },
        {
          "en": "has",
          "es": "tiene"
        }
      ],
      "explicacion": "Al reportar lo que alguien dijo en pasado ('She said...'), los tiempos verbales retroceden un paso: el presente ('am') pasa a pasado ('was')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview • Entrevista",
      "pregunta": "How do you answer: 'Why is learning English important for your future?'",
      "traduccion": "¿Cómo respondes a: '¿Por qué es importante aprender inglés para tu futuro?'?",
      "respuesta": "It opens opportunities for university and international jobs.",
      "traduccionRespuesta": "Abre oportunidades para la universidad y empleos internacionales.",
      "opciones": [
        {
          "en": "It opens opportunities for university and international jobs.",
          "es": "Abre oportunidades para la universidad y empleos internacionales."
        },
        {
          "en": "The train had left.",
          "es": "El tren había salido."
        },
        {
          "en": "She enjoys listening to music.",
          "es": "Ella disfruta escuchar música."
        },
        {
          "en": "Despite the rain, we went.",
          "es": "A pesar de la lluvia, fuimos."
        }
      ],
      "explicacion": "En nivel B1 se valora usar sustantivos abstractos ('opportunities') y conectores claros para justificar opiniones."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language.",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today.",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat?",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place?",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason?",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 2 • 1.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 2 • 1.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 2 • 1.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 2 • 1.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 2 • 1.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 2 • 1.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 2 • 1.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 2 • 1.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 3 • 1.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 3 • 1.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 3 • 1.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 3 • 1.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 3 • 1.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 3 • 1.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 3 • 1.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 3 • 1.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 4 • 1.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 4 • 1.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 4 • 1.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 4 • 1.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 4 • 1.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 4 • 1.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 4 • 1.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 4 • 1.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 5 • 1.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 5 • 1.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 5 • 1.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 5 • 1.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 5 • 1.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 5 • 1.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 5 • 1.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 5 • 1.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 6 • 1.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 6 • 1.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 6 • 1.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 6 • 1.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 6 • 1.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 6 • 1.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 6 • 1.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    }
  ],
  "2.º Bachillerato": [
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "Complete: If I ___ studied harder, I would have passed the test.",
      "traduccion": "Completa: Si hubiera estudiado más duro, habría aprobado el examen.",
      "respuesta": "had",
      "traduccionRespuesta": "hubiera (Past Perfect)",
      "opciones": [
        {
          "en": "had",
          "es": "hubiera (If + Past Perfect)"
        },
        {
          "en": "have",
          "es": "he"
        },
        {
          "en": "would",
          "es": "habría"
        },
        {
          "en": "did",
          "es": "hice"
        }
      ],
      "explicacion": "El Tercer Condicional reflexiona sobre situaciones pasadas que ya no pueden cambiarse: 'If + had + participio, would have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to • Estar acostumbrado",
      "pregunta": "I am used to ___ early for school.",
      "traduccion": "Estoy acostumbrado a despertarme temprano para el colegio.",
      "respuesta": "waking up",
      "traduccionRespuesta": "despertarme (gerundio)",
      "opciones": [
        {
          "en": "waking up",
          "es": "despertarme (-ing)"
        },
        {
          "en": "wake up",
          "es": "despertar (infinitivo)"
        },
        {
          "en": "woke up",
          "es": "desperté (pasado)"
        },
        {
          "en": "waken",
          "es": "forma incorrecta"
        }
      ],
      "explicacion": "A diferencia de 'used to' (solía), la expresión 'be used to' (estar acostumbrado a) lleva la preposición 'to', por lo que el verbo siguiente va en gerundio ('-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What are the pros and cons of social media?'",
      "traduccion": "¿Cómo respondes a: '¿Cuáles son los pros y contras de las redes sociales?'?",
      "respuesta": "They keep us connected, however they can be a distraction.",
      "traduccionRespuesta": "Nos mantienen conectados, sin embargo pueden ser una distracción.",
      "opciones": [
        {
          "en": "They keep us connected, however they can be a distraction.",
          "es": "Nos mantienen conectados, sin embargo pueden ser una distracción."
        },
        {
          "en": "If I had studied, I would have passed.",
          "es": "Si hubiera estudiado, habría aprobado."
        },
        {
          "en": "I wish I could fly.",
          "es": "Desearía poder volar."
        },
        {
          "en": "It was a piece of cake.",
          "es": "Fue pan comido."
        }
      ],
      "explicacion": "El conector 'however' (sin embargo) permite contrastar de forma elegante una ventaja con una desventaja."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language.",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today.",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat?",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place?",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason?",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 2 • 2.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 2 • 2.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 2 • 2.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 2 • 2.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 2 • 2.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 2 • 2.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 2 • 2.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 2 • 2.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 3 • 2.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 3 • 2.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 3 • 2.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 3 • 2.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 3 • 2.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 3 • 2.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 3 • 2.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 3 • 2.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 4 • 2.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 4 • 2.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 4 • 2.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 4 • 2.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 4 • 2.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 4 • 2.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 4 • 2.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 4 • 2.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 5 • 2.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 5 • 2.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 5 • 2.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 5 • 2.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 5 • 2.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 5 • 2.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 5 • 2.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 5 • 2.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 6 • 2.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 6 • 2.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 6 • 2.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 6 • 2.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 6 • 2.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 6 • 2.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 6 • 2.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    }
  ],
  "3.º Bachillerato": [
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect • Futuro Perfecto",
      "pregunta": "By next July, I ___ graduated from high school.",
      "traduccion": "Para el próximo julio, me habré graduado del colegio.",
      "respuesta": "will have",
      "traduccionRespuesta": "me habré (Future Perfect)",
      "opciones": [
        {
          "en": "will have",
          "es": "habré (will have + participio)"
        },
        {
          "en": "will be",
          "es": "estaré"
        },
        {
          "en": "have",
          "es": "he"
        },
        {
          "en": "am going",
          "es": "voy a"
        }
      ],
      "explicacion": "El Futuro Perfecto ('will have + participio pasado') proyecta una acción que ya estará terminada antes de una fecha futura ('By next July')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that regular exercise improves mental health.",
      "traduccion": "Se cree que el ejercicio regular mejora la salud mental.",
      "respuesta": "believed",
      "traduccionRespuesta": "creído / se cree",
      "opciones": [
        {
          "en": "believed",
          "es": "creído (It is believed that...)"
        },
        {
          "en": "believe",
          "es": "creer"
        },
        {
          "en": "believing",
          "es": "creyendo"
        },
        {
          "en": "to believe",
          "es": "para creer"
        }
      ],
      "explicacion": "La estructura impersonal 'It is believed that...' es característica del inglés académico y periodístico para presentar consensos objetivos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview • Entrevista",
      "pregunta": "How do you answer: 'Where do you see yourself in five years?'",
      "traduccion": "¿Cómo respondes a: '¿Dónde te ves en cinco años?'?",
      "respuesta": "In five years, I will have completed my university degree.",
      "traduccionRespuesta": "En cinco años, habré completado mi título universitario.",
      "opciones": [
        {
          "en": "In five years, I will have completed my university degree.",
          "es": "En cinco años, habré completado mi título universitario."
        },
        {
          "en": "I graduated yesterday.",
          "es": "Me gradué ayer."
        },
        {
          "en": "What I need is rest.",
          "es": "Lo que necesito es descanso."
        },
        {
          "en": "Notwithstanding the cost, we bought it.",
          "es": "A pesar del costo, lo compramos."
        }
      ],
      "explicacion": "Pregunta clásica de entrevista universitaria o laboral. Usar Futuro Perfecto ('will have completed') demuestra dominio avanzado B1+/B2."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language.",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today.",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat?",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?'",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place?",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason?",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 2 • 3.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 2 • 3.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 2 • 3.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 2 • 3.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 2 • 3.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 2 • 3.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 2 • 3.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 2 • 3.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 3 • 3.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 3 • 3.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 3 • 3.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 3 • 3.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 3 • 3.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 3 • 3.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 3 • 3.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 3 • 3.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 4 • 3.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 4 • 3.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 4 • 3.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 4 • 3.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 4 • 3.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 4 • 3.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 4 • 3.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 4 • 3.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 5 • 3.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 5 • 3.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 5 • 3.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 5 • 3.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 5 • 3.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 5 • 3.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 5 • 3.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a reason? [Práctica 5 • 3.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por una razón o motivo?",
      "respuesta": "Why",
      "traduccionRespuesta": "Por qué",
      "opciones": [
        {
          "en": "Why",
          "es": "Por qué"
        },
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "What",
          "es": "Qué / Cuál"
        },
        {
          "en": "How",
          "es": "Cómo"
        }
      ],
      "explicacion": "'Why' se usa para preguntar '¿Por qué?', y normalmente respondemos usando 'Because...' (Porque...)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Aprender': [Práctica 6 • 3.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Aprender':",
      "respuesta": "Learn",
      "traduccionRespuesta": "Aprender",
      "opciones": [
        {
          "en": "Learn",
          "es": "Aprender"
        },
        {
          "en": "Teach",
          "es": "Enseñar"
        },
        {
          "en": "Forget",
          "es": "Olvidar"
        },
        {
          "en": "Sleep",
          "es": "Dormir"
        }
      ],
      "explicacion": "'Learn' significa aprender (acción del estudiante), mientras que 'Teach' significa enseñar (acción del docente)."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vocabulary • Vocabulario",
      "pregunta": "Select the correct English translation for 'Preguntar': [Práctica 6 • 3.º Bachillerato]",
      "traduccion": "Selecciona la traducción correcta en inglés para 'Preguntar':",
      "respuesta": "Ask",
      "traduccionRespuesta": "Preguntar",
      "opciones": [
        {
          "en": "Ask",
          "es": "Preguntar"
        },
        {
          "en": "Answer",
          "es": "Responder"
        },
        {
          "en": "Listen",
          "es": "Escuchar"
        },
        {
          "en": "Close",
          "es": "Cerrar"
        }
      ],
      "explicacion": "'Ask' significa preguntar o pedir, y su opuesto directo es 'Answer' (responder)."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: English ___ an international language. [Práctica 6 • 3.º Bachillerato]",
      "traduccion": "Completa: El inglés es un idioma internacional.",
      "respuesta": "is",
      "traduccionRespuesta": "es",
      "opciones": [
        {
          "en": "is",
          "es": "es (singular)"
        },
        {
          "en": "are",
          "es": "son (plural)"
        },
        {
          "en": "am",
          "es": "soy"
        },
        {
          "en": "have",
          "es": "tiene"
        }
      ],
      "explicacion": "Los idiomas ('English', 'Spanish') son sustantivos singulares incontables, por lo que llevan el verbo 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Grammar • Gramática",
      "pregunta": "Complete: We ___ ready to practice today. [Práctica 6 • 3.º Bachillerato]",
      "traduccion": "Completa: Nosotros estamos listos para practicar hoy.",
      "respuesta": "are",
      "traduccionRespuesta": "estamos",
      "opciones": [
        {
          "en": "are",
          "es": "estamos (We/You/They)"
        },
        {
          "en": "is",
          "es": "está"
        },
        {
          "en": "am",
          "es": "estoy"
        },
        {
          "en": "does",
          "es": "auxiliar"
        }
      ],
      "explicacion": "Con el pronombre plural 'We' (nosotros/as), el verbo To Be en presente siempre es 'are'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Polite Expressions • Cortesía",
      "pregunta": "How do you ask someone politely to repeat? [Práctica 6 • 3.º Bachillerato]",
      "traduccion": "¿Cómo pides con educación que alguien repita algo?",
      "respuesta": "Could you repeat that, please?",
      "traduccionRespuesta": "¿Podría repetir eso, por favor?",
      "opciones": [
        {
          "en": "Could you repeat that, please?",
          "es": "¿Podría repetir eso, por favor?"
        },
        {
          "en": "Say it again now!",
          "es": "¡Dilo de nuevo ahora!"
        },
        {
          "en": "What you say?",
          "es": "Gramática incorrecta"
        },
        {
          "en": "I no understand.",
          "es": "Gramática incorrecta"
        }
      ],
      "explicacion": "El verbo modal 'Could' suaviza las peticiones en inglés y las vuelve muy educadas en clase o conversaciones reales."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis • Diagnóstico",
      "pregunta": "How do you answer: 'What is your favorite subject at school?' [Práctica 6 • 3.º Bachillerato]",
      "traduccion": "¿Cómo respondes a: '¿Cuál es tu materia favorita en la escuela/colegio?'?",
      "respuesta": "My favorite subject is English.",
      "traduccionRespuesta": "Mi materia favorita es Inglés.",
      "opciones": [
        {
          "en": "My favorite subject is English.",
          "es": "Mi materia favorita es Inglés."
        },
        {
          "en": "I go to school at seven.",
          "es": "Voy a la escuela a las siete."
        },
        {
          "en": "Yes, I have a pencil.",
          "es": "Sí, tengo un lápiz."
        },
        {
          "en": "Today is Monday.",
          "es": "Hoy es lunes."
        }
      ],
      "explicacion": "Recuerda que los nombres de idiomas como 'English' siempre se escriben con mayúscula inicial en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Question Words • Preguntas",
      "pregunta": "Which question word asks about a place? [Práctica 6 • 3.º Bachillerato]",
      "traduccion": "¿Qué palabra interrogativa pregunta por un lugar?",
      "respuesta": "Where",
      "traduccionRespuesta": "Dónde",
      "opciones": [
        {
          "en": "Where",
          "es": "Dónde"
        },
        {
          "en": "When",
          "es": "Cuándo"
        },
        {
          "en": "Who",
          "es": "Quién"
        },
        {
          "en": "Why",
          "es": "Por qué"
        }
      ],
      "explicacion": "Guía rápida de Wh-questions: 'Where' (dónde - lugar), 'When' (cuándo - tiempo), 'Who' (quién - persona) y 'Why' (por qué - razón)."
    }
  ]
};
