// Banco Principal de Inglés Interactivo (50 actividades por grado × 13 grados = 650 actividades)
const baseDatosEjercicios = {
  "1.º Grado": [
    {
      "modalidad": "opcion_multiple",
      "tema": "Greetings",
      "pregunta": "How do you say 'Hola' in English?",
      "respuesta": "Hello",
      "explicacion": "Se dice 'Hello' o 'Hi' para saludar en inglés.",
      "opciones": [
        "Hello",
        "Goodbye",
        "Please",
        "Sorry"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Greetings",
      "pregunta": "What do you say before going to sleep?",
      "respuesta": "Good night",
      "explicacion": "'Good night' se usa para despedirse al ir a dormir.",
      "opciones": [
        "Good night",
        "Good morning",
        "Good afternoon",
        "Hello"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Colors",
      "pregunta": "What color is the sun?",
      "respuesta": "Yellow",
      "explicacion": "El sol es amarillo ('Yellow').",
      "opciones": [
        "Yellow",
        "Blue",
        "Purple",
        "Black"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Colors",
      "pregunta": "What color is a banana?",
      "respuesta": "Yellow",
      "explicacion": "Un plátano maduro es amarillo ('Yellow').",
      "opciones": [
        "Yellow",
        "Red",
        "Green",
        "Pink"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Colors",
      "pregunta": "What color is the sky on a clear day?",
      "respuesta": "Blue",
      "explicacion": "El cielo despejado es azul ('Blue').",
      "opciones": [
        "Blue",
        "Orange",
        "Brown",
        "White"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Colors",
      "pregunta": "What color are fresh leaves on a tree?",
      "respuesta": "Green",
      "explicacion": "Las hojas frescas son verdes ('Green').",
      "opciones": [
        "Green",
        "Red",
        "Gray",
        "Black"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Colors",
      "pregunta": "What color is a strawberry?",
      "respuesta": "Red",
      "explicacion": "Una fresa es roja ('Red').",
      "opciones": [
        "Red",
        "Blue",
        "Yellow",
        "Green"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Numbers 1-10",
      "pregunta": "Which number comes after two (2)?",
      "respuesta": "Three",
      "explicacion": "Después de 'two' (2) sigue 'three' (3).",
      "opciones": [
        "Three",
        "One",
        "Five",
        "Four"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Numbers 1-10",
      "pregunta": "How many fingers do you have on one hand?",
      "respuesta": "Five",
      "explicacion": "En una mano tenemos cinco dedos ('Five').",
      "opciones": [
        "Five",
        "Three",
        "Eight",
        "Ten"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Numbers 1-10",
      "pregunta": "What number is 'seven'?",
      "respuesta": "7",
      "explicacion": "'Seven' significa siete (7).",
      "opciones": [
        "7",
        "6",
        "8",
        "9"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Numbers 1-10",
      "pregunta": "What number is 'ten'?",
      "respuesta": "10",
      "explicacion": "'Ten' significa diez (10).",
      "opciones": [
        "10",
        "8",
        "9",
        "5"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Animals",
      "pregunta": "Which animal says 'Woof'?",
      "respuesta": "Dog",
      "explicacion": "El perro ('Dog') ladra.",
      "opciones": [
        "Dog",
        "Cat",
        "Cow",
        "Duck"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Animals",
      "pregunta": "Which animal says 'Meow'?",
      "respuesta": "Cat",
      "explicacion": "El gato ('Cat') maúlla.",
      "opciones": [
        "Cat",
        "Dog",
        "Pig",
        "Fish"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Animals",
      "pregunta": "Which animal lives in water and swims?",
      "respuesta": "Fish",
      "explicacion": "El pez ('Fish') vive en el agua.",
      "opciones": [
        "Fish",
        "Bird",
        "Horse",
        "Rabbit"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Animals",
      "pregunta": "Which animal can fly in the sky?",
      "respuesta": "Bird",
      "explicacion": "El pájaro ('Bird') puede volar.",
      "opciones": [
        "Bird",
        "Dog",
        "Turtle",
        "Cow"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Classroom",
      "pregunta": "What do you use to write in your notebook?",
      "respuesta": "Pencil",
      "explicacion": "Usamos un lápiz ('Pencil') para escribir.",
      "opciones": [
        "Pencil",
        "Apple",
        "Chair",
        "Shoe"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Classroom",
      "pregunta": "Where do you sit in the classroom?",
      "respuesta": "Chair",
      "explicacion": "Nos sentamos en una silla ('Chair').",
      "opciones": [
        "Chair",
        "Book",
        "Eraser",
        "Board"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Classroom",
      "pregunta": "What do you read in class?",
      "respuesta": "Book",
      "explicacion": "Leemos un libro ('Book').",
      "opciones": [
        "Book",
        "Ruler",
        "Door",
        "Window"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Polite Words",
      "pregunta": "What do you say when someone gives you a gift?",
      "respuesta": "Thank you",
      "explicacion": "Decimos 'Thank you' (Gracias).",
      "opciones": [
        "Thank you",
        "Goodbye",
        "No",
        "Stop"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Polite Words",
      "pregunta": "What magic word do you use when asking for something?",
      "respuesta": "Please",
      "explicacion": "'Please' significa por favor.",
      "opciones": [
        "Please",
        "Bye",
        "Look",
        "Run"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Family",
      "pregunta": "How do you say 'Mamá' in English?",
      "respuesta": "Mother",
      "explicacion": "'Mother' o 'Mom' significa mamá.",
      "opciones": [
        "Mother",
        "Father",
        "Brother",
        "Sister"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Family",
      "pregunta": "How do you say 'Papá' in English?",
      "respuesta": "Father",
      "explicacion": "'Father' o 'Dad' significa papá.",
      "opciones": [
        "Father",
        "Mother",
        "Grandma",
        "Aunt"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Body Parts",
      "pregunta": "What do you use to see?",
      "respuesta": "Eyes",
      "explicacion": "Usamos los ojos ('Eyes') para ver.",
      "opciones": [
        "Eyes",
        "Ears",
        "Nose",
        "Mouth"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Body Parts",
      "pregunta": "What do you use to listen to music?",
      "respuesta": "Ears",
      "explicacion": "Usamos las orejas ('Ears') para escuchar.",
      "opciones": [
        "Ears",
        "Hands",
        "Feet",
        "Eyes"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Fruits",
      "pregunta": "Which fruit is round and orange?",
      "respuesta": "Orange",
      "explicacion": "'Orange' significa naranja.",
      "opciones": [
        "Orange",
        "Banana",
        "Grape",
        "Pear"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Shapes",
      "pregunta": "A ball has the shape of a ___.",
      "respuesta": "Circle",
      "explicacion": "Una pelota tiene forma de círculo ('Circle').",
      "opciones": [
        "Circle",
        "Square",
        "Triangle",
        "Star"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Feelings",
      "pregunta": "When you smile, you feel ___.",
      "respuesta": "Happy",
      "explicacion": "Cuando sonríes te sientes feliz ('Happy').",
      "opciones": [
        "Happy",
        "Sad",
        "Angry",
        "Scared"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Greetings",
      "pregunta": "Complete the morning greeting: Good ___!",
      "respuesta": "morning",
      "explicacion": "Buenos días se escribe 'Good morning'.",
      "alternativas": [
        "Good morning"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Numbers 1-10",
      "pregunta": "Write the number 1 in English: ___",
      "respuesta": "one",
      "explicacion": "El número 1 se escribe 'one'.",
      "alternativas": [
        "1"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Numbers 1-10",
      "pregunta": "Write the number 2 in English: ___",
      "respuesta": "two",
      "explicacion": "El número 2 se escribe 'two'.",
      "alternativas": [
        "2"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Numbers 1-10",
      "pregunta": "Write the number 4 in English: ___",
      "respuesta": "four",
      "explicacion": "El número 4 se escribe 'four'.",
      "alternativas": [
        "4"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Numbers 1-10",
      "pregunta": "Write the number 6 in English: ___",
      "respuesta": "six",
      "explicacion": "El número 6 se escribe 'six'.",
      "alternativas": [
        "6"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Colors",
      "pregunta": "Milk is white. Write 'blanco' in English: ___",
      "respuesta": "white",
      "explicacion": "Blanco se escribe 'white'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Colors",
      "pregunta": "Night is black. Write 'negro' in English: ___",
      "respuesta": "black",
      "explicacion": "Negro se escribe 'black'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Colors",
      "pregunta": "An apple is red. Write 'rojo' in English: ___",
      "respuesta": "red",
      "explicacion": "Rojo se escribe 'red'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Animals",
      "pregunta": "Complete: A ___ says 'Moo' (vaca).",
      "respuesta": "cow",
      "explicacion": "Vaca en inglés es 'cow'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Animals",
      "pregunta": "Complete: A ___ has long ears and jumps (conejo).",
      "respuesta": "rabbit",
      "explicacion": "Conejo en inglés es 'rabbit'.",
      "alternativas": [
        "bunny"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Classroom",
      "pregunta": "Write 'mesa' in English: ___",
      "respuesta": "table",
      "explicacion": "Mesa se escribe 'table'.",
      "alternativas": [
        "desk"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Classroom",
      "pregunta": "Write 'puerta' in English: ___",
      "respuesta": "door",
      "explicacion": "Puerta se escribe 'door'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Classroom",
      "pregunta": "Write 'ventana' in English: ___",
      "respuesta": "window",
      "explicacion": "Ventana se escribe 'window'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Introduction",
      "pregunta": "Complete: My ___ is Ana. (nombre)",
      "respuesta": "name",
      "explicacion": "'My name is...' significa 'Mi nombre es...'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Introduction",
      "pregunta": "Complete: I ___ six years old.",
      "respuesta": "am",
      "explicacion": "Con 'I' usamos 'am': I am six years old.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Polite Words",
      "pregunta": "Complete: Good ___! (Adiós)",
      "respuesta": "bye",
      "explicacion": "Adiós se dice 'Goodbye' o 'Bye'.",
      "alternativas": [
        "goodbye"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Body Parts",
      "pregunta": "Write 'mano' in English: ___",
      "respuesta": "hand",
      "explicacion": "Mano en inglés es 'hand'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Body Parts",
      "pregunta": "Write 'nariz' in English: ___",
      "respuesta": "nose",
      "explicacion": "Nariz en inglés es 'nose'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Fruits",
      "pregunta": "Write 'manzana' in English: ___",
      "respuesta": "apple",
      "explicacion": "Manzana en inglés es 'apple'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Weather",
      "pregunta": "When it rains, we use an ___ (paraguas).",
      "respuesta": "umbrella",
      "explicacion": "Paraguas se escribe 'umbrella'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Toys",
      "pregunta": "A round toy you kick is a ___ (pelota).",
      "respuesta": "ball",
      "explicacion": "Pelota se escribe 'ball'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What is your name?",
      "respuesta": "My name is Carlos.",
      "explicacion": "Responde diciendo 'My name is...' seguido de tu nombre.",
      "respuestaModelo": "My name is Carlos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: How are you today?",
      "respuesta": "I am fine, thank you!",
      "explicacion": "Una respuesta cordial estándar es 'I am fine, thank you!'.",
      "respuestaModelo": "I am fine, thank you!"
    }
  ],
  "2.º Grado": [
    {
      "modalidad": "opcion_multiple",
      "tema": "Family",
      "pregunta": "Who is your mother's mother?",
      "respuesta": "Grandmother",
      "explicacion": "La madre de tu mamá es tu abuela ('Grandmother').",
      "opciones": [
        "Grandmother",
        "Sister",
        "Aunt",
        "Cousin"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Family",
      "pregunta": "Who is your father's son?",
      "respuesta": "Brother",
      "explicacion": "El hijo de tu papá es tu hermano ('Brother').",
      "opciones": [
        "Brother",
        "Uncle",
        "Grandfather",
        "Nephew"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Numbers 11-20",
      "pregunta": "What number comes after eleven (11)?",
      "respuesta": "Twelve",
      "explicacion": "Después de 11 ('eleven') sigue 12 ('twelve').",
      "opciones": [
        "Twelve",
        "Ten",
        "Thirteen",
        "Twenty"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Numbers 11-20",
      "pregunta": "What number is 'fifteen'?",
      "respuesta": "15",
      "explicacion": "'Fifteen' es quince (15).",
      "opciones": [
        "15",
        "50",
        "14",
        "16"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Numbers 11-20",
      "pregunta": "What number is 'twenty'?",
      "respuesta": "20",
      "explicacion": "'Twenty' es veinte (20).",
      "opciones": [
        "20",
        "12",
        "2",
        "30"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Classroom",
      "pregunta": "What do you use to erase a mistake?",
      "respuesta": "Eraser",
      "explicacion": "Usamos un borrador ('Eraser').",
      "opciones": [
        "Eraser",
        "Ruler",
        "Sharpener",
        "Glue"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Classroom",
      "pregunta": "What do you use to measure lines?",
      "respuesta": "Ruler",
      "explicacion": "Usamos una regla ('Ruler').",
      "opciones": [
        "Ruler",
        "Pencil",
        "Crayon",
        "Book"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Classroom",
      "pregunta": "Where do you keep your pencils?",
      "respuesta": "Pencil case",
      "explicacion": "Guardamos los lápices en la cartuchera ('Pencil case').",
      "opciones": [
        "Pencil case",
        "Lunchbox",
        "Backpack",
        "Board"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Body",
      "pregunta": "How many toes do you have?",
      "respuesta": "Ten",
      "explicacion": "Tenemos diez dedos en los pies ('Ten toes').",
      "opciones": [
        "Ten",
        "Five",
        "Two",
        "Eight"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Body",
      "pregunta": "What is on top of your neck?",
      "respuesta": "Head",
      "explicacion": "Encima del cuello está la cabeza ('Head').",
      "opciones": [
        "Head",
        "Knee",
        "Shoulder",
        "Foot"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "House",
      "pregunta": "Where do you sleep at night?",
      "respuesta": "Bedroom",
      "explicacion": "Dormimos en el dormitorio ('Bedroom').",
      "opciones": [
        "Bedroom",
        "Kitchen",
        "Bathroom",
        "Garden"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "House",
      "pregunta": "Where does your family cook food?",
      "respuesta": "Kitchen",
      "explicacion": "Cocinamos en la cocina ('Kitchen').",
      "opciones": [
        "Kitchen",
        "Bedroom",
        "Garage",
        "Living room"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "House",
      "pregunta": "Where do you brush your teeth?",
      "respuesta": "Bathroom",
      "explicacion": "Nos cepillamos en el baño ('Bathroom').",
      "opciones": [
        "Bathroom",
        "Kitchen",
        "Dining room",
        "Attic"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Food",
      "pregunta": "What do we drink from a cow?",
      "respuesta": "Milk",
      "explicacion": "La leche ('Milk') proviene de la vaca.",
      "opciones": [
        "Milk",
        "Juice",
        "Soda",
        "Tea"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Food",
      "pregunta": "Which food is sweet and cold?",
      "respuesta": "Ice cream",
      "explicacion": "El helado ('Ice cream') es dulce y frío.",
      "opciones": [
        "Ice cream",
        "Soup",
        "Rice",
        "Bread"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Pronouns",
      "pregunta": "Which word replaces 'Maria'?",
      "respuesta": "She",
      "explicacion": "'She' significa ella.",
      "opciones": [
        "She",
        "He",
        "It",
        "They"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Pronouns",
      "pregunta": "Which word replaces 'Carlos'?",
      "respuesta": "He",
      "explicacion": "'He' significa él.",
      "opciones": [
        "He",
        "She",
        "We",
        "It"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Pronouns",
      "pregunta": "Which word is used for one animal or object?",
      "respuesta": "It",
      "explicacion": "'It' se usa para un objeto o animal.",
      "opciones": [
        "It",
        "He",
        "She",
        "You"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Verbs",
      "pregunta": "What do you do with a book?",
      "respuesta": "Read",
      "explicacion": "Con un libro leemos ('Read').",
      "opciones": [
        "Read",
        "Eat",
        "Drink",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Verbs",
      "pregunta": "What do you do with water?",
      "respuesta": "Drink",
      "explicacion": "El agua se bebe ('Drink').",
      "opciones": [
        "Drink",
        "Write",
        "Jump",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Verbs",
      "pregunta": "What do birds do in the sky?",
      "respuesta": "Fly",
      "explicacion": "Los pájaros vuelan ('Fly').",
      "opciones": [
        "Fly",
        "Swim",
        "Drive",
        "Cook"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Adjectives",
      "pregunta": "An elephant is very ___.",
      "respuesta": "Big",
      "explicacion": "Un elefante es muy grande ('Big').",
      "opciones": [
        "Big",
        "Small",
        "Short",
        "Thin"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Adjectives",
      "pregunta": "An ant is very ___.",
      "respuesta": "Small",
      "explicacion": "Una hormiga es muy pequeña ('Small').",
      "opciones": [
        "Small",
        "Huge",
        "Tall",
        "Heavy"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Shapes",
      "pregunta": "A box has the shape of a ___.",
      "respuesta": "Square",
      "explicacion": "Una caja tiene lados cuadrados ('Square').",
      "opciones": [
        "Square",
        "Circle",
        "Oval",
        "Star"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Clothes",
      "pregunta": "What do you wear on your feet?",
      "respuesta": "Shoes",
      "explicacion": "Usamos zapatos ('Shoes') en los pies.",
      "opciones": [
        "Shoes",
        "Hat",
        "Shirt",
        "Gloves"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Clothes",
      "pregunta": "What do you wear on your head?",
      "respuesta": "Hat",
      "explicacion": "Usamos sombrero o gorra ('Hat') en la cabeza.",
      "opciones": [
        "Hat",
        "Socks",
        "Pants",
        "Belt"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Nature",
      "pregunta": "What shines in the sky at night?",
      "respuesta": "Moon",
      "explicacion": "La luna ('Moon') brilla de noche.",
      "opciones": [
        "Moon",
        "Sun",
        "Cloud",
        "Rainbow"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: She ___ my sister.",
      "respuesta": "is",
      "explicacion": "Con 'She' usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: He ___ my brother.",
      "respuesta": "is",
      "explicacion": "Con 'He' usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: I ___ a student.",
      "respuesta": "am",
      "explicacion": "Con 'I' siempre usamos 'am'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: It ___ a cute cat.",
      "respuesta": "is",
      "explicacion": "Con 'It' usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Family",
      "pregunta": "Write 'hermana' in English: ___",
      "respuesta": "sister",
      "explicacion": "Hermana se escribe 'sister'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Family",
      "pregunta": "Write 'abuelo' in English: ___",
      "respuesta": "grandfather",
      "explicacion": "Abuelo se escribe 'grandfather' o 'grandpa'.",
      "alternativas": [
        "grandpa"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Numbers 11-20",
      "pregunta": "Write the number 13 in English: ___",
      "respuesta": "thirteen",
      "explicacion": "13 se escribe 'thirteen'.",
      "alternativas": [
        "13"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Numbers 11-20",
      "pregunta": "Write the number 18 in English: ___",
      "respuesta": "eighteen",
      "explicacion": "18 se escribe 'eighteen'.",
      "alternativas": [
        "18"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Body",
      "pregunta": "Complete: Clap your ___! (manos)",
      "respuesta": "hands",
      "explicacion": "Aplaude con tus manos ('hands').",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Body",
      "pregunta": "Complete: Open your ___! (boca)",
      "respuesta": "mouth",
      "explicacion": "Abre tu boca ('mouth').",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "House",
      "pregunta": "Write 'casa' in English: ___",
      "respuesta": "house",
      "explicacion": "Casa se escribe 'house'.",
      "alternativas": [
        "home"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Food",
      "pregunta": "Write 'pan' in English: ___",
      "respuesta": "bread",
      "explicacion": "Pan se escribe 'bread'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Food",
      "pregunta": "Write 'agua' in English: ___",
      "respuesta": "water",
      "explicacion": "Agua se escribe 'water'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Pronouns",
      "pregunta": "Complete: ___ are my friend. (Tú)",
      "respuesta": "you",
      "explicacion": "Tú en inglés es 'You'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Articles",
      "pregunta": "Complete with 'a' or 'an': ___ apple.",
      "respuesta": "an",
      "explicacion": "Usamos 'an' antes de sonido vocal: 'an apple'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Articles",
      "pregunta": "Complete with 'a' or 'an': ___ dog.",
      "respuesta": "a",
      "explicacion": "Usamos 'a' antes de consonante: 'a dog'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Articles",
      "pregunta": "Complete with 'a' or 'an': ___ elephant.",
      "respuesta": "an",
      "explicacion": "'Elephant' empieza con vocal, por eso usamos 'an'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Colors",
      "pregunta": "Red + Yellow = ___ (anaranjado)",
      "respuesta": "orange",
      "explicacion": "Rojo más amarillo da anaranjado ('orange').",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Colors",
      "pregunta": "Blue + Yellow = ___ (verde)",
      "respuesta": "green",
      "explicacion": "Azul más amarillo da verde ('green').",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Plurals",
      "pregunta": "One cat, two ___.",
      "respuesta": "cats",
      "explicacion": "Agregamos -s para el plural: 'cats'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Plurals",
      "pregunta": "One book, three ___.",
      "respuesta": "books",
      "explicacion": "Agregamos -s para el plural: 'books'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: Who is in your family?",
      "respuesta": "I live with my mom, dad, and sister.",
      "explicacion": "Nombra a los miembros de tu familia en inglés.",
      "respuestaModelo": "I live with my mom, dad, and sister."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: Where are you from?",
      "respuesta": "I am from Ecuador.",
      "explicacion": "Responde indicando tu país: 'I am from Ecuador.'.",
      "respuestaModelo": "I am from Ecuador."
    }
  ],
  "3.º Grado": [
    {
      "modalidad": "opcion_multiple",
      "tema": "Days of Week",
      "pregunta": "Which day comes after Monday?",
      "respuesta": "Tuesday",
      "explicacion": "Después de lunes ('Monday') sigue martes ('Tuesday').",
      "opciones": [
        "Tuesday",
        "Sunday",
        "Friday",
        "Thursday"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Days of Week",
      "pregunta": "Which days are the weekend?",
      "respuesta": "Saturday and Sunday",
      "explicacion": "El fin de semana es sábado y domingo.",
      "opciones": [
        "Saturday and Sunday",
        "Monday and Tuesday",
        "Wednesday and Thursday",
        "Friday and Monday"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Days of Week",
      "pregunta": "What is the first day of the school week?",
      "respuesta": "Monday",
      "explicacion": "La semana escolar inicia el lunes ('Monday').",
      "opciones": [
        "Monday",
        "Saturday",
        "Sunday",
        "Wednesday"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Months",
      "pregunta": "Which month is Christmas in?",
      "respuesta": "December",
      "explicacion": "Navidad es en diciembre ('December').",
      "opciones": [
        "December",
        "October",
        "January",
        "July"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Months",
      "pregunta": "Which is the first month of the year?",
      "respuesta": "January",
      "explicacion": "Enero ('January') es el primer mes.",
      "opciones": [
        "January",
        "March",
        "May",
        "February"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Verb To Be",
      "pregunta": "Choose the correct form: We ___ happy students.",
      "respuesta": "are",
      "explicacion": "Con 'We' usamos 'are'.",
      "opciones": [
        "are",
        "is",
        "am",
        "be"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Verb To Be",
      "pregunta": "Choose the correct form: They ___ in the park.",
      "respuesta": "are",
      "explicacion": "Con 'They' usamos 'are'.",
      "opciones": [
        "are",
        "is",
        "am",
        "has"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Verb To Be",
      "pregunta": "Choose the negative form: He ___ at home.",
      "respuesta": "isn't",
      "explicacion": "Para 'He' en negativo usamos 'is not' o 'isn't'.",
      "opciones": [
        "isn't",
        "aren't",
        "amn't",
        "don't"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Prepositions",
      "pregunta": "The cat is ___ the box. (dentro)",
      "respuesta": "in",
      "explicacion": "'In' significa dentro de.",
      "opciones": [
        "in",
        "on",
        "under",
        "behind"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Prepositions",
      "pregunta": "The book is ___ the table. (encima)",
      "respuesta": "on",
      "explicacion": "'On' significa sobre o encima de.",
      "opciones": [
        "on",
        "in",
        "under",
        "between"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Prepositions",
      "pregunta": "The shoes are ___ the bed. (debajo)",
      "respuesta": "under",
      "explicacion": "'Under' significa debajo de.",
      "opciones": [
        "under",
        "on",
        "in",
        "next to"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Numbers 20-100",
      "pregunta": "What number is 'thirty'?",
      "respuesta": "30",
      "explicacion": "'Thirty' es treinta (30).",
      "opciones": [
        "30",
        "13",
        "3",
        "40"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Numbers 20-100",
      "pregunta": "What number is 'fifty'?",
      "respuesta": "50",
      "explicacion": "'Fifty' es cincuenta (50).",
      "opciones": [
        "50",
        "15",
        "5",
        "60"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Numbers 20-100",
      "pregunta": "What number is 'one hundred'?",
      "respuesta": "100",
      "explicacion": "'One hundred' es cien (100).",
      "opciones": [
        "100",
        "10",
        "1000",
        "20"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Transport",
      "pregunta": "Which transport flies in the air?",
      "respuesta": "Airplane",
      "explicacion": "El avión ('Airplane') viaja por el aire.",
      "opciones": [
        "Airplane",
        "Car",
        "Boat",
        "Bicycle"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Transport",
      "pregunta": "Which transport travels on water?",
      "respuesta": "Boat",
      "explicacion": "El bote o barco ('Boat') viaja en el agua.",
      "opciones": [
        "Boat",
        "Train",
        "Bus",
        "Motorcycle"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Actions",
      "pregunta": "I ___ with my legs in the park.",
      "respuesta": "run",
      "explicacion": "Corremos ('run') en el parque.",
      "opciones": [
        "run",
        "sleep",
        "eat",
        "read"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Actions",
      "pregunta": "We ___ in the swimming pool.",
      "respuesta": "swim",
      "explicacion": "Nadamos ('swim') en la piscina.",
      "opciones": [
        "swim",
        "drive",
        "fly",
        "write"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Have / Has",
      "pregunta": "I ___ two brothers.",
      "respuesta": "have",
      "explicacion": "Con 'I' usamos 'have'.",
      "opciones": [
        "have",
        "has",
        "am",
        "is"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Have / Has",
      "pregunta": "She ___ a pink backpack.",
      "respuesta": "has",
      "explicacion": "Con 'She' usamos 'has'.",
      "opciones": [
        "has",
        "have",
        "are",
        "am"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Weather",
      "pregunta": "When the sun is shining, it is ___.",
      "respuesta": "sunny",
      "explicacion": "Soleado se dice 'sunny'.",
      "opciones": [
        "sunny",
        "rainy",
        "snowy",
        "windy"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Weather",
      "pregunta": "When water falls from clouds, it is ___.",
      "respuesta": "rainy",
      "explicacion": "Lluvioso se dice 'rainy'.",
      "opciones": [
        "rainy",
        "sunny",
        "hot",
        "dry"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Demonstratives",
      "pregunta": "___ is my pencil here. (cerca, singular)",
      "respuesta": "This",
      "explicacion": "'This' se usa para un objeto cercano.",
      "opciones": [
        "This",
        "That",
        "These",
        "Those"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Demonstratives",
      "pregunta": "___ is a bird far in the tree. (lejos, singular)",
      "respuesta": "That",
      "explicacion": "'That' se usa para un objeto lejano.",
      "opciones": [
        "That",
        "This",
        "These",
        "Those"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Questions",
      "pregunta": "___ is your birthday? - In May.",
      "respuesta": "When",
      "explicacion": "'When' pregunta por el tiempo (Cuándo).",
      "opciones": [
        "When",
        "Where",
        "Who",
        "What"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Questions",
      "pregunta": "___ do you live? - In Puyo.",
      "respuesta": "Where",
      "explicacion": "'Where' pregunta por el lugar (Dónde).",
      "opciones": [
        "Where",
        "When",
        "Who",
        "Why"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Questions",
      "pregunta": "___ is that boy? - He is my cousin.",
      "respuesta": "Who",
      "explicacion": "'Who' pregunta por personas (Quién).",
      "opciones": [
        "Who",
        "What",
        "Where",
        "When"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: You ___ my best friend.",
      "respuesta": "are",
      "explicacion": "Con 'You' usamos 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: They ___ from Ecuador.",
      "respuesta": "are",
      "explicacion": "Con 'They' usamos 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Days of Week",
      "pregunta": "Write 'viernes' in English: ___",
      "respuesta": "friday",
      "explicacion": "Viernes se escribe 'Friday'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Days of Week",
      "pregunta": "Write 'domingo' in English: ___",
      "respuesta": "sunday",
      "explicacion": "Domingo se escribe 'Sunday'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Months",
      "pregunta": "Write 'agosto' in English: ___",
      "respuesta": "august",
      "explicacion": "Agosto se escribe 'August'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Have / Has",
      "pregunta": "Complete: He ___ a new bicycle.",
      "respuesta": "has",
      "explicacion": "Tercera persona singular ('He') lleva 'has'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Have / Has",
      "pregunta": "Complete: We ___ English class today.",
      "respuesta": "have",
      "explicacion": "'We' lleva 'have'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "There is/are",
      "pregunta": "Complete: There ___ one apple on the desk.",
      "respuesta": "is",
      "explicacion": "Para singular usamos 'There is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "There is/are",
      "pregunta": "Complete: There ___ five books in my bag.",
      "respuesta": "are",
      "explicacion": "Para plural usamos 'There are'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Prepositions",
      "pregunta": "The ball is ___ the chair. (debajo)",
      "respuesta": "under",
      "explicacion": "Debajo se escribe 'under'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Numbers",
      "pregunta": "Write 40 in English: ___",
      "respuesta": "forty",
      "explicacion": "40 se escribe 'forty'.",
      "alternativas": [
        "40"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Numbers",
      "pregunta": "Write 80 in English: ___",
      "respuesta": "eighty",
      "explicacion": "80 se escribe 'eighty'.",
      "alternativas": [
        "80"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Plurals",
      "pregunta": "One child, two ___.",
      "respuesta": "children",
      "explicacion": "Plural irregular: 'children'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Plurals",
      "pregunta": "One foot, two ___.",
      "respuesta": "feet",
      "explicacion": "Plural irregular: 'feet'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Possessives",
      "pregunta": "Complete: This is ___ book. (de mí / mi)",
      "respuesta": "my",
      "explicacion": "'My' significa mi.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Possessives",
      "pregunta": "Complete: What is ___ name? (tu)",
      "respuesta": "your",
      "explicacion": "'Your' significa tu.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Actions",
      "pregunta": "Complete: I ___ my teeth every day. (cepillo)",
      "respuesta": "brush",
      "explicacion": "'Brush my teeth' = cepillar mis dientes.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Weather",
      "pregunta": "Today is very ___! (caluroso)",
      "respuesta": "hot",
      "explicacion": "Caluroso se dice 'hot'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Weather",
      "pregunta": "In winter it is very ___. (frío)",
      "respuesta": "cold",
      "explicacion": "Frío se dice 'cold'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Question Words",
      "pregunta": "Complete: ___ old are you?",
      "respuesta": "how",
      "explicacion": "'How old are you?' = ¿Cuántos años tienes?",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Greetings",
      "pregunta": "Complete: Nice to ___ you! (conocerte)",
      "respuesta": "meet",
      "explicacion": "'Nice to meet you' = Mucho gusto.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What day is today?",
      "respuesta": "Today is Wednesday.",
      "explicacion": "Responde con 'Today is...' y el día de la semana.",
      "respuestaModelo": "Today is Wednesday."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: When is your birthday?",
      "respuesta": "My birthday is in October.",
      "explicacion": "Di 'My birthday is in...' y el mes.",
      "respuestaModelo": "My birthday is in October."
    }
  ],
  "4.º Grado": [
    {
      "modalidad": "opcion_multiple",
      "tema": "Can / Can't",
      "pregunta": "Birds ___ fly, but dogs ___.",
      "respuesta": "can / can't",
      "explicacion": "Las aves pueden volar ('can') y los perros no ('can't').",
      "opciones": [
        "can / can't",
        "can't / can",
        "is / isn't",
        "do / don't"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Can / Can't",
      "pregunta": "___ you swim fast? - Yes, I can.",
      "respuesta": "Can",
      "explicacion": "Para preguntar habilidades usamos 'Can'.",
      "opciones": [
        "Can",
        "Do",
        "Are",
        "Is"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Prepositions",
      "pregunta": "The bank is ___ the school and the park.",
      "respuesta": "between",
      "explicacion": "'Between' significa entre dos lugares.",
      "opciones": [
        "between",
        "under",
        "in",
        "on"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Prepositions",
      "pregunta": "The pharmacy is ___ the hospital. (al lado)",
      "respuesta": "next to",
      "explicacion": "'Next to' significa al lado de.",
      "opciones": [
        "next to",
        "under",
        "in",
        "above"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Clothes",
      "pregunta": "When it is cold, I wear a warm ___.",
      "respuesta": "jacket",
      "explicacion": "Cuando hace frío usamos chaqueta ('jacket').",
      "opciones": [
        "jacket",
        "shorts",
        "swimsuit",
        "sandals"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Present Continuous",
      "pregunta": "Look! She ___ playing soccer now.",
      "respuesta": "is",
      "explicacion": "Con 'She' usamos 'is + verbo-ing'.",
      "opciones": [
        "is",
        "are",
        "am",
        "do"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Present Continuous",
      "pregunta": "They are ___ lunch right now.",
      "respuesta": "eating",
      "explicacion": "Después de 'are' el verbo lleva '-ing'.",
      "opciones": [
        "eating",
        "eat",
        "eats",
        "ate"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Telling Time",
      "pregunta": "It is 3:30. It is half past ___.",
      "respuesta": "three",
      "explicacion": "3:30 se dice 'half past three'.",
      "opciones": [
        "three",
        "four",
        "thirty",
        "half"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Telling Time",
      "pregunta": "It is 7:00. It is seven ___.",
      "respuesta": "o'clock",
      "explicacion": "La hora en punto usa 'o'clock'.",
      "opciones": [
        "o'clock",
        "past",
        "quarter",
        "half"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Food & Drinks",
      "pregunta": "Which one is a vegetable?",
      "respuesta": "Carrot",
      "explicacion": "La zanahoria ('Carrot') es un vegetal.",
      "opciones": [
        "Carrot",
        "Apple",
        "Banana",
        "Milk"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Demonstratives",
      "pregunta": "___ are my new shoes here. (cerca, plural)",
      "respuesta": "These",
      "explicacion": "'These' se usa para varios objetos cercanos.",
      "opciones": [
        "These",
        "This",
        "That",
        "Those"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Demonstratives",
      "pregunta": "___ are stars in the sky. (lejos, plural)",
      "respuesta": "Those",
      "explicacion": "'Those' se usa para varios objetos lejanos.",
      "opciones": [
        "Those",
        "These",
        "This",
        "That"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Can / Can't",
      "pregunta": "Complete: A fish ___ swim very well.",
      "respuesta": "can",
      "explicacion": "Los peces pueden nadar: 'can'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Complete: I ___ studying English now.",
      "respuesta": "am",
      "explicacion": "Con 'I' usamos 'am'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Complete: We are ___ (read) a story.",
      "respuesta": "reading",
      "explicacion": "Agregamos -ing al verbo 'read': 'reading'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Possessives",
      "pregunta": "Complete: Carlos has a bike. It is ___ bike. (su, de él)",
      "respuesta": "his",
      "explicacion": "'His' significa su (de él).",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Possessives",
      "pregunta": "Complete: Ana has a doll. It is ___ doll. (su, de ella)",
      "respuesta": "her",
      "explicacion": "'Her' significa su (de ella).",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Clothes",
      "pregunta": "Write 'camiseta' in English: ___",
      "respuesta": "t-shirt",
      "explicacion": "Camiseta se escribe 't-shirt'.",
      "alternativas": [
        "shirt"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Places",
      "pregunta": "Where do you buy medicine? At the ___.",
      "respuesta": "pharmacy",
      "explicacion": "Compramos medicinas en la farmacia ('pharmacy').",
      "alternativas": [
        "drugstore"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Numbers",
      "pregunta": "Write 100 in English: one ___",
      "respuesta": "hundred",
      "explicacion": "100 es 'one hundred'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What can you do very well?",
      "respuesta": "I can play soccer and draw.",
      "explicacion": "Usa 'I can...' para mencionar tus habilidades.",
      "respuestaModelo": "I can play soccer and draw."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: What are you wearing today?",
      "respuesta": "I am wearing a blue shirt and jeans.",
      "explicacion": "Usa 'I am wearing...' para describir tu ropa.",
      "respuestaModelo": "I am wearing a blue shirt and jeans."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What time do you wake up?",
      "respuesta": "I wake up at six o'clock.",
      "explicacion": "Responde con 'I wake up at...' y la hora.",
      "respuestaModelo": "I wake up at six o'clock."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and say aloud: These are my books and those are your pencils.",
      "respuesta": "These are my books and those are your pencils.",
      "explicacion": "Practica 'These' (cerca) y 'Those' (lejos).",
      "respuestaModelo": "These are my books and those are your pencils."
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder':",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct?",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason:",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat?",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun!",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn.",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress!",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What is your favorite subject at school?",
      "respuesta": "My favorite subject is English.",
      "explicacion": "Responde diciendo 'My favorite subject is...'.",
      "respuestaModelo": "My favorite subject is English."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and ask a polite question in English:",
      "respuesta": "Excuse me, can you help me, please?",
      "explicacion": "Practica pedir ayuda con cortesía en inglés.",
      "respuestaModelo": "Excuse me, can you help me, please?"
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender': (4.º Grado)",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar': (4.º Grado)",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder': (4.º Grado)",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct? (4.º Grado)",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason: (4.º Grado)",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat? (4.º Grado)",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___ (4.º Grado)",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___ (4.º Grado)",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___ (4.º Grado)",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun! (4.º Grado)",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn. (4.º Grado)",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress! (4.º Grado)",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    }
  ],
  "5.º Grado": [
    {
      "modalidad": "opcion_multiple",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning.",
      "respuesta": "walks",
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo.",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "walked"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Present Simple",
      "pregunta": "They ___ soccer on Saturdays.",
      "respuesta": "play",
      "explicacion": "Con 'They' el verbo va en forma base: 'play'.",
      "opciones": [
        "play",
        "plays",
        "playing",
        "is play"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Present Simple",
      "pregunta": "He ___ like broccoli.",
      "respuesta": "doesn't",
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'.",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Present Simple",
      "pregunta": "___ you live near the school?",
      "respuesta": "Do",
      "explicacion": "Para preguntar con 'you' usamos 'Do'.",
      "opciones": [
        "Do",
        "Does",
        "Is",
        "Are"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Present Simple",
      "pregunta": "___ Maria study English?",
      "respuesta": "Does",
      "explicacion": "Para preguntar con 'Maria' (She) usamos 'Does'.",
      "opciones": [
        "Does",
        "Do",
        "Is",
        "Has"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Adverbs of Frequency",
      "pregunta": "I ___ brush my teeth (100% of the time).",
      "respuesta": "always",
      "explicacion": "'Always' significa siempre (100%).",
      "opciones": [
        "always",
        "never",
        "sometimes",
        "rarely"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Adverbs of Frequency",
      "pregunta": "I ___ eat rocks (0% of the time).",
      "respuesta": "never",
      "explicacion": "'Never' significa nunca (0%).",
      "opciones": [
        "never",
        "always",
        "usually",
        "often"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Daily Routines",
      "pregunta": "What do you do at 7:00 AM before school?",
      "respuesta": "Have breakfast",
      "explicacion": "Por la mañana desayunamos ('Have breakfast').",
      "opciones": [
        "Have breakfast",
        "Have dinner",
        "Go to bed",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Object Pronouns",
      "pregunta": "I love my mom. I love ___.",
      "respuesta": "her",
      "explicacion": "El pronombre objeto para 'she' es 'her'.",
      "opciones": [
        "her",
        "she",
        "him",
        "them"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Object Pronouns",
      "pregunta": "Look at those dogs! Look at ___.",
      "respuesta": "them",
      "explicacion": "El pronombre objeto para 'they' es 'them'.",
      "opciones": [
        "them",
        "they",
        "us",
        "it"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Like + -ing",
      "pregunta": "I like ___ video games.",
      "respuesta": "playing",
      "explicacion": "Después de 'like' usamos verbo con '-ing'.",
      "opciones": [
        "playing",
        "play",
        "plays",
        "played"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Prepositions of Time",
      "pregunta": "My English class is ___ Monday.",
      "respuesta": "on",
      "explicacion": "Con días de la semana usamos 'on'.",
      "opciones": [
        "on",
        "in",
        "at",
        "under"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "Complete: My father ___ (work) in a hospital.",
      "respuesta": "works",
      "explicacion": "Tercera persona singular: 'works'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "Complete: She ___ (watch) TV in the evening.",
      "respuesta": "watches",
      "explicacion": "Verbos terminados en -ch agregan -es: 'watches'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "Complete: We ___ not eat junk food.",
      "respuesta": "do",
      "explicacion": "Con 'We' usamos el auxiliar 'do'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Prepositions of Time",
      "pregunta": "Complete: I sleep ___ night.",
      "respuesta": "at",
      "explicacion": "Decimos 'at night'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Prepositions of Time",
      "pregunta": "Complete: My birthday is ___ July.",
      "respuesta": "in",
      "explicacion": "Con meses usamos 'in'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Daily Routines",
      "pregunta": "Complete: I ___ my homework in the afternoon.",
      "respuesta": "do",
      "explicacion": "'Do my homework' = hacer mi tarea.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Question Words",
      "pregunta": "Complete: ___ often do you exercise? - Twice a week.",
      "respuesta": "how",
      "explicacion": "'How often' pregunta por la frecuencia.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Time",
      "pregunta": "Write 6:15: It is a ___ past six.",
      "respuesta": "quarter",
      "explicacion": "15 minutos es 'a quarter'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What is your daily routine in the morning?",
      "respuesta": "I wake up at six, brush my teeth, and have breakfast.",
      "explicacion": "Usa verbos en Presente Simple para contar tu rutina.",
      "respuestaModelo": "I wake up at six, brush my teeth, and have breakfast."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: How often do you read books?",
      "respuesta": "I usually read books in the evening.",
      "explicacion": "Incluye un adverbio de frecuencia como 'always', 'usually' o 'sometimes'.",
      "respuestaModelo": "I usually read books in the evening."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What does your mother or father do?",
      "respuesta": "My mother is a teacher and she works at a school.",
      "explicacion": "Recuerda agregar -s al verbo en tercera persona.",
      "respuestaModelo": "My mother is a teacher and she works at a school."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: What do you like doing on weekends?",
      "respuesta": "I like playing soccer with my friends.",
      "explicacion": "Usa 'I like + verbo-ing'.",
      "respuestaModelo": "I like playing soccer with my friends."
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder':",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct?",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason:",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat?",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun!",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn.",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress!",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What is your favorite subject at school?",
      "respuesta": "My favorite subject is English.",
      "explicacion": "Responde diciendo 'My favorite subject is...'.",
      "respuestaModelo": "My favorite subject is English."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and ask a polite question in English:",
      "respuesta": "Excuse me, can you help me, please?",
      "explicacion": "Practica pedir ayuda con cortesía en inglés.",
      "respuestaModelo": "Excuse me, can you help me, please?"
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender': (5.º Grado)",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar': (5.º Grado)",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder': (5.º Grado)",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct? (5.º Grado)",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason: (5.º Grado)",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat? (5.º Grado)",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___ (5.º Grado)",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___ (5.º Grado)",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___ (5.º Grado)",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun! (5.º Grado)",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn. (5.º Grado)",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress! (5.º Grado)",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    }
  ],
  "6.º Grado": [
    {
      "modalidad": "opcion_multiple",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse.",
      "respuesta": "bigger",
      "explicacion": "Adjetivos cortos de 1 sílaba CVC duplican consonante + -er: 'bigger'.",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Comparatives",
      "pregunta": "Math is ___ than coloring.",
      "respuesta": "more difficult",
      "explicacion": "Adjetivos largos usan 'more + adjetivo + than'.",
      "opciones": [
        "more difficult",
        "difficulter",
        "most difficult",
        "difficult"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Comparatives",
      "pregunta": "This book is ___ than that one. (bueno)",
      "respuesta": "better",
      "explicacion": "El comparativo irregular de 'good' es 'better'.",
      "opciones": [
        "better",
        "gooder",
        "best",
        "more good"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Countable/Uncountable",
      "pregunta": "How ___ apples are in the basket?",
      "respuesta": "many",
      "explicacion": "'Apples' es contable plural, usamos 'How many'.",
      "opciones": [
        "many",
        "much",
        "any",
        "little"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Countable/Uncountable",
      "pregunta": "How ___ water do you drink a day?",
      "respuesta": "much",
      "explicacion": "'Water' es incontable, usamos 'How much'.",
      "opciones": [
        "much",
        "many",
        "few",
        "a"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Some / Any",
      "pregunta": "There are ___ oranges on the table.",
      "respuesta": "some",
      "explicacion": "En oraciones afirmativas plurales usamos 'some'.",
      "opciones": [
        "some",
        "any",
        "much",
        "a"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Some / Any",
      "pregunta": "Are there ___ bananas in the fridge?",
      "respuesta": "any",
      "explicacion": "En preguntas usamos 'any'.",
      "opciones": [
        "any",
        "some",
        "much",
        "an"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Past of To Be",
      "pregunta": "Yesterday I ___ at the library.",
      "respuesta": "was",
      "explicacion": "El pasado de 'am' para 'I' es 'was'.",
      "opciones": [
        "was",
        "were",
        "am",
        "is"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Past of To Be",
      "pregunta": "They ___ very tired after the game.",
      "respuesta": "were",
      "explicacion": "El pasado de 'are' para 'They' es 'were'.",
      "opciones": [
        "were",
        "was",
        "are",
        "be"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Must / Mustn't",
      "pregunta": "You ___ wear a seatbelt in the car.",
      "respuesta": "must",
      "explicacion": "'Must' expresa obligación o regla importante.",
      "opciones": [
        "must",
        "mustn't",
        "can't",
        "don't"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Directions",
      "pregunta": "Go ___ ahead for two blocks.",
      "respuesta": "straight",
      "explicacion": "'Go straight ahead' = sigue recto.",
      "opciones": [
        "straight",
        "left",
        "right",
        "under"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Professions",
      "pregunta": "Who puts out fires and rescues people?",
      "respuesta": "Firefighter",
      "explicacion": "El bombero ('Firefighter') apaga incendios.",
      "opciones": [
        "Firefighter",
        "Chef",
        "Pilot",
        "Artist"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "Complete: A cheetah is ___ (fast) than a horse.",
      "respuesta": "faster",
      "explicacion": "Comparativo de 'fast': 'faster'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "Complete: Quito is ___ (cold) than Guayaquil.",
      "respuesta": "colder",
      "explicacion": "Comparativo de 'cold': 'colder'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Complete: She ___ not at school yesterday.",
      "respuesta": "was",
      "explicacion": "Negativo pasado singular: 'was not' / 'wasn't'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Complete: ___ you at the party last night?",
      "respuesta": "were",
      "explicacion": "Pregunta en pasado con 'you': 'Were'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "Complete: How ___ students are in your class?",
      "respuesta": "many",
      "explicacion": "'Students' es contable: 'How many'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "Complete: There isn't ___ milk left.",
      "respuesta": "any",
      "explicacion": "En negativas incontables usamos 'any' o 'much'.",
      "alternativas": [
        "much"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Complete: Look! It is ___ (rain) outside.",
      "respuesta": "raining",
      "explicacion": "'Rain' + -ing = 'raining'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Future Plans",
      "pregunta": "Complete: I am ___ to visit my grandma tomorrow.",
      "respuesta": "going",
      "explicacion": "'Be going to' expresa planes futuros.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: Compare two animals in English.",
      "respuesta": "A lion is faster and stronger than a turtle.",
      "explicacion": "Usa adjetivos comparativos con '-er than' o 'more ... than'.",
      "respuestaModelo": "A lion is faster and stronger than a turtle."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: Where were you yesterday afternoon?",
      "respuesta": "I was at home doing my homework.",
      "explicacion": "Usa 'I was...' para hablar de tu ubicación ayer.",
      "respuestaModelo": "I was at home doing my homework."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What do you want to be when you grow up?",
      "respuesta": "I want to be a doctor to help people.",
      "explicacion": "Usa 'I want to be a...' y una profesión.",
      "respuestaModelo": "I want to be a doctor to help people."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and give directions: How do I get to the park?",
      "respuesta": "Go straight ahead and turn left.",
      "explicacion": "Usa 'Go straight', 'turn left' o 'turn right'.",
      "respuestaModelo": "Go straight ahead and turn left."
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder':",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct?",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason:",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat?",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun!",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn.",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress!",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What is your favorite subject at school?",
      "respuesta": "My favorite subject is English.",
      "explicacion": "Responde diciendo 'My favorite subject is...'.",
      "respuestaModelo": "My favorite subject is English."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and ask a polite question in English:",
      "respuesta": "Excuse me, can you help me, please?",
      "explicacion": "Practica pedir ayuda con cortesía en inglés.",
      "respuestaModelo": "Excuse me, can you help me, please?"
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender': (6.º Grado)",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar': (6.º Grado)",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder': (6.º Grado)",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct? (6.º Grado)",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason: (6.º Grado)",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat? (6.º Grado)",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___ (6.º Grado)",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___ (6.º Grado)",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___ (6.º Grado)",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun! (6.º Grado)",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn. (6.º Grado)",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress! (6.º Grado)",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    }
  ],
  "7.º Grado": [
    {
      "modalidad": "opcion_multiple",
      "tema": "Past Simple Regular",
      "pregunta": "Yesterday we ___ a great movie.",
      "respuesta": "watched",
      "explicacion": "Verbo regular en pasado lleva '-ed': 'watched'.",
      "opciones": [
        "watched",
        "watch",
        "watching",
        "watches"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Past Simple Regular",
      "pregunta": "She ___ for the English test last night.",
      "respuesta": "studied",
      "explicacion": "Consonante + y cambia a '-ied': 'studied'.",
      "opciones": [
        "studied",
        "studyed",
        "studies",
        "study"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Past Simple Negative",
      "pregunta": "I ___ go to the concert yesterday.",
      "respuesta": "didn't",
      "explicacion": "Para negar en Past Simple usamos 'didn't + verbo base'.",
      "opciones": [
        "didn't",
        "don't",
        "wasn't",
        "haven't"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Past Simple Questions",
      "pregunta": "___ you visit Cuenca last vacation?",
      "respuesta": "Did",
      "explicacion": "Las preguntas en Past Simple inician con 'Did'.",
      "opciones": [
        "Did",
        "Do",
        "Were",
        "Have"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world.",
      "respuesta": "highest",
      "explicacion": "El superlativo lleva 'the + adjetivo-est'.",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Superlatives",
      "pregunta": "This is the ___ book I have ever read.",
      "respuesta": "most interesting",
      "explicacion": "Adjetivos largos usan 'the most + adjetivo'.",
      "opciones": [
        "most interesting",
        "more interesting",
        "interestinger",
        "interestingest"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Should / Shouldn't",
      "pregunta": "You have a toothache. You ___ see a dentist.",
      "respuesta": "should",
      "explicacion": "'Should' se usa para dar consejos.",
      "opciones": [
        "should",
        "shouldn't",
        "mustn't",
        "can't"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Should / Shouldn't",
      "pregunta": "You ___ eat too much candy before bed.",
      "respuesta": "shouldn't",
      "explicacion": "'Shouldn't' significa no deberías.",
      "opciones": [
        "shouldn't",
        "should",
        "must",
        "can"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Going to (Future)",
      "pregunta": "Look at those dark clouds! It ___ to rain.",
      "respuesta": "is going",
      "explicacion": "'Is going to' expresa predicción con evidencia.",
      "opciones": [
        "is going",
        "will going",
        "going",
        "are going"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Past Time Expressions",
      "pregunta": "I finished my project two days ___.",
      "respuesta": "ago",
      "explicacion": "'Ago' va al final de la expresión de tiempo ('two days ago').",
      "opciones": [
        "ago",
        "yesterday",
        "last",
        "tomorrow"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Object vs Subject",
      "pregunta": "___ invited us to the birthday party.",
      "respuesta": "They",
      "explicacion": "Necesitamos un pronombre sujeto antes del verbo: 'They'.",
      "opciones": [
        "They",
        "Them",
        "Their",
        "Theirs"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Prepositions",
      "pregunta": "We traveled to Baños ___ car.",
      "respuesta": "by",
      "explicacion": "Con medios de transporte usamos 'by' ('by car').",
      "opciones": [
        "by",
        "in",
        "on",
        "with"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "Complete: They ___ (play) basketball yesterday.",
      "respuesta": "played",
      "explicacion": "Pasado regular de 'play': 'played'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "Complete: Did she ___ (clean) her room?",
      "respuesta": "clean",
      "explicacion": "Después de 'Did' el verbo va en forma base: 'clean'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Superlatives",
      "pregunta": "Complete: The Amazon is the ___ (long) river in South America.",
      "respuesta": "longest",
      "explicacion": "Superlativo de 'long': 'longest'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Superlatives",
      "pregunta": "Complete: She is the ___ (good) singer in class.",
      "respuesta": "best",
      "explicacion": "Superlativo irregular de 'good': 'best'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Advice",
      "pregunta": "Complete: It's cold. You ___ wear a sweater.",
      "respuesta": "should",
      "explicacion": "Consejo: 'should'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Future",
      "pregunta": "Complete: We ___ going to travel next month.",
      "respuesta": "are",
      "explicacion": "Con 'We' usamos 'are going to'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "Complete: He ___ (stop) the car at the red light.",
      "respuesta": "stopped",
      "explicacion": "CVC duplica la p: 'stopped'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Connectors",
      "pregunta": "Complete: I stayed home ___ it was raining.",
      "respuesta": "because",
      "explicacion": "'Because' introduce la causa (porque).",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What did you do last weekend?",
      "respuesta": "I visited my grandparents and played soccer.",
      "explicacion": "Usa verbos en pasado ('visited', 'played', 'watched').",
      "respuestaModelo": "I visited my grandparents and played soccer."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: What are your plans for next vacation?",
      "respuesta": "I am going to visit the beach with my family.",
      "explicacion": "Usa 'I am going to...' para planes futuros.",
      "respuestaModelo": "I am going to visit the beach with my family."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and give advice: Your friend has a headache. What should they do?",
      "respuesta": "You should drink water and rest.",
      "explicacion": "Usa 'You should...' para dar una recomendación.",
      "respuestaModelo": "You should drink water and rest."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: What is the most beautiful place in Ecuador?",
      "respuesta": "Galapagos is the most beautiful place in Ecuador.",
      "explicacion": "Usa un superlativo como 'the most beautiful' o 'the best'.",
      "respuestaModelo": "Galapagos is the most beautiful place in Ecuador."
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder':",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct?",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason:",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat?",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun!",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn.",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress!",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What is your favorite subject at school?",
      "respuesta": "My favorite subject is English.",
      "explicacion": "Responde diciendo 'My favorite subject is...'.",
      "respuestaModelo": "My favorite subject is English."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and ask a polite question in English:",
      "respuesta": "Excuse me, can you help me, please?",
      "explicacion": "Practica pedir ayuda con cortesía en inglés.",
      "respuestaModelo": "Excuse me, can you help me, please?"
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender': (7.º Grado)",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar': (7.º Grado)",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder': (7.º Grado)",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct? (7.º Grado)",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason: (7.º Grado)",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat? (7.º Grado)",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___ (7.º Grado)",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___ (7.º Grado)",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___ (7.º Grado)",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun! (7.º Grado)",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn. (7.º Grado)",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress! (7.º Grado)",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    }
  ],
  "8.º Grado": [
    {
      "modalidad": "opcion_multiple",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum with my class.",
      "respuesta": "went",
      "explicacion": "El pasado irregular de 'go' es 'went'.",
      "opciones": [
        "went",
        "goed",
        "go",
        "gone"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Irregular Past",
      "pregunta": "She ___ a delicious cake for my birthday.",
      "respuesta": "made",
      "explicacion": "El pasado irregular de 'make' es 'made'.",
      "opciones": [
        "made",
        "maked",
        "make",
        "making"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Irregular Past",
      "pregunta": "We ___ many photos in Galapagos.",
      "respuesta": "took",
      "explicacion": "El pasado irregular de 'take' es 'took'.",
      "opciones": [
        "took",
        "taked",
        "take",
        "taken"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Irregular Past",
      "pregunta": "He ___ a new phone last week.",
      "respuesta": "bought",
      "explicacion": "El pasado irregular de 'buy' es 'bought'.",
      "opciones": [
        "bought",
        "buyed",
        "buy",
        "buys"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying.",
      "respuesta": "was",
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'.",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Past Continuous",
      "pregunta": "While they ___ sleeping, the phone rang.",
      "respuesta": "were",
      "explicacion": "Con 'they' usamos 'were'.",
      "opciones": [
        "were",
        "was",
        "are",
        "did"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Countable/Uncountable",
      "pregunta": "There are only a ___ cookies left in the jar.",
      "respuesta": "few",
      "explicacion": "'A few' se usa con sustantivos contables plurales.",
      "opciones": [
        "few",
        "little",
        "much",
        "any"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Countable/Uncountable",
      "pregunta": "We have a ___ time before the bus leaves.",
      "respuesta": "little",
      "explicacion": "'A little' se usa con sustantivos incontables ('time').",
      "opciones": [
        "little",
        "few",
        "many",
        "several"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Adverbs of Manner",
      "pregunta": "She speaks English very ___.",
      "respuesta": "well",
      "explicacion": "El adverbio de modo de 'good' es 'well'.",
      "opciones": [
        "well",
        "good",
        "goodly",
        "best"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Adverbs of Manner",
      "pregunta": "Drive ___! The road is wet.",
      "respuesta": "carefully",
      "explicacion": "Los adverbios de modo suelen terminar en '-ly'.",
      "opciones": [
        "carefully",
        "careful",
        "care",
        "caring"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Will (Spontaneous)",
      "pregunta": "The phone is ringing. - I ___ answer it!",
      "respuesta": "will",
      "explicacion": "'Will' se usa para decisiones espontáneas en el momento.",
      "opciones": [
        "will",
        "going to",
        "am",
        "did"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Have to",
      "pregunta": "Students ___ wear a uniform at this school.",
      "respuesta": "have to",
      "explicacion": "'Have to' expresa obligación externa.",
      "opciones": [
        "have to",
        "has to",
        "having to",
        "must to"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Complete: I ___ (see) a rainbow this morning.",
      "respuesta": "saw",
      "explicacion": "Pasado de 'see': 'saw'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Complete: They ___ (eat) pizza last night.",
      "respuesta": "ate",
      "explicacion": "Pasado de 'eat': 'ate'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Complete: She ___ (write) an email to her teacher.",
      "respuesta": "wrote",
      "explicacion": "Pasado de 'write': 'wrote'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "Complete: He was ___ (run) when he fell.",
      "respuesta": "running",
      "explicacion": "Pasado continuo: 'was running'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Connectors",
      "pregunta": "Complete: I was reading ___ my brother was playing.",
      "respuesta": "while",
      "explicacion": "'While' conecta dos acciones simultáneas en pasado.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "Complete: This exercise is as ___ (easy) as the first one.",
      "respuesta": "easy",
      "explicacion": "Comparativo de igualdad 'as + adjetivo + as'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Modals",
      "pregunta": "Complete: She ___ to study tonight. (tiene que)",
      "respuesta": "has",
      "explicacion": "Tercera persona singular: 'has to'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Indefinite Pronouns",
      "pregunta": "Complete: ___ is knocking at the door. (Alguien)",
      "respuesta": "someone",
      "explicacion": "'Someone' o 'Somebody' significa alguien.",
      "alternativas": [
        "somebody"
      ]
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: Tell me about a memorable trip you took.",
      "respuesta": "Last year I went to the beach and swam in the ocean.",
      "explicacion": "Combina verbos irregulares en pasado como 'went', 'saw', 'swam'.",
      "respuestaModelo": "Last year I went to the beach and swam in the ocean."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: What were you doing yesterday at 7 PM?",
      "respuesta": "I was having dinner with my family.",
      "explicacion": "Responde usando Past Continuous: 'I was + verbo-ing'.",
      "respuestaModelo": "I was having dinner with my family."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What rules do you have at home?",
      "respuesta": "I have to clean my room and do my homework.",
      "explicacion": "Usa 'I have to...' para expresar obligaciones.",
      "respuestaModelo": "I have to clean my room and do my homework."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: How do you think technology will change schools?",
      "respuesta": "I think students will use more digital books.",
      "explicacion": "Usa 'I think ... will ...' para predicciones.",
      "respuestaModelo": "I think students will use more digital books."
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder':",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct?",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason:",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat?",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun!",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn.",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress!",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What is your favorite subject at school?",
      "respuesta": "My favorite subject is English.",
      "explicacion": "Responde diciendo 'My favorite subject is...'.",
      "respuestaModelo": "My favorite subject is English."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and ask a polite question in English:",
      "respuesta": "Excuse me, can you help me, please?",
      "explicacion": "Practica pedir ayuda con cortesía en inglés.",
      "respuestaModelo": "Excuse me, can you help me, please?"
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender': (8.º Grado)",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar': (8.º Grado)",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder': (8.º Grado)",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct? (8.º Grado)",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason: (8.º Grado)",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat? (8.º Grado)",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___ (8.º Grado)",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___ (8.º Grado)",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___ (8.º Grado)",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun! (8.º Grado)",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn. (8.º Grado)",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress! (8.º Grado)",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    }
  ],
  "9.º Grado": [
    {
      "modalidad": "opcion_multiple",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador.",
      "respuesta": "have",
      "explicacion": "Present Perfect con 'I' usa 'have + participio'.",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Present Perfect",
      "pregunta": "She ___ finished her science project yet.",
      "respuesta": "hasn't",
      "explicacion": "Con 'She' y 'yet' al final usamos 'hasn't'.",
      "opciones": [
        "hasn't",
        "haven't",
        "didn't",
        "isn't"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Present Perfect",
      "pregunta": "Have you ___ eaten cuy?",
      "respuesta": "ever",
      "explicacion": "'Ever' se usa en preguntas de experiencia ('Have you ever...?').",
      "opciones": [
        "ever",
        "never",
        "yet",
        "since"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "For / Since",
      "pregunta": "We have lived here ___ 2018.",
      "respuesta": "since",
      "explicacion": "'Since' indica el punto de inicio en el tiempo (2018).",
      "opciones": [
        "since",
        "for",
        "ago",
        "from"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "For / Since",
      "pregunta": "He has studied English ___ five years.",
      "respuesta": "for",
      "explicacion": "'For' indica la duración de tiempo (five years).",
      "opciones": [
        "for",
        "since",
        "during",
        "ago"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home.",
      "respuesta": "will",
      "explicacion": "First Conditional: If + Present Simple, will + verbo.",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "First Conditional",
      "pregunta": "If she ___ hard, she will pass the exam.",
      "respuesta": "studies",
      "explicacion": "En la cláusula con 'If' usamos Present Simple: 'studies'.",
      "opciones": [
        "studies",
        "will study",
        "studied",
        "study"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Modals (Might/May)",
      "pregunta": "Take an umbrella; it ___ rain later.",
      "respuesta": "might",
      "explicacion": "'Might' expresa posibilidad futura.",
      "opciones": [
        "might",
        "must",
        "can't",
        "shouldn't"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Too / Enough",
      "pregunta": "This coffee is ___ hot to drink right now.",
      "respuesta": "too",
      "explicacion": "'Too + adjetivo' indica exceso (demasiado).",
      "opciones": [
        "too",
        "enough",
        "many",
        "much"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Too / Enough",
      "pregunta": "He isn't tall ___ to reach the top shelf.",
      "respuesta": "enough",
      "explicacion": "'Adjetivo + enough' significa suficientemente.",
      "opciones": [
        "enough",
        "too",
        "very",
        "so"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Relative Pronouns",
      "pregunta": "A doctor is a person ___ treats sick people.",
      "respuesta": "who",
      "explicacion": "Usamos 'who' para referirnos a personas.",
      "opciones": [
        "who",
        "which",
        "where",
        "when"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Relative Pronouns",
      "pregunta": "This is the school ___ I study.",
      "respuesta": "where",
      "explicacion": "Usamos 'where' para lugares.",
      "opciones": [
        "where",
        "who",
        "which",
        "whose"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "Complete: They have ___ (be) friends since childhood.",
      "respuesta": "been",
      "explicacion": "Participio pasado de 'be': 'been'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "Complete: Has he ___ (see) that movie?",
      "respuesta": "seen",
      "explicacion": "Participio pasado de 'see': 'seen'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "For / Since",
      "pregunta": "Complete: I haven't seen her ___ last Monday.",
      "respuesta": "since",
      "explicacion": "Punto exacto en el pasado: 'since'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "First Conditional",
      "pregunta": "Complete: If you heat ice, it ___ (melt).",
      "respuesta": "melts",
      "explicacion": "Zero/First Conditional: 'melts'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "First Conditional",
      "pregunta": "Complete: We will miss the bus if we ___ (not/hurry).",
      "respuesta": "don't hurry",
      "explicacion": "Negativo en Present Simple: 'don't hurry'.",
      "alternativas": [
        "do not hurry"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Relative Pronouns",
      "pregunta": "Complete: A smartphone is a device ___ connects to the internet.",
      "respuesta": "which",
      "explicacion": "Para cosas usamos 'which' o 'that'.",
      "alternativas": [
        "that"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Gerunds",
      "pregunta": "Complete: ___ (Swim) is great exercise.",
      "respuesta": "swimming",
      "explicacion": "Un verbo como sujeto de oración va en gerundio: 'Swimming'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Already / Yet",
      "pregunta": "Complete: I have ___ done my homework. (ya)",
      "respuesta": "already",
      "explicacion": "'Already' se coloca entre have y el participio.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: Have you ever traveled to another city or country?",
      "respuesta": "Yes, I have visited Quito and Cuenca several times.",
      "explicacion": "Usa 'I have + participio' para contar experiencias.",
      "respuestaModelo": "Yes, I have visited Quito and Cuenca several times."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: How long have you studied at your school?",
      "respuesta": "I have studied at my school for three years.",
      "explicacion": "Combina Present Perfect con 'for' o 'since'.",
      "respuestaModelo": "I have studied at my school for three years."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What will you do if you pass all your exams?",
      "respuesta": "If I pass all my exams, I will celebrate with my family.",
      "explicacion": "Practica el First Conditional: 'If + presente, will + verbo'.",
      "respuestaModelo": "If I pass all my exams, I will celebrate with my family."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and define a word: What is a library?",
      "respuesta": "A library is a place where people read and borrow books.",
      "explicacion": "Usa una cláusula relativa con 'where' o 'which'.",
      "respuestaModelo": "A library is a place where people read and borrow books."
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder':",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct?",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason:",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat?",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun!",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn.",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress!",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What is your favorite subject at school?",
      "respuesta": "My favorite subject is English.",
      "explicacion": "Responde diciendo 'My favorite subject is...'.",
      "respuestaModelo": "My favorite subject is English."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and ask a polite question in English:",
      "respuesta": "Excuse me, can you help me, please?",
      "explicacion": "Practica pedir ayuda con cortesía en inglés.",
      "respuestaModelo": "Excuse me, can you help me, please?"
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender': (9.º Grado)",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar': (9.º Grado)",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder': (9.º Grado)",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct? (9.º Grado)",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason: (9.º Grado)",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat? (9.º Grado)",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___ (9.º Grado)",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___ (9.º Grado)",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___ (9.º Grado)",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun! (9.º Grado)",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn. (9.º Grado)",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress! (9.º Grado)",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    }
  ],
  "10.º Grado": [
    {
      "modalidad": "opcion_multiple",
      "tema": "Used to",
      "pregunta": "When I was a child, I ___ play with toy cars.",
      "respuesta": "used to",
      "explicacion": "'Used to' expresa hábitos pasados que ya no ocurren.",
      "opciones": [
        "used to",
        "use to",
        "am used to",
        "using to"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Used to",
      "pregunta": "Did you ___ live in another town?",
      "respuesta": "use to",
      "explicacion": "Con el auxiliar 'Did' escribimos 'use to' sin 'd'.",
      "opciones": [
        "use to",
        "used to",
        "using to",
        "uses to"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel the world.",
      "respuesta": "had",
      "explicacion": "Second Conditional: If + Past Simple ('had'), would + verbo.",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Second Conditional",
      "pregunta": "If I were you, I ___ apologize to her.",
      "respuesta": "would",
      "explicacion": "En situaciones hipotéticas usamos 'would'.",
      "opciones": [
        "would",
        "will",
        "can",
        "did"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Passive Voice (Present)",
      "pregunta": "Coffee ___ grown in many regions of Ecuador.",
      "respuesta": "is",
      "explicacion": "Voz pasiva presente singular: 'is + participio'.",
      "opciones": [
        "is",
        "are",
        "was",
        "has"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Passive Voice (Past)",
      "pregunta": "The telephone ___ invented by Alexander Graham Bell.",
      "respuesta": "was",
      "explicacion": "Voz pasiva en pasado singular: 'was invented'.",
      "opciones": [
        "was",
        "were",
        "is",
        "did"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Present Perfect vs Past",
      "pregunta": "I ___ my keys yesterday afternoon.",
      "respuesta": "lost",
      "explicacion": "Con tiempo específico pasado ('yesterday') usamos Past Simple.",
      "opciones": [
        "lost",
        "have lost",
        "lose",
        "was losing"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Tag Questions",
      "pregunta": "You speak English, ___?",
      "respuesta": "don't you",
      "explicacion": "Oración afirmativa en Present Simple lleva tag negativa 'don't you?'.",
      "opciones": [
        "don't you",
        "aren't you",
        "do you",
        "haven't you"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Tag Questions",
      "pregunta": "She is from Puyo, ___?",
      "respuesta": "isn't she",
      "explicacion": "Con verbo 'is' afirmativo la tag es 'isn't she?'.",
      "opciones": [
        "isn't she",
        "doesn't she",
        "is she",
        "wasn't she"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Reflexive Pronouns",
      "pregunta": "He cut ___ while cooking dinner.",
      "respuesta": "himself",
      "explicacion": "El pronombre reflexivo para 'He' es 'himself'.",
      "opciones": [
        "himself",
        "him",
        "his",
        "themselves"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Phrasal Verbs",
      "pregunta": "Please ___ the lights when you leave the room.",
      "respuesta": "turn off",
      "explicacion": "'Turn off' significa apagar.",
      "opciones": [
        "turn off",
        "turn on",
        "look for",
        "give up"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Phrasal Verbs",
      "pregunta": "Never ___! Keep trying until you succeed.",
      "respuesta": "give up",
      "explicacion": "'Give up' significa rendirse.",
      "opciones": [
        "give up",
        "get up",
        "take off",
        "put on"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Second Conditional",
      "pregunta": "Complete: If she ___ (know) the answer, she would tell us.",
      "respuesta": "knew",
      "explicacion": "Pasado simple de 'know': 'knew'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Complete: Spanish is ___ (speak) in Ecuador.",
      "respuesta": "spoken",
      "explicacion": "Participio pasado de 'speak': 'spoken'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Complete: Don Quixote was ___ (write) by Cervantes.",
      "respuesta": "written",
      "explicacion": "Participio pasado de 'write': 'written'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Used to",
      "pregunta": "Complete: We ___ to go camping every summer.",
      "respuesta": "used",
      "explicacion": "'Used to' para hábitos del pasado.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Tag Questions",
      "pregunta": "Complete: They didn't come to class, ___ they?",
      "respuesta": "did",
      "explicacion": "Oración negativa lleva tag afirmativa: 'did they?'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Modals of Deduction",
      "pregunta": "Complete: He has been working all day; he ___ be exhausted.",
      "respuesta": "must",
      "explicacion": "Deducción lógica segura: 'must'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Vocabulary",
      "pregunta": "Write the opposite of 'cheap' (barato → caro): ___",
      "respuesta": "expensive",
      "explicacion": "Caro se escribe 'expensive'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Connectors",
      "pregunta": "Complete: ___ it was raining, we played the match. (Aunque)",
      "respuesta": "although",
      "explicacion": "'Although' introduce contraste.",
      "alternativas": [
        "even though",
        "though"
      ]
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What did you use to do when you were younger?",
      "respuesta": "I used to ride my bicycle every afternoon.",
      "explicacion": "Usa 'I used to...' para hablar de tu infancia.",
      "respuestaModelo": "I used to ride my bicycle every afternoon."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: What would you do if you could visit any country?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "explicacion": "Usa el Second Conditional: 'If I could..., I would...'.",
      "respuestaModelo": "If I could visit any country, I would go to Japan."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What products are made or grown in Ecuador?",
      "respuesta": "Bananas, cacao, and roses are grown in Ecuador.",
      "explicacion": "Practica la voz pasiva: 'are grown / are made'.",
      "respuestaModelo": "Bananas, cacao, and roses are grown in Ecuador."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: How do you handle stress before an exam?",
      "respuesta": "I organize my notes and take short breaks while studying.",
      "explicacion": "Explica tus hábitos de estudio con claridad.",
      "respuestaModelo": "I organize my notes and take short breaks while studying."
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder':",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct?",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason:",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat?",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun!",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn.",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress!",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What is your favorite subject at school?",
      "respuesta": "My favorite subject is English.",
      "explicacion": "Responde diciendo 'My favorite subject is...'.",
      "respuestaModelo": "My favorite subject is English."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and ask a polite question in English:",
      "respuesta": "Excuse me, can you help me, please?",
      "explicacion": "Practica pedir ayuda con cortesía en inglés.",
      "respuestaModelo": "Excuse me, can you help me, please?"
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender': (10.º Grado)",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar': (10.º Grado)",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder': (10.º Grado)",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct? (10.º Grado)",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason: (10.º Grado)",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat? (10.º Grado)",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___ (10.º Grado)",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___ (10.º Grado)",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___ (10.º Grado)",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun! (10.º Grado)",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn. (10.º Grado)",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress! (10.º Grado)",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    }
  ],
  "1.º Bachillerato": [
    {
      "modalidad": "opcion_multiple",
      "tema": "Past Perfect",
      "pregunta": "When we arrived at the station, the train ___ already left.",
      "respuesta": "had",
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior a otra en pasado.",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → Reported: She said she ___ tired.",
      "respuesta": "was",
      "explicacion": "En estilo indirecto, el presente ('am') retrocede a pasado ('was').",
      "opciones": [
        "was",
        "is",
        "were",
        "has been"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I will call you.' → Reported: He said he ___ call me.",
      "respuesta": "would",
      "explicacion": "'Will' cambia a 'would' en Reported Speech.",
      "opciones": [
        "would",
        "will",
        "can",
        "shall"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Relative Clauses",
      "pregunta": "The student ___ project won first prize is my friend.",
      "respuesta": "whose",
      "explicacion": "'Whose' indica posesión (cuyo/cuya).",
      "opciones": [
        "whose",
        "who",
        "which",
        "whom"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Passive Continuous",
      "pregunta": "A new hospital ___ being built in the city.",
      "respuesta": "is",
      "explicacion": "Voz pasiva continua: 'is being + participio'.",
      "opciones": [
        "is",
        "has",
        "was to",
        "will"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Modal Perfects",
      "pregunta": "The ground is wet. It ___ have rained last night.",
      "respuesta": "must",
      "explicacion": "'Must have + participio' expresa deducción lógica sobre el pasado.",
      "opciones": [
        "must",
        "can't",
        "shouldn't",
        "wouldn't"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Gerund vs Infinitive",
      "pregunta": "She decided ___ medicine at university.",
      "respuesta": "to study",
      "explicacion": "El verbo 'decide' va seguido de infinitivo con 'to'.",
      "opciones": [
        "to study",
        "studying",
        "study",
        "studied"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Gerund vs Infinitive",
      "pregunta": "He enjoys ___ podcasts in English.",
      "respuesta": "listening to",
      "explicacion": "El verbo 'enjoy' siempre va seguido de gerundio ('-ing').",
      "opciones": [
        "listening to",
        "to listen",
        "listen",
        "listened"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Connectors",
      "pregunta": "We studied hard; ___, we got excellent grades.",
      "respuesta": "therefore",
      "explicacion": "'Therefore' (por lo tanto) indica consecuencia.",
      "opciones": [
        "therefore",
        "however",
        "although",
        "despite"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Connectors",
      "pregunta": "___ the heavy traffic, we arrived on time.",
      "respuesta": "Despite",
      "explicacion": "'Despite' va seguido de un sustantivo o frase nominal.",
      "opciones": [
        "Despite",
        "Although",
        "However",
        "Whereas"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Phrasal Verbs",
      "pregunta": "We had to ___ the meeting until next week. (posponer)",
      "respuesta": "put off",
      "explicacion": "'Put off' significa posponer.",
      "opciones": [
        "put off",
        "put on",
        "take after",
        "look into"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Word Formation",
      "pregunta": "Protecting the ___ is everyone's responsibility.",
      "respuesta": "environment",
      "explicacion": "Necesitamos el sustantivo 'environment' (medio ambiente).",
      "opciones": [
        "environment",
        "environmental",
        "environmentally",
        "environ"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "Complete: She realized she had ___ (forget) her wallet at home.",
      "respuesta": "forgotten",
      "explicacion": "Participio pasado de 'forget': 'forgotten'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Reported Speech",
      "pregunta": "Complete: Tom said that he ___ (can) help us.",
      "respuesta": "could",
      "explicacion": "'Can' cambia a 'could' en Reported Speech.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Gerund vs Infinitive",
      "pregunta": "Complete: I look forward to ___ (hear) from you.",
      "respuesta": "hearing",
      "explicacion": "Después de 'look forward to' se usa gerundio ('hearing').",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Complete: The report will be ___ (send) tomorrow.",
      "respuesta": "sent",
      "explicacion": "Voz pasiva futura: 'will be + participio' ('sent').",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Conditionals",
      "pregunta": "Complete: Unless you ___ (water) plants, they die.",
      "respuesta": "water",
      "explicacion": "'Unless' equivale a 'if not' seguido de Present Simple.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Prepositions",
      "pregunta": "Complete: She is interested ___ learning foreign languages.",
      "respuesta": "in",
      "explicacion": "La expresión fija es 'interested in'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Prepositions",
      "pregunta": "Complete: He is responsible ___ managing the team.",
      "respuesta": "for",
      "explicacion": "La expresión fija es 'responsible for'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Vocabulary",
      "pregunta": "Write the noun form of 'decide' (decisión): ___",
      "respuesta": "decision",
      "explicacion": "El sustantivo es 'decision'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: Why is learning English important for your future?",
      "respuesta": "Learning English opens opportunities for university studies and international jobs.",
      "explicacion": "Argumenta tu opinión usando conectores como 'because' o 'therefore'.",
      "respuestaModelo": "Learning English opens opportunities for university studies and international jobs."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: Tell me about a challenge you overcame recently.",
      "respuesta": "Last semester I struggled with physics, so I practiced daily until I improved.",
      "explicacion": "Usa tiempos narrativos en pasado para explicar la situación.",
      "respuestaModelo": "Last semester I struggled with physics, so I practiced daily until I improved."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: How can students help protect the environment?",
      "respuesta": "Students can reduce plastic use, recycle, and save water at school.",
      "explicacion": "Enumera acciones concretas en inglés.",
      "respuestaModelo": "Students can reduce plastic use, recycle, and save water at school."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: What are your academic strengths and weaknesses?",
      "respuesta": "My strength is teamwork, and I am working on improving my public speaking.",
      "explicacion": "Pregunta clásica de entrevista diagnóstica.",
      "respuestaModelo": "My strength is teamwork, and I am working on improving my public speaking."
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder':",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct?",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason:",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat?",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun!",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn.",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress!",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What is your favorite subject at school?",
      "respuesta": "My favorite subject is English.",
      "explicacion": "Responde diciendo 'My favorite subject is...'.",
      "respuestaModelo": "My favorite subject is English."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and ask a polite question in English:",
      "respuesta": "Excuse me, can you help me, please?",
      "explicacion": "Practica pedir ayuda con cortesía en inglés.",
      "respuestaModelo": "Excuse me, can you help me, please?"
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender': (1.º Bachillerato)",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar': (1.º Bachillerato)",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder': (1.º Bachillerato)",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct? (1.º Bachillerato)",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason: (1.º Bachillerato)",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat? (1.º Bachillerato)",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___ (1.º Bachillerato)",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___ (1.º Bachillerato)",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___ (1.º Bachillerato)",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun! (1.º Bachillerato)",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn. (1.º Bachillerato)",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress! (1.º Bachillerato)",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    }
  ],
  "2.º Bachillerato": [
    {
      "modalidad": "opcion_multiple",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed the test.",
      "respuesta": "had",
      "explicacion": "Third Conditional: If + Past Perfect ('had + participio'), would have + participio.",
      "opciones": [
        "had",
        "have",
        "would have",
        "did"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Third Conditional",
      "pregunta": "We would have arrived earlier if we ___ a taxi.",
      "respuesta": "had taken",
      "explicacion": "Condición irreal en el pasado requiere Past Perfect ('had taken').",
      "opciones": [
        "had taken",
        "took",
        "would take",
        "have taken"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Wishes & Regrets",
      "pregunta": "I wish I ___ speak three languages fluently.",
      "respuesta": "could",
      "explicacion": "Para deseos en el presente usamos 'I wish + Past Simple / could'.",
      "opciones": [
        "could",
        "can",
        "will",
        "may"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Wishes & Regrets",
      "pregunta": "She wishes she ___ bought that expensive coat yesterday.",
      "respuesta": "hadn't",
      "explicacion": "Para arrepentimientos sobre el pasado usamos 'wish + Past Perfect'.",
      "opciones": [
        "hadn't",
        "didn't",
        "wouldn't",
        "hasn't"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Be used to / Get used to",
      "pregunta": "I am used to ___ early for school.",
      "respuesta": "waking up",
      "explicacion": "'Be used to' (estar acostumbrado a) va seguido de gerundio ('-ing').",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken up"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Causative Have/Get",
      "pregunta": "I need to have my car ___ before the trip.",
      "respuesta": "repaired",
      "explicacion": "Estructura causativa: 'have + objeto + participio pasado'.",
      "opciones": [
        "repaired",
        "repair",
        "repairing",
        "repairs"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Future Continuous",
      "pregunta": "This time tomorrow, we ___ flying to Madrid.",
      "respuesta": "will be",
      "explicacion": "Future Continuous: 'will be + verbo-ing'.",
      "opciones": [
        "will be",
        "will",
        "are being",
        "have been"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Modal Deduction",
      "pregunta": "She ___ be at home; all the lights are off and her car is gone.",
      "respuesta": "can't",
      "explicacion": "'Can't' expresa imposibilidad lógica.",
      "opciones": [
        "can't",
        "must",
        "might",
        "should"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Reported Questions",
      "pregunta": "She asked me where I ___.",
      "respuesta": "lived",
      "explicacion": "En preguntas indirectas el orden es sujeto + verbo en pasado (sin auxiliar 'did').",
      "opciones": [
        "lived",
        "do live",
        "did live",
        "live"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Academic Connectors",
      "pregunta": "___, renewable energy reduces carbon emissions significantly.",
      "respuesta": "Furthermore",
      "explicacion": "'Furthermore' (además) añade un argumento formal.",
      "opciones": [
        "Furthermore",
        "Nevertheless",
        "Otherwise",
        "Instead"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Phrasal Verbs",
      "pregunta": "Scientists are ___ new ways to store solar energy.",
      "respuesta": "looking into",
      "explicacion": "'Look into' significa investigar o analizar.",
      "opciones": [
        "looking into",
        "looking after",
        "running out",
        "giving away"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Idioms",
      "pregunta": "Passing the final exam was a ___! It was super easy.",
      "respuesta": "piece of cake",
      "explicacion": "'A piece of cake' significa algo muy fácil.",
      "opciones": [
        "piece of cake",
        "break a leg",
        "under the weather",
        "once in a blue moon"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "Complete: If they had left earlier, they wouldn't have ___ (miss) the flight.",
      "respuesta": "missed",
      "explicacion": "Participio pasado: 'missed'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Wishes",
      "pregunta": "Complete: I wish I ___ (know) how to play the guitar.",
      "respuesta": "knew",
      "explicacion": "Deseo presente: Past Simple ('knew').",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Be used to",
      "pregunta": "Complete: She is getting used to ___ (live) in a big city.",
      "respuesta": "living",
      "explicacion": "Después de 'get used to' usamos '-ing': 'living'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Reported Speech",
      "pregunta": "Complete: He asked me if I ___ (have) finished the essay.",
      "respuesta": "had",
      "explicacion": "Estilo indirecto en pasado: 'had'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Complete: The results have already been ___ (publish).",
      "respuesta": "published",
      "explicacion": "Voz pasiva en Present Perfect: 'have been published'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Prepositions",
      "pregunta": "Complete: The success of the project depends ___ teamwork.",
      "respuesta": "on",
      "explicacion": "El verbo 'depend' siempre lleva la preposición 'on'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Word Formation",
      "pregunta": "Write the adjective from 'science' (científico): ___",
      "respuesta": "scientific",
      "explicacion": "El adjetivo es 'scientific'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Connectors",
      "pregunta": "Complete: Study hard; ___, you might fail the course. (de lo contrario)",
      "respuesta": "otherwise",
      "explicacion": "'Otherwise' significa de lo contrario.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: If you could change one thing in your community, what would it be?",
      "respuesta": "I would create more green parks and sports spaces for young people.",
      "explicacion": "Usa el Second Conditional con vocabulario ciudadano.",
      "respuestaModelo": "I would create more green parks and sports spaces for young people."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: What is something you weren't used to doing before, but now you are?",
      "respuesta": "I wasn't used to speaking English in public, but now I feel confident.",
      "explicacion": "Practica 'used to' y 'be used to + -ing'.",
      "respuestaModelo": "I wasn't used to speaking English in public, but now I feel confident."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What are the pros and cons of social media for teenagers?",
      "respuesta": "Social media helps us stay connected, however it can be a distraction.",
      "explicacion": "Usa conectores de contraste como 'however' o 'on the other hand'.",
      "respuestaModelo": "Social media helps us stay connected, however it can be a distraction."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: Tell me about a decision you wish you had made differently.",
      "respuesta": "I wish I had started learning English earlier in childhood.",
      "explicacion": "Usa 'I wish I had + participio' para expresar reflexión.",
      "respuestaModelo": "I wish I had started learning English earlier in childhood."
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder':",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct?",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason:",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat?",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun!",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn.",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress!",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What is your favorite subject at school?",
      "respuesta": "My favorite subject is English.",
      "explicacion": "Responde diciendo 'My favorite subject is...'.",
      "respuestaModelo": "My favorite subject is English."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and ask a polite question in English:",
      "respuesta": "Excuse me, can you help me, please?",
      "explicacion": "Practica pedir ayuda con cortesía en inglés.",
      "respuestaModelo": "Excuse me, can you help me, please?"
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender': (2.º Bachillerato)",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar': (2.º Bachillerato)",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder': (2.º Bachillerato)",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct? (2.º Bachillerato)",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason: (2.º Bachillerato)",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat? (2.º Bachillerato)",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___ (2.º Bachillerato)",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___ (2.º Bachillerato)",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___ (2.º Bachillerato)",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun! (2.º Bachillerato)",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn. (2.º Bachillerato)",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress! (2.º Bachillerato)",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    }
  ],
  "3.º Bachillerato": [
    {
      "modalidad": "opcion_multiple",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school.",
      "respuesta": "will have",
      "explicacion": "Future Perfect ('will have + participio') indica una acción completada antes de un momento futuro.",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going to"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Mixed Conditionals",
      "pregunta": "If I had taken that job, I ___ living in London now.",
      "respuesta": "would be",
      "explicacion": "Condicional mixto: condición pasada ('had taken') con resultado presente ('would be').",
      "opciones": [
        "would be",
        "will be",
        "had been",
        "am"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Inversion (Formal)",
      "pregunta": "Not only ___ she speak English, but she also speaks French.",
      "respuesta": "does",
      "explicacion": "Tras 'Not only' al inicio de oración se invierte el auxiliar y el sujeto.",
      "opciones": [
        "does",
        "she",
        "is",
        "has"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Cleft Sentences",
      "pregunta": "___ I need right now is a quiet place to study.",
      "respuesta": "What",
      "explicacion": "Las oraciones enfáticas empiezan con 'What + sujeto + verbo + is'.",
      "opciones": [
        "What",
        "That",
        "Which",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Passive Reporting",
      "pregunta": "It is ___ that regular exercise improves mental health.",
      "respuesta": "believed",
      "explicacion": "Estructura impersonal académica: 'It is believed that...'.",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Subjunctive / Formal",
      "pregunta": "The professor insisted that every student ___ on time.",
      "respuesta": "be",
      "explicacion": "Tras verbos como 'insist that', el subjuntivo inglés usa el verbo base ('be').",
      "opciones": [
        "be",
        "is",
        "was",
        "were"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Academic Vocabulary",
      "pregunta": "The data provides strong ___ to support our hypothesis.",
      "respuesta": "evidence",
      "explicacion": "'Evidence' es un sustantivo incontable en inglés académico.",
      "opciones": [
        "evidence",
        "evidences",
        "evident",
        "evidently"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Academic Connectors",
      "pregunta": "___ the economic challenges, the company expanded globally.",
      "respuesta": "Notwithstanding",
      "explicacion": "'Notwithstanding' es un conector formal equivalente a 'a pesar de'.",
      "opciones": [
        "Notwithstanding",
        "Furthermore",
        "Consequently",
        "Similarly"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Phrasal Verbs (B1/B2)",
      "pregunta": "We need to ___ a creative solution to this problem.",
      "respuesta": "come up with",
      "explicacion": "'Come up with' significa idear o proponer una solución.",
      "opciones": [
        "come up with",
        "put up with",
        "get away with",
        "run out of"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Job Interview",
      "pregunta": "When an interviewer asks 'What are your strengths?', you should mention:",
      "respuesta": "Your key skills and achievements",
      "explicacion": "En una entrevista laboral se destacan habilidades y logros.",
      "opciones": [
        "Your key skills and achievements",
        "Your salary demands first",
        "Your personal problems",
        "Why you dislike working"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Collocations",
      "pregunta": "Researchers ___ an experiment to test the new vaccine.",
      "respuesta": "conducted",
      "explicacion": "La colocación académica correcta es 'conduct an experiment'.",
      "opciones": [
        "conducted",
        "made",
        "did out",
        "built"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Participle Clauses",
      "pregunta": "___ finished the exam, the students left the room quietly.",
      "respuesta": "Having",
      "explicacion": "Cláusula de participio perfecto: 'Having + participio'.",
      "opciones": [
        "Having",
        "Have",
        "Had",
        "To have"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Future Perfect",
      "pregunta": "Complete: By 2030, scientists will have ___ (find) cleaner energy sources.",
      "respuesta": "found",
      "explicacion": "Participio pasado de 'find': 'found'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Academic Prepositions",
      "pregunta": "Complete: This essay focuses ___ the impact of artificial intelligence.",
      "respuesta": "on",
      "explicacion": "El verbo 'focus' va seguido de 'on'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Word Formation",
      "pregunta": "Write the noun from 'succeed' (éxito): ___",
      "respuesta": "success",
      "explicacion": "El sustantivo es 'success'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Word Formation",
      "pregunta": "Write the adverb from 'significant' (significativamente): ___",
      "respuesta": "significantly",
      "explicacion": "Adverbio académico: 'significantly'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Conditionals",
      "pregunta": "Complete: Had I known about the traffic, I ___ have left earlier.",
      "respuesta": "would",
      "explicacion": "Inversión del Third Conditional: 'Had I known..., I would have...'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Passive Reporting",
      "pregunta": "Complete: The new policy is expected ___ (reduce) pollution.",
      "respuesta": "to reduce",
      "explicacion": "Estructura: 'is expected + to + infinitivo'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Connectors",
      "pregunta": "Complete: In ___, sustainable development requires global cooperation. (conclusión)",
      "respuesta": "conclusion",
      "explicacion": "Cierre formal de ensayo: 'In conclusion'.",
      "alternativas": [
        "summary"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Interview Vocabulary",
      "pregunta": "Write the English word for 'currículum vitae': ___",
      "respuesta": "resume",
      "explicacion": "'Resume' o 'CV' se usa en entrevistas de trabajo.",
      "alternativas": [
        "cv"
      ]
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Listen and answer: Tell me about yourself and your future goals.",
      "respuesta": "I am a dedicated senior student interested in engineering and continuous learning.",
      "explicacion": "Pregunta apertura de entrevista universitaria o laboral.",
      "respuestaModelo": "I am a dedicated senior student interested in engineering and continuous learning."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Listen and answer: Why should we select you for this scholarship or position?",
      "respuesta": "Because I am responsible, adaptable, and committed to achieving high results.",
      "explicacion": "Destaca 3 cualidades profesionales con seguridad.",
      "respuestaModelo": "Because I am responsible, adaptable, and committed to achieving high results."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: Where do you see yourself in five years?",
      "respuesta": "In five years, I will have completed my degree and started my professional career.",
      "explicacion": "Usa Future Perfect ('will have + participio') o Future Simple.",
      "respuestaModelo": "In five years, I will have completed my degree and started my professional career."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and answer: How do you work under pressure or tight deadlines?",
      "respuesta": "I prioritize tasks, stay calm, and focus on solving one step at a time.",
      "explicacion": "Respuesta estructurada para diagnóstico de habilidades blandas.",
      "respuestaModelo": "I prioritize tasks, stay calm, and focus on solving one step at a time."
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender':",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar':",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder':",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct?",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason:",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat?",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun!",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn.",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress!",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Listen and answer: What is your favorite subject at school?",
      "respuesta": "My favorite subject is English.",
      "explicacion": "Responde diciendo 'My favorite subject is...'.",
      "respuestaModelo": "My favorite subject is English."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and ask a polite question in English:",
      "respuesta": "Excuse me, can you help me, please?",
      "explicacion": "Practica pedir ayuda con cortesía en inglés.",
      "respuestaModelo": "Excuse me, can you help me, please?"
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Aprender': (3.º Bachillerato)",
      "respuesta": "Learn",
      "explicacion": "'Learn' significa aprender.",
      "opciones": [
        "Learn",
        "Teach",
        "Forget",
        "Sleep"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Preguntar': (3.º Bachillerato)",
      "respuesta": "Ask",
      "explicacion": "'Ask' significa preguntar.",
      "opciones": [
        "Ask",
        "Answer",
        "Listen",
        "Close"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Vocabulary Check",
      "pregunta": "Select the correct English translation for 'Responder': (3.º Bachillerato)",
      "respuesta": "Answer",
      "explicacion": "'Answer' significa responder.",
      "opciones": [
        "Answer",
        "Ask",
        "Write",
        "Draw"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Which sentence is grammatically correct? (3.º Bachillerato)",
      "respuesta": "She likes English.",
      "explicacion": "En tercera persona singular se añade -s al verbo.",
      "opciones": [
        "She likes English.",
        "She like English.",
        "She liking English.",
        "She are like English."
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Grammar Focus",
      "pregunta": "Choose the correct question word for asking about a reason: (3.º Bachillerato)",
      "respuesta": "Why",
      "explicacion": "'Why' significa por qué.",
      "opciones": [
        "Why",
        "Where",
        "When",
        "Who"
      ]
    },
    {
      "modalidad": "opcion_multiple",
      "tema": "Listening & Speaking",
      "pregunta": "What is the polite way to ask someone to repeat? (3.º Bachillerato)",
      "respuesta": "Could you repeat that, please?",
      "explicacion": "'Could you repeat that, please?' es educado y natural.",
      "opciones": [
        "Could you repeat that, please?",
        "Say again now!",
        "What you say?",
        "Repeat me!"
      ]
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Escuela': ___ (3.º Bachillerato)",
      "respuesta": "school",
      "explicacion": "Escuela se escribe 'school'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Profesor/a': ___ (3.º Bachillerato)",
      "respuesta": "teacher",
      "explicacion": "Profesor/a se escribe 'teacher'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Spelling Check",
      "pregunta": "Write the English word for 'Estudiante': ___ (3.º Bachillerato)",
      "respuesta": "student",
      "explicacion": "Estudiante se escribe 'student'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': English ___ fun! (3.º Bachillerato)",
      "respuesta": "is",
      "explicacion": "'English' es singular, por eso usamos 'is'.",
      "alternativas": []
    },
    {
      "modalidad": "completar",
      "tema": "Grammar Fill",
      "pregunta": "Complete with 'am', 'is', or 'are': We ___ ready to learn. (3.º Bachillerato)",
      "respuesta": "are",
      "explicacion": "'We' lleva 'are'.",
      "alternativas": []
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Listen and read aloud with clear pronunciation: Practice makes progress! (3.º Bachillerato)",
      "respuesta": "Practice makes progress!",
      "explicacion": "La práctica constante mejora tu fluidez.",
      "respuestaModelo": "Practice makes progress!"
    }
  ]
};
