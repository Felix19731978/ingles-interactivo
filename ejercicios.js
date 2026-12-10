// Banco Principal de Inglés Interactivo (50 actividades × 13 grados = 650 actividades)
const baseDatosEjercicios = {
  "1.º Grado": [
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "Choose the color: ROJO",
      "traduccion": "Elige el color: ROJO",
      "respuesta": "Red",
      "opciones": [
        "Red",
        "Blue",
        "Yellow",
        "Green"
      ],
      "explicacion": "'Red' significa rojo en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "Choose the color: AZUL",
      "traduccion": "Elige el color: AZUL",
      "respuesta": "Blue",
      "opciones": [
        "Blue",
        "Red",
        "Orange",
        "Black"
      ],
      "explicacion": "'Blue' significa azul en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "Choose the color: AMARILLO",
      "traduccion": "Elige el color: AMARILLO",
      "respuesta": "Yellow",
      "opciones": [
        "Yellow",
        "Green",
        "Pink",
        "White"
      ],
      "explicacion": "'Yellow' significa amarillo en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "Choose the color: VERDE",
      "traduccion": "Elige el color: VERDE",
      "respuesta": "Green",
      "opciones": [
        "Green",
        "Purple",
        "Brown",
        "Gray"
      ],
      "explicacion": "'Green' significa verde en inglés."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "Choose the color: ANARANJADO",
      "traduccion": "Elige el color: ANARANJADO",
      "respuesta": "Orange",
      "opciones": [
        "Orange",
        "Blue",
        "Black",
        "Yellow"
      ],
      "explicacion": "'Orange' significa anaranjado o naranja."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "Choose the color: ROSADO",
      "traduccion": "Elige el color: ROSADO",
      "respuesta": "Pink",
      "opciones": [
        "Pink",
        "Red",
        "Green",
        "Blue"
      ],
      "explicacion": "'Pink' significa rosado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "Choose the color: MORADO",
      "traduccion": "Elige el color: MORADO",
      "respuesta": "Purple",
      "opciones": [
        "Purple",
        "Yellow",
        "White",
        "Orange"
      ],
      "explicacion": "'Purple' significa morado o púrpura."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "Choose the color: BLANCO",
      "traduccion": "Elige el color: BLANCO",
      "respuesta": "White",
      "opciones": [
        "White",
        "Black",
        "Brown",
        "Red"
      ],
      "explicacion": "'White' significa blanco."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "Choose the color: NEGRO",
      "traduccion": "Elige el color: NEGRO",
      "respuesta": "Black",
      "opciones": [
        "Black",
        "White",
        "Pink",
        "Blue"
      ],
      "explicacion": "'Black' significa negro."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "Choose the color: CAFÉ / MARRÓN",
      "traduccion": "Elige el color: CAFÉ / MARRÓN",
      "respuesta": "Brown",
      "opciones": [
        "Brown",
        "Green",
        "Yellow",
        "Gray"
      ],
      "explicacion": "'Brown' significa café o marrón."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "What color is a banana?",
      "traduccion": "¿De qué color es un plátano?",
      "respuesta": "Yellow",
      "opciones": [
        "Yellow",
        "Blue",
        "Black",
        "Purple"
      ],
      "explicacion": "Un plátano es amarillo ('Yellow')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Colors • Colores",
      "pregunta": "What color is milk?",
      "traduccion": "¿De qué color es la leche?",
      "respuesta": "White",
      "opciones": [
        "White",
        "Red",
        "Green",
        "Orange"
      ],
      "explicacion": "La leche es blanca ('White')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 1 (UNO)",
      "traduccion": "Elige el número: 1 (UNO)",
      "respuesta": "One",
      "opciones": [
        "One",
        "Two",
        "Three",
        "Four"
      ],
      "explicacion": "1 se escribe 'One'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 2 (DOS)",
      "traduccion": "Elige el número: 2 (DOS)",
      "respuesta": "Two",
      "opciones": [
        "Two",
        "One",
        "Five",
        "Six"
      ],
      "explicacion": "2 se escribe 'Two'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 3 (TRES)",
      "traduccion": "Elige el número: 3 (TRES)",
      "respuesta": "Three",
      "opciones": [
        "Three",
        "Two",
        "Four",
        "Seven"
      ],
      "explicacion": "3 se escribe 'Three'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 4 (CUATRO)",
      "traduccion": "Elige el número: 4 (CUATRO)",
      "respuesta": "Four",
      "opciones": [
        "Four",
        "Five",
        "One",
        "Eight"
      ],
      "explicacion": "4 se escribe 'Four'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 5 (CINCO)",
      "traduccion": "Elige el número: 5 (CINCO)",
      "respuesta": "Five",
      "opciones": [
        "Five",
        "Three",
        "Nine",
        "Ten"
      ],
      "explicacion": "5 se escribe 'Five'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 6 (SEIS)",
      "traduccion": "Elige el número: 6 (SEIS)",
      "respuesta": "Six",
      "opciones": [
        "Six",
        "Seven",
        "Two",
        "Four"
      ],
      "explicacion": "6 se escribe 'Six'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 7 (SIETE)",
      "traduccion": "Elige el número: 7 (SIETE)",
      "respuesta": "Seven",
      "opciones": [
        "Seven",
        "Six",
        "Eight",
        "Ten"
      ],
      "explicacion": "7 se escribe 'Seven'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 8 (OCHO)",
      "traduccion": "Elige el número: 8 (OCHO)",
      "respuesta": "Eight",
      "opciones": [
        "Eight",
        "Nine",
        "Five",
        "Three"
      ],
      "explicacion": "8 se escribe 'Eight'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 9 (NUEVE)",
      "traduccion": "Elige el número: 9 (NUEVE)",
      "respuesta": "Nine",
      "opciones": [
        "Nine",
        "Ten",
        "Seven",
        "One"
      ],
      "explicacion": "9 se escribe 'Nine'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 10 (DIEZ)",
      "traduccion": "Elige el número: 10 (DIEZ)",
      "respuesta": "Ten",
      "opciones": [
        "Ten",
        "Twelve",
        "Twenty",
        "Five"
      ],
      "explicacion": "10 se escribe 'Ten'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 11 (ONCE)",
      "traduccion": "Elige el número: 11 (ONCE)",
      "respuesta": "Eleven",
      "opciones": [
        "Eleven",
        "Twelve",
        "Ten",
        "Thirteen"
      ],
      "explicacion": "11 se escribe 'Eleven'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 12 (DOCE)",
      "traduccion": "Elige el número: 12 (DOCE)",
      "respuesta": "Twelve",
      "opciones": [
        "Twelve",
        "Twenty",
        "Eleven",
        "Two"
      ],
      "explicacion": "12 se escribe 'Twelve'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 13 (TRECE)",
      "traduccion": "Elige el número: 13 (TRECE)",
      "respuesta": "Thirteen",
      "opciones": [
        "Thirteen",
        "Three",
        "Thirty",
        "Fourteen"
      ],
      "explicacion": "13 se escribe 'Thirteen'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 14 (CATORCE)",
      "traduccion": "Elige el número: 14 (CATORCE)",
      "respuesta": "Fourteen",
      "opciones": [
        "Fourteen",
        "Four",
        "Fifteen",
        "Twelve"
      ],
      "explicacion": "14 se escribe 'Fourteen'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 15 (QUINCE)",
      "traduccion": "Elige el número: 15 (QUINCE)",
      "respuesta": "Fifteen",
      "opciones": [
        "Fifteen",
        "Five",
        "Sixteen",
        "Eleven"
      ],
      "explicacion": "15 se escribe 'Fifteen'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 16 (DIECISÉIS)",
      "traduccion": "Elige el número: 16 (DIECISÉIS)",
      "respuesta": "Sixteen",
      "opciones": [
        "Sixteen",
        "Six",
        "Seventeen",
        "Ten"
      ],
      "explicacion": "16 se escribe 'Sixteen'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 17 (DIECISIETE)",
      "traduccion": "Elige el número: 17 (DIECISIETE)",
      "respuesta": "Seventeen",
      "opciones": [
        "Seventeen",
        "Seven",
        "Eighteen",
        "Fifteen"
      ],
      "explicacion": "17 se escribe 'Seventeen'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 18 (DIECIOCHO)",
      "traduccion": "Elige el número: 18 (DIECIOCHO)",
      "respuesta": "Eighteen",
      "opciones": [
        "Eighteen",
        "Eight",
        "Nineteen",
        "Twelve"
      ],
      "explicacion": "18 se escribe 'Eighteen'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 19 (DIECINUEVE)",
      "traduccion": "Elige el número: 19 (DIECINUEVE)",
      "respuesta": "Nineteen",
      "opciones": [
        "Nineteen",
        "Nine",
        "Twenty",
        "Fourteen"
      ],
      "explicacion": "19 se escribe 'Nineteen'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Numbers 1-20",
      "pregunta": "Choose the number: 20 (VEINTE)",
      "traduccion": "Elige el número: 20 (VEINTE)",
      "respuesta": "Twenty",
      "opciones": [
        "Twenty",
        "Twelve",
        "Ten",
        "Two"
      ],
      "explicacion": "20 se escribe 'Twenty'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Choose the animal: PERRO",
      "traduccion": "Elige el animal: PERRO",
      "respuesta": "Dog",
      "opciones": [
        "Dog",
        "Cat",
        "Cow",
        "Pig"
      ],
      "explicacion": "'Dog' significa perro."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Choose the animal: GATO",
      "traduccion": "Elige el animal: GATO",
      "respuesta": "Cat",
      "opciones": [
        "Cat",
        "Dog",
        "Bird",
        "Fish"
      ],
      "explicacion": "'Cat' significa gato."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Choose the animal: VACA",
      "traduccion": "Elige el animal: VACA",
      "respuesta": "Cow",
      "opciones": [
        "Cow",
        "Horse",
        "Duck",
        "Lion"
      ],
      "explicacion": "'Cow' significa vaca."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Choose the animal: PÁJARO",
      "traduccion": "Elige el animal: PÁJARO",
      "respuesta": "Bird",
      "opciones": [
        "Bird",
        "Fish",
        "Dog",
        "Rabbit"
      ],
      "explicacion": "'Bird' significa pájaro."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Choose the animal: PEZ",
      "traduccion": "Elige el animal: PEZ",
      "respuesta": "Fish",
      "opciones": [
        "Fish",
        "Cat",
        "Pig",
        "Bear"
      ],
      "explicacion": "'Fish' significa pez."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Choose the animal: CONEJO",
      "traduccion": "Elige el animal: CONEJO",
      "respuesta": "Rabbit",
      "opciones": [
        "Rabbit",
        "Lion",
        "Cow",
        "Duck"
      ],
      "explicacion": "'Rabbit' significa conejo."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Choose the animal: LEÓN",
      "traduccion": "Elige el animal: LEÓN",
      "respuesta": "Lion",
      "opciones": [
        "Lion",
        "Cat",
        "Bird",
        "Fish"
      ],
      "explicacion": "'Lion' significa león."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Choose the animal: CABALLO",
      "traduccion": "Elige el animal: CABALLO",
      "respuesta": "Horse",
      "opciones": [
        "Horse",
        "Cow",
        "Dog",
        "Pig"
      ],
      "explicacion": "'Horse' significa caballo."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Choose the animal: PATO",
      "traduccion": "Elige el animal: PATO",
      "respuesta": "Duck",
      "opciones": [
        "Duck",
        "Chicken",
        "Fish",
        "Lion"
      ],
      "explicacion": "'Duck' significa pato."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Choose the animal: CERDO",
      "traduccion": "Elige el animal: CERDO",
      "respuesta": "Pig",
      "opciones": [
        "Pig",
        "Cow",
        "Cat",
        "Bird"
      ],
      "explicacion": "'Pig' significa cerdo."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Choose the animal: ELEFANTE",
      "traduccion": "Elige el animal: ELEFANTE",
      "respuesta": "Elephant",
      "opciones": [
        "Elephant",
        "Rabbit",
        "Duck",
        "Dog"
      ],
      "explicacion": "'Elephant' significa elefante."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Choose the animal: MONO",
      "traduccion": "Elige el animal: MONO",
      "respuesta": "Monkey",
      "opciones": [
        "Monkey",
        "Lion",
        "Horse",
        "Fish"
      ],
      "explicacion": "'Monkey' significa mono."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Which animal says 'Woof'?",
      "traduccion": "¿Qué animal dice 'Guau'?",
      "respuesta": "Dog",
      "opciones": [
        "Dog",
        "Cat",
        "Fish",
        "Duck"
      ],
      "explicacion": "El perro ('Dog') dice 'Woof'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Animals • Animales",
      "pregunta": "Which animal says 'Meow'?",
      "traduccion": "¿Qué animal dice 'Miau'?",
      "respuesta": "Cat",
      "opciones": [
        "Cat",
        "Dog",
        "Cow",
        "Pig"
      ],
      "explicacion": "El gato ('Cat') dice 'Meow'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vehicles • Vehículos",
      "pregunta": "Choose the vehicle: CARRO / AUTO",
      "traduccion": "Elige el vehículo: CARRO / AUTO",
      "respuesta": "Car",
      "opciones": [
        "Car",
        "Bus",
        "Boat",
        "Plane"
      ],
      "explicacion": "'Car' significa carro o auto."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vehicles • Vehículos",
      "pregunta": "Choose the vehicle: AUTOBÚS",
      "traduccion": "Elige el vehículo: AUTOBÚS",
      "respuesta": "Bus",
      "opciones": [
        "Bus",
        "Car",
        "Bike",
        "Train"
      ],
      "explicacion": "'Bus' significa autobús."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vehicles • Vehículos",
      "pregunta": "Choose the vehicle: AVIÓN",
      "traduccion": "Elige el vehículo: AVIÓN",
      "respuesta": "Plane",
      "opciones": [
        "Plane",
        "Boat",
        "Car",
        "Bus"
      ],
      "explicacion": "'Plane' (o Airplane) significa avión."
    },
    {
      "modalidad": "seleccion",
      "tema": "Vehicles • Vehículos",
      "pregunta": "Choose the vehicle: BARCO / BOTE",
      "traduccion": "Elige el vehículo: BARCO / BOTE",
      "respuesta": "Boat",
      "opciones": [
        "Boat",
        "Train",
        "Bike",
        "Car"
      ],
      "explicacion": "'Boat' significa barco o bote."
    }
  ],
  "2.º Grado": [
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: MAMÁ",
      "traduccion": "Elige: MAMÁ",
      "respuesta": "Mother",
      "opciones": [
        "Mother",
        "Father",
        "Brother",
        "Sister"
      ],
      "explicacion": "'Mother' o 'Mom' significa mamá."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: PAPÁ",
      "traduccion": "Elige: PAPÁ",
      "respuesta": "Father",
      "opciones": [
        "Father",
        "Mother",
        "Sister",
        "Grandma"
      ],
      "explicacion": "'Father' o 'Dad' significa papá."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: HERMANO",
      "traduccion": "Elige: HERMANO",
      "respuesta": "Brother",
      "opciones": [
        "Brother",
        "Sister",
        "Uncle",
        "Mother"
      ],
      "explicacion": "'Brother' significa hermano."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: HERMANA",
      "traduccion": "Elige: HERMANA",
      "respuesta": "Sister",
      "opciones": [
        "Sister",
        "Brother",
        "Father",
        "Grandpa"
      ],
      "explicacion": "'Sister' significa hermana."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: ABUELA",
      "traduccion": "Elige: ABUELA",
      "respuesta": "Grandmother",
      "opciones": [
        "Grandmother",
        "Grandfather",
        "Mother",
        "Sister"
      ],
      "explicacion": "'Grandmother' significa abuela."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: ABUELO",
      "traduccion": "Elige: ABUELO",
      "respuesta": "Grandfather",
      "opciones": [
        "Grandfather",
        "Grandmother",
        "Father",
        "Brother"
      ],
      "explicacion": "'Grandfather' significa abuelo."
    },
    {
      "modalidad": "seleccion",
      "tema": "Fruits • Frutas",
      "pregunta": "Choose: MANZANA",
      "traduccion": "Elige: MANZANA",
      "respuesta": "Apple",
      "opciones": [
        "Apple",
        "Banana",
        "Orange",
        "Grape"
      ],
      "explicacion": "'Apple' significa manzana."
    },
    {
      "modalidad": "seleccion",
      "tema": "Fruits • Frutas",
      "pregunta": "Choose: PLÁTANO",
      "traduccion": "Elige: PLÁTANO",
      "respuesta": "Banana",
      "opciones": [
        "Banana",
        "Apple",
        "Pear",
        "Lemon"
      ],
      "explicacion": "'Banana' significa plátano."
    },
    {
      "modalidad": "seleccion",
      "tema": "Fruits • Frutas",
      "pregunta": "Choose: NARANJA",
      "traduccion": "Elige: NARANJA",
      "respuesta": "Orange",
      "opciones": [
        "Orange",
        "Apple",
        "Banana",
        "Watermelon"
      ],
      "explicacion": "'Orange' significa naranja."
    },
    {
      "modalidad": "seleccion",
      "tema": "Fruits • Frutas",
      "pregunta": "Choose: UVA",
      "traduccion": "Elige: UVA",
      "respuesta": "Grape",
      "opciones": [
        "Grape",
        "Apple",
        "Orange",
        "Banana"
      ],
      "explicacion": "'Grape' significa uva."
    },
    {
      "modalidad": "seleccion",
      "tema": "Body • Cuerpo",
      "pregunta": "Choose: OJOS",
      "traduccion": "Elige: OJOS",
      "respuesta": "Eyes",
      "opciones": [
        "Eyes",
        "Ears",
        "Nose",
        "Mouth"
      ],
      "explicacion": "'Eyes' significa ojos."
    },
    {
      "modalidad": "seleccion",
      "tema": "Body • Cuerpo",
      "pregunta": "Choose: NARIZ",
      "traduccion": "Elige: NARIZ",
      "respuesta": "Nose",
      "opciones": [
        "Nose",
        "Eyes",
        "Hands",
        "Feet"
      ],
      "explicacion": "'Nose' significa nariz."
    },
    {
      "modalidad": "seleccion",
      "tema": "Body • Cuerpo",
      "pregunta": "Choose: BOCA",
      "traduccion": "Elige: BOCA",
      "respuesta": "Mouth",
      "opciones": [
        "Mouth",
        "Ears",
        "Nose",
        "Head"
      ],
      "explicacion": "'Mouth' significa boca."
    },
    {
      "modalidad": "seleccion",
      "tema": "Body • Cuerpo",
      "pregunta": "Choose: MANOS",
      "traduccion": "Elige: MANOS",
      "respuesta": "Hands",
      "opciones": [
        "Hands",
        "Feet",
        "Eyes",
        "Nose"
      ],
      "explicacion": "'Hands' significa manos."
    },
    {
      "modalidad": "seleccion",
      "tema": "Classroom • Aula",
      "pregunta": "Choose: LIBRO",
      "traduccion": "Elige: LIBRO",
      "respuesta": "Book",
      "opciones": [
        "Book",
        "Pencil",
        "Chair",
        "Table"
      ],
      "explicacion": "'Book' significa libro."
    },
    {
      "modalidad": "seleccion",
      "tema": "Classroom • Aula",
      "pregunta": "Choose: LÁPIZ",
      "traduccion": "Elige: LÁPIZ",
      "respuesta": "Pencil",
      "opciones": [
        "Pencil",
        "Book",
        "Eraser",
        "Bag"
      ],
      "explicacion": "'Pencil' significa lápiz."
    },
    {
      "modalidad": "seleccion",
      "tema": "Classroom • Aula",
      "pregunta": "Choose: SILLA",
      "traduccion": "Elige: SILLA",
      "respuesta": "Chair",
      "opciones": [
        "Chair",
        "Table",
        "Door",
        "Book"
      ],
      "explicacion": "'Chair' significa silla."
    },
    {
      "modalidad": "seleccion",
      "tema": "Classroom • Aula",
      "pregunta": "Choose: MESA",
      "traduccion": "Elige: MESA",
      "respuesta": "Table",
      "opciones": [
        "Table",
        "Chair",
        "Pencil",
        "Window"
      ],
      "explicacion": "'Table' significa mesa."
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: I ___ a student.",
      "traduccion": "Completa: Yo soy un estudiante.",
      "respuesta": "am",
      "opciones": [
        "am",
        "is",
        "are",
        "be"
      ],
      "explicacion": "Con 'I' siempre usamos 'am'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral • Saludo",
      "pregunta": "Answer: What is your name?",
      "traduccion": "Responde: ¿Cuál es tu nombre?",
      "respuesta": "My name is Ana.",
      "opciones": [
        "My name is Ana.",
        "I am fine.",
        "Red and blue.",
        "Two cats."
      ],
      "explicacion": "'My name is...' significa 'Mi nombre es...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: MAMÁ",
      "traduccion": "Elige: MAMÁ",
      "respuesta": "Mother",
      "opciones": [
        "Mother",
        "Father",
        "Brother",
        "Sister"
      ],
      "explicacion": "'Mother' o 'Mom' significa mamá."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: PAPÁ",
      "traduccion": "Elige: PAPÁ",
      "respuesta": "Father",
      "opciones": [
        "Father",
        "Mother",
        "Sister",
        "Grandma"
      ],
      "explicacion": "'Father' o 'Dad' significa papá."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: HERMANO",
      "traduccion": "Elige: HERMANO",
      "respuesta": "Brother",
      "opciones": [
        "Brother",
        "Sister",
        "Uncle",
        "Mother"
      ],
      "explicacion": "'Brother' significa hermano."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: HERMANA",
      "traduccion": "Elige: HERMANA",
      "respuesta": "Sister",
      "opciones": [
        "Sister",
        "Brother",
        "Father",
        "Grandpa"
      ],
      "explicacion": "'Sister' significa hermana."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: ABUELA",
      "traduccion": "Elige: ABUELA",
      "respuesta": "Grandmother",
      "opciones": [
        "Grandmother",
        "Grandfather",
        "Mother",
        "Sister"
      ],
      "explicacion": "'Grandmother' significa abuela."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: ABUELO",
      "traduccion": "Elige: ABUELO",
      "respuesta": "Grandfather",
      "opciones": [
        "Grandfather",
        "Grandmother",
        "Father",
        "Brother"
      ],
      "explicacion": "'Grandfather' significa abuelo."
    },
    {
      "modalidad": "seleccion",
      "tema": "Fruits • Frutas",
      "pregunta": "Choose: MANZANA",
      "traduccion": "Elige: MANZANA",
      "respuesta": "Apple",
      "opciones": [
        "Apple",
        "Banana",
        "Orange",
        "Grape"
      ],
      "explicacion": "'Apple' significa manzana."
    },
    {
      "modalidad": "seleccion",
      "tema": "Fruits • Frutas",
      "pregunta": "Choose: PLÁTANO",
      "traduccion": "Elige: PLÁTANO",
      "respuesta": "Banana",
      "opciones": [
        "Banana",
        "Apple",
        "Pear",
        "Lemon"
      ],
      "explicacion": "'Banana' significa plátano."
    },
    {
      "modalidad": "seleccion",
      "tema": "Fruits • Frutas",
      "pregunta": "Choose: NARANJA",
      "traduccion": "Elige: NARANJA",
      "respuesta": "Orange",
      "opciones": [
        "Orange",
        "Apple",
        "Banana",
        "Watermelon"
      ],
      "explicacion": "'Orange' significa naranja."
    },
    {
      "modalidad": "seleccion",
      "tema": "Fruits • Frutas",
      "pregunta": "Choose: UVA",
      "traduccion": "Elige: UVA",
      "respuesta": "Grape",
      "opciones": [
        "Grape",
        "Apple",
        "Orange",
        "Banana"
      ],
      "explicacion": "'Grape' significa uva."
    },
    {
      "modalidad": "seleccion",
      "tema": "Body • Cuerpo",
      "pregunta": "Choose: OJOS",
      "traduccion": "Elige: OJOS",
      "respuesta": "Eyes",
      "opciones": [
        "Eyes",
        "Ears",
        "Nose",
        "Mouth"
      ],
      "explicacion": "'Eyes' significa ojos."
    },
    {
      "modalidad": "seleccion",
      "tema": "Body • Cuerpo",
      "pregunta": "Choose: NARIZ",
      "traduccion": "Elige: NARIZ",
      "respuesta": "Nose",
      "opciones": [
        "Nose",
        "Eyes",
        "Hands",
        "Feet"
      ],
      "explicacion": "'Nose' significa nariz."
    },
    {
      "modalidad": "seleccion",
      "tema": "Body • Cuerpo",
      "pregunta": "Choose: BOCA",
      "traduccion": "Elige: BOCA",
      "respuesta": "Mouth",
      "opciones": [
        "Mouth",
        "Ears",
        "Nose",
        "Head"
      ],
      "explicacion": "'Mouth' significa boca."
    },
    {
      "modalidad": "seleccion",
      "tema": "Body • Cuerpo",
      "pregunta": "Choose: MANOS",
      "traduccion": "Elige: MANOS",
      "respuesta": "Hands",
      "opciones": [
        "Hands",
        "Feet",
        "Eyes",
        "Nose"
      ],
      "explicacion": "'Hands' significa manos."
    },
    {
      "modalidad": "seleccion",
      "tema": "Classroom • Aula",
      "pregunta": "Choose: LIBRO",
      "traduccion": "Elige: LIBRO",
      "respuesta": "Book",
      "opciones": [
        "Book",
        "Pencil",
        "Chair",
        "Table"
      ],
      "explicacion": "'Book' significa libro."
    },
    {
      "modalidad": "seleccion",
      "tema": "Classroom • Aula",
      "pregunta": "Choose: LÁPIZ",
      "traduccion": "Elige: LÁPIZ",
      "respuesta": "Pencil",
      "opciones": [
        "Pencil",
        "Book",
        "Eraser",
        "Bag"
      ],
      "explicacion": "'Pencil' significa lápiz."
    },
    {
      "modalidad": "seleccion",
      "tema": "Classroom • Aula",
      "pregunta": "Choose: SILLA",
      "traduccion": "Elige: SILLA",
      "respuesta": "Chair",
      "opciones": [
        "Chair",
        "Table",
        "Door",
        "Book"
      ],
      "explicacion": "'Chair' significa silla."
    },
    {
      "modalidad": "seleccion",
      "tema": "Classroom • Aula",
      "pregunta": "Choose: MESA",
      "traduccion": "Elige: MESA",
      "respuesta": "Table",
      "opciones": [
        "Table",
        "Chair",
        "Pencil",
        "Window"
      ],
      "explicacion": "'Table' significa mesa."
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: I ___ a student.",
      "traduccion": "Completa: Yo soy un estudiante.",
      "respuesta": "am",
      "opciones": [
        "am",
        "is",
        "are",
        "be"
      ],
      "explicacion": "Con 'I' siempre usamos 'am'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral • Saludo",
      "pregunta": "Answer: What is your name?",
      "traduccion": "Responde: ¿Cuál es tu nombre?",
      "respuesta": "My name is Ana.",
      "opciones": [
        "My name is Ana.",
        "I am fine.",
        "Red and blue.",
        "Two cats."
      ],
      "explicacion": "'My name is...' significa 'Mi nombre es...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: MAMÁ (Repaso 2)",
      "traduccion": "Elige: MAMÁ",
      "respuesta": "Mother",
      "opciones": [
        "Mother",
        "Father",
        "Brother",
        "Sister"
      ],
      "explicacion": "'Mother' o 'Mom' significa mamá."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: PAPÁ (Repaso 2)",
      "traduccion": "Elige: PAPÁ",
      "respuesta": "Father",
      "opciones": [
        "Father",
        "Mother",
        "Sister",
        "Grandma"
      ],
      "explicacion": "'Father' o 'Dad' significa papá."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: HERMANO (Repaso 2)",
      "traduccion": "Elige: HERMANO",
      "respuesta": "Brother",
      "opciones": [
        "Brother",
        "Sister",
        "Uncle",
        "Mother"
      ],
      "explicacion": "'Brother' significa hermano."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: HERMANA (Repaso 2)",
      "traduccion": "Elige: HERMANA",
      "respuesta": "Sister",
      "opciones": [
        "Sister",
        "Brother",
        "Father",
        "Grandpa"
      ],
      "explicacion": "'Sister' significa hermana."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: ABUELA (Repaso 2)",
      "traduccion": "Elige: ABUELA",
      "respuesta": "Grandmother",
      "opciones": [
        "Grandmother",
        "Grandfather",
        "Mother",
        "Sister"
      ],
      "explicacion": "'Grandmother' significa abuela."
    },
    {
      "modalidad": "seleccion",
      "tema": "Family • Familia",
      "pregunta": "Choose: ABUELO (Repaso 2)",
      "traduccion": "Elige: ABUELO",
      "respuesta": "Grandfather",
      "opciones": [
        "Grandfather",
        "Grandmother",
        "Father",
        "Brother"
      ],
      "explicacion": "'Grandfather' significa abuelo."
    },
    {
      "modalidad": "seleccion",
      "tema": "Fruits • Frutas",
      "pregunta": "Choose: MANZANA (Repaso 2)",
      "traduccion": "Elige: MANZANA",
      "respuesta": "Apple",
      "opciones": [
        "Apple",
        "Banana",
        "Orange",
        "Grape"
      ],
      "explicacion": "'Apple' significa manzana."
    },
    {
      "modalidad": "seleccion",
      "tema": "Fruits • Frutas",
      "pregunta": "Choose: PLÁTANO (Repaso 2)",
      "traduccion": "Elige: PLÁTANO",
      "respuesta": "Banana",
      "opciones": [
        "Banana",
        "Apple",
        "Pear",
        "Lemon"
      ],
      "explicacion": "'Banana' significa plátano."
    },
    {
      "modalidad": "seleccion",
      "tema": "Fruits • Frutas",
      "pregunta": "Choose: NARANJA (Repaso 2)",
      "traduccion": "Elige: NARANJA",
      "respuesta": "Orange",
      "opciones": [
        "Orange",
        "Apple",
        "Banana",
        "Watermelon"
      ],
      "explicacion": "'Orange' significa naranja."
    },
    {
      "modalidad": "seleccion",
      "tema": "Fruits • Frutas",
      "pregunta": "Choose: UVA (Repaso 2)",
      "traduccion": "Elige: UVA",
      "respuesta": "Grape",
      "opciones": [
        "Grape",
        "Apple",
        "Orange",
        "Banana"
      ],
      "explicacion": "'Grape' significa uva."
    }
  ],
  "3.º Grado": [
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: LUNES",
      "traduccion": "Elige: LUNES",
      "respuesta": "Monday",
      "opciones": [
        "Monday",
        "Sunday",
        "Friday",
        "Tuesday"
      ],
      "explicacion": "'Monday' significa lunes."
    },
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: VIERNES",
      "traduccion": "Elige: VIERNES",
      "respuesta": "Friday",
      "opciones": [
        "Friday",
        "Monday",
        "Saturday",
        "Wednesday"
      ],
      "explicacion": "'Friday' significa viernes."
    },
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: DOMINGO",
      "traduccion": "Elige: DOMINGO",
      "respuesta": "Sunday",
      "opciones": [
        "Sunday",
        "Saturday",
        "Monday",
        "Thursday"
      ],
      "explicacion": "'Sunday' significa domingo."
    },
    {
      "modalidad": "seleccion",
      "tema": "Food • Comida",
      "pregunta": "Choose: AGUA",
      "traduccion": "Elige: AGUA",
      "respuesta": "Water",
      "opciones": [
        "Water",
        "Milk",
        "Bread",
        "Rice"
      ],
      "explicacion": "'Water' significa agua."
    },
    {
      "modalidad": "seleccion",
      "tema": "Food • Comida",
      "pregunta": "Choose: LECHE",
      "traduccion": "Elige: LECHE",
      "respuesta": "Milk",
      "opciones": [
        "Milk",
        "Water",
        "Juice",
        "Apple"
      ],
      "explicacion": "'Milk' significa leche."
    },
    {
      "modalidad": "seleccion",
      "tema": "Food • Comida",
      "pregunta": "Choose: PAN",
      "traduccion": "Elige: PAN",
      "respuesta": "Bread",
      "opciones": [
        "Bread",
        "Rice",
        "Chicken",
        "Fish"
      ],
      "explicacion": "'Bread' significa pan."
    },
    {
      "modalidad": "seleccion",
      "tema": "Weather • Clima",
      "pregunta": "Choose: SOLEADO",
      "traduccion": "Elige: SOLEADO",
      "respuesta": "Sunny",
      "opciones": [
        "Sunny",
        "Rainy",
        "Cold",
        "Windy"
      ],
      "explicacion": "'Sunny' significa soleado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Weather • Clima",
      "pregunta": "Choose: LLUVIOSO",
      "traduccion": "Elige: LLUVIOSO",
      "respuesta": "Rainy",
      "opciones": [
        "Rainy",
        "Sunny",
        "Hot",
        "Dry"
      ],
      "explicacion": "'Rainy' significa lluvioso."
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: She ___ happy.",
      "traduccion": "Completa: Ella está feliz.",
      "respuesta": "is",
      "opciones": [
        "is",
        "am",
        "are",
        "be"
      ],
      "explicacion": "Con 'She' usamos 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: They ___ friends.",
      "traduccion": "Completa: Ellos son amigos.",
      "respuesta": "are",
      "opciones": [
        "are",
        "is",
        "am",
        "be"
      ],
      "explicacion": "Con 'They' usamos 'are'."
    },
    {
      "modalidad": "completar",
      "tema": "Have / Has",
      "pregunta": "Complete: I ___ a dog.",
      "traduccion": "Completa: Yo tengo un perro.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "is",
        "are"
      ],
      "explicacion": "Con 'I' usamos 'have'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral • Clima",
      "pregunta": "Answer: How is the weather today?",
      "traduccion": "Responde: ¿Cómo está el clima hoy?",
      "respuesta": "It is sunny.",
      "opciones": [
        "It is sunny.",
        "My name is Luis.",
        "Ten apples.",
        "Monday and Tuesday."
      ],
      "explicacion": "'It is sunny' significa 'Está soleado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: LUNES",
      "traduccion": "Elige: LUNES",
      "respuesta": "Monday",
      "opciones": [
        "Monday",
        "Sunday",
        "Friday",
        "Tuesday"
      ],
      "explicacion": "'Monday' significa lunes."
    },
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: VIERNES",
      "traduccion": "Elige: VIERNES",
      "respuesta": "Friday",
      "opciones": [
        "Friday",
        "Monday",
        "Saturday",
        "Wednesday"
      ],
      "explicacion": "'Friday' significa viernes."
    },
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: DOMINGO",
      "traduccion": "Elige: DOMINGO",
      "respuesta": "Sunday",
      "opciones": [
        "Sunday",
        "Saturday",
        "Monday",
        "Thursday"
      ],
      "explicacion": "'Sunday' significa domingo."
    },
    {
      "modalidad": "seleccion",
      "tema": "Food • Comida",
      "pregunta": "Choose: AGUA",
      "traduccion": "Elige: AGUA",
      "respuesta": "Water",
      "opciones": [
        "Water",
        "Milk",
        "Bread",
        "Rice"
      ],
      "explicacion": "'Water' significa agua."
    },
    {
      "modalidad": "seleccion",
      "tema": "Food • Comida",
      "pregunta": "Choose: LECHE",
      "traduccion": "Elige: LECHE",
      "respuesta": "Milk",
      "opciones": [
        "Milk",
        "Water",
        "Juice",
        "Apple"
      ],
      "explicacion": "'Milk' significa leche."
    },
    {
      "modalidad": "seleccion",
      "tema": "Food • Comida",
      "pregunta": "Choose: PAN",
      "traduccion": "Elige: PAN",
      "respuesta": "Bread",
      "opciones": [
        "Bread",
        "Rice",
        "Chicken",
        "Fish"
      ],
      "explicacion": "'Bread' significa pan."
    },
    {
      "modalidad": "seleccion",
      "tema": "Weather • Clima",
      "pregunta": "Choose: SOLEADO",
      "traduccion": "Elige: SOLEADO",
      "respuesta": "Sunny",
      "opciones": [
        "Sunny",
        "Rainy",
        "Cold",
        "Windy"
      ],
      "explicacion": "'Sunny' significa soleado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Weather • Clima",
      "pregunta": "Choose: LLUVIOSO",
      "traduccion": "Elige: LLUVIOSO",
      "respuesta": "Rainy",
      "opciones": [
        "Rainy",
        "Sunny",
        "Hot",
        "Dry"
      ],
      "explicacion": "'Rainy' significa lluvioso."
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: She ___ happy.",
      "traduccion": "Completa: Ella está feliz.",
      "respuesta": "is",
      "opciones": [
        "is",
        "am",
        "are",
        "be"
      ],
      "explicacion": "Con 'She' usamos 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: They ___ friends.",
      "traduccion": "Completa: Ellos son amigos.",
      "respuesta": "are",
      "opciones": [
        "are",
        "is",
        "am",
        "be"
      ],
      "explicacion": "Con 'They' usamos 'are'."
    },
    {
      "modalidad": "completar",
      "tema": "Have / Has",
      "pregunta": "Complete: I ___ a dog.",
      "traduccion": "Completa: Yo tengo un perro.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "is",
        "are"
      ],
      "explicacion": "Con 'I' usamos 'have'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral • Clima",
      "pregunta": "Answer: How is the weather today?",
      "traduccion": "Responde: ¿Cómo está el clima hoy?",
      "respuesta": "It is sunny.",
      "opciones": [
        "It is sunny.",
        "My name is Luis.",
        "Ten apples.",
        "Monday and Tuesday."
      ],
      "explicacion": "'It is sunny' significa 'Está soleado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: LUNES (Repaso 2)",
      "traduccion": "Elige: LUNES",
      "respuesta": "Monday",
      "opciones": [
        "Monday",
        "Sunday",
        "Friday",
        "Tuesday"
      ],
      "explicacion": "'Monday' significa lunes."
    },
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: VIERNES (Repaso 2)",
      "traduccion": "Elige: VIERNES",
      "respuesta": "Friday",
      "opciones": [
        "Friday",
        "Monday",
        "Saturday",
        "Wednesday"
      ],
      "explicacion": "'Friday' significa viernes."
    },
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: DOMINGO (Repaso 2)",
      "traduccion": "Elige: DOMINGO",
      "respuesta": "Sunday",
      "opciones": [
        "Sunday",
        "Saturday",
        "Monday",
        "Thursday"
      ],
      "explicacion": "'Sunday' significa domingo."
    },
    {
      "modalidad": "seleccion",
      "tema": "Food • Comida",
      "pregunta": "Choose: AGUA (Repaso 2)",
      "traduccion": "Elige: AGUA",
      "respuesta": "Water",
      "opciones": [
        "Water",
        "Milk",
        "Bread",
        "Rice"
      ],
      "explicacion": "'Water' significa agua."
    },
    {
      "modalidad": "seleccion",
      "tema": "Food • Comida",
      "pregunta": "Choose: LECHE (Repaso 2)",
      "traduccion": "Elige: LECHE",
      "respuesta": "Milk",
      "opciones": [
        "Milk",
        "Water",
        "Juice",
        "Apple"
      ],
      "explicacion": "'Milk' significa leche."
    },
    {
      "modalidad": "seleccion",
      "tema": "Food • Comida",
      "pregunta": "Choose: PAN (Repaso 2)",
      "traduccion": "Elige: PAN",
      "respuesta": "Bread",
      "opciones": [
        "Bread",
        "Rice",
        "Chicken",
        "Fish"
      ],
      "explicacion": "'Bread' significa pan."
    },
    {
      "modalidad": "seleccion",
      "tema": "Weather • Clima",
      "pregunta": "Choose: SOLEADO (Repaso 2)",
      "traduccion": "Elige: SOLEADO",
      "respuesta": "Sunny",
      "opciones": [
        "Sunny",
        "Rainy",
        "Cold",
        "Windy"
      ],
      "explicacion": "'Sunny' significa soleado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Weather • Clima",
      "pregunta": "Choose: LLUVIOSO (Repaso 2)",
      "traduccion": "Elige: LLUVIOSO",
      "respuesta": "Rainy",
      "opciones": [
        "Rainy",
        "Sunny",
        "Hot",
        "Dry"
      ],
      "explicacion": "'Rainy' significa lluvioso."
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: She ___ happy. (Repaso 2)",
      "traduccion": "Completa: Ella está feliz.",
      "respuesta": "is",
      "opciones": [
        "is",
        "am",
        "are",
        "be"
      ],
      "explicacion": "Con 'She' usamos 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: They ___ friends. (Repaso 2)",
      "traduccion": "Completa: Ellos son amigos.",
      "respuesta": "are",
      "opciones": [
        "are",
        "is",
        "am",
        "be"
      ],
      "explicacion": "Con 'They' usamos 'are'."
    },
    {
      "modalidad": "completar",
      "tema": "Have / Has",
      "pregunta": "Complete: I ___ a dog. (Repaso 2)",
      "traduccion": "Completa: Yo tengo un perro.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "is",
        "are"
      ],
      "explicacion": "Con 'I' usamos 'have'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral • Clima",
      "pregunta": "Answer: How is the weather today? (Repaso 2)",
      "traduccion": "Responde: ¿Cómo está el clima hoy?",
      "respuesta": "It is sunny.",
      "opciones": [
        "It is sunny.",
        "My name is Luis.",
        "Ten apples.",
        "Monday and Tuesday."
      ],
      "explicacion": "'It is sunny' significa 'Está soleado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: LUNES (Repaso 3)",
      "traduccion": "Elige: LUNES",
      "respuesta": "Monday",
      "opciones": [
        "Monday",
        "Sunday",
        "Friday",
        "Tuesday"
      ],
      "explicacion": "'Monday' significa lunes."
    },
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: VIERNES (Repaso 3)",
      "traduccion": "Elige: VIERNES",
      "respuesta": "Friday",
      "opciones": [
        "Friday",
        "Monday",
        "Saturday",
        "Wednesday"
      ],
      "explicacion": "'Friday' significa viernes."
    },
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: DOMINGO (Repaso 3)",
      "traduccion": "Elige: DOMINGO",
      "respuesta": "Sunday",
      "opciones": [
        "Sunday",
        "Saturday",
        "Monday",
        "Thursday"
      ],
      "explicacion": "'Sunday' significa domingo."
    },
    {
      "modalidad": "seleccion",
      "tema": "Food • Comida",
      "pregunta": "Choose: AGUA (Repaso 3)",
      "traduccion": "Elige: AGUA",
      "respuesta": "Water",
      "opciones": [
        "Water",
        "Milk",
        "Bread",
        "Rice"
      ],
      "explicacion": "'Water' significa agua."
    },
    {
      "modalidad": "seleccion",
      "tema": "Food • Comida",
      "pregunta": "Choose: LECHE (Repaso 3)",
      "traduccion": "Elige: LECHE",
      "respuesta": "Milk",
      "opciones": [
        "Milk",
        "Water",
        "Juice",
        "Apple"
      ],
      "explicacion": "'Milk' significa leche."
    },
    {
      "modalidad": "seleccion",
      "tema": "Food • Comida",
      "pregunta": "Choose: PAN (Repaso 3)",
      "traduccion": "Elige: PAN",
      "respuesta": "Bread",
      "opciones": [
        "Bread",
        "Rice",
        "Chicken",
        "Fish"
      ],
      "explicacion": "'Bread' significa pan."
    },
    {
      "modalidad": "seleccion",
      "tema": "Weather • Clima",
      "pregunta": "Choose: SOLEADO (Repaso 3)",
      "traduccion": "Elige: SOLEADO",
      "respuesta": "Sunny",
      "opciones": [
        "Sunny",
        "Rainy",
        "Cold",
        "Windy"
      ],
      "explicacion": "'Sunny' significa soleado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Weather • Clima",
      "pregunta": "Choose: LLUVIOSO (Repaso 3)",
      "traduccion": "Elige: LLUVIOSO",
      "respuesta": "Rainy",
      "opciones": [
        "Rainy",
        "Sunny",
        "Hot",
        "Dry"
      ],
      "explicacion": "'Rainy' significa lluvioso."
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: She ___ happy. (Repaso 3)",
      "traduccion": "Completa: Ella está feliz.",
      "respuesta": "is",
      "opciones": [
        "is",
        "am",
        "are",
        "be"
      ],
      "explicacion": "Con 'She' usamos 'is'."
    },
    {
      "modalidad": "completar",
      "tema": "Verb To Be",
      "pregunta": "Complete: They ___ friends. (Repaso 3)",
      "traduccion": "Completa: Ellos son amigos.",
      "respuesta": "are",
      "opciones": [
        "are",
        "is",
        "am",
        "be"
      ],
      "explicacion": "Con 'They' usamos 'are'."
    },
    {
      "modalidad": "completar",
      "tema": "Have / Has",
      "pregunta": "Complete: I ___ a dog. (Repaso 3)",
      "traduccion": "Completa: Yo tengo un perro.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "is",
        "are"
      ],
      "explicacion": "Con 'I' usamos 'have'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral • Clima",
      "pregunta": "Answer: How is the weather today? (Repaso 3)",
      "traduccion": "Responde: ¿Cómo está el clima hoy?",
      "respuesta": "It is sunny.",
      "opciones": [
        "It is sunny.",
        "My name is Luis.",
        "Ten apples.",
        "Monday and Tuesday."
      ],
      "explicacion": "'It is sunny' significa 'Está soleado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: LUNES (Repaso 4)",
      "traduccion": "Elige: LUNES",
      "respuesta": "Monday",
      "opciones": [
        "Monday",
        "Sunday",
        "Friday",
        "Tuesday"
      ],
      "explicacion": "'Monday' significa lunes."
    },
    {
      "modalidad": "seleccion",
      "tema": "Days • Días",
      "pregunta": "Choose: VIERNES (Repaso 4)",
      "traduccion": "Elige: VIERNES",
      "respuesta": "Friday",
      "opciones": [
        "Friday",
        "Monday",
        "Saturday",
        "Wednesday"
      ],
      "explicacion": "'Friday' significa viernes."
    }
  ],
  "4.º Grado": [
    {
      "modalidad": "seleccion",
      "tema": "Can / Can't",
      "pregunta": "Birds ___ fly, but dogs ___.",
      "traduccion": "Las aves pueden volar, pero los perros no.",
      "respuesta": "can / can't",
      "opciones": [
        "can / can't",
        "can't / can",
        "is / isn't",
        "do / don't"
      ],
      "explicacion": "'Can' expresa habilidad y 'can't' incapacidad."
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Look! She ___ playing soccer now.",
      "traduccion": "¡Mira! Ella está jugando fútbol ahora.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "am",
        "do"
      ],
      "explicacion": "Con 'She' usamos 'is + verbo-ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Prepositions",
      "pregunta": "The book is ___ the table.",
      "traduccion": "El libro está sobre la mesa.",
      "respuesta": "on",
      "opciones": [
        "on",
        "in",
        "under",
        "at"
      ],
      "explicacion": "'On' indica encima de una superficie."
    },
    {
      "modalidad": "seleccion",
      "tema": "Clothes • Ropa",
      "pregunta": "What do you wear on your feet?",
      "traduccion": "¿Qué usas en tus pies?",
      "respuesta": "Shoes",
      "opciones": [
        "Shoes",
        "Hat",
        "Shirt",
        "Gloves"
      ],
      "explicacion": "'Shoes' significa zapatos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What can you do very well?",
      "traduccion": "Responde: ¿Qué sabes hacer muy bien?",
      "respuesta": "I can play soccer and draw.",
      "opciones": [
        "I can play soccer and draw.",
        "I am wearing jeans.",
        "It is sunny today.",
        "They are my shoes."
      ],
      "explicacion": "'I can...' expresa habilidades."
    },
    {
      "modalidad": "seleccion",
      "tema": "Can / Can't",
      "pregunta": "Birds ___ fly, but dogs ___.",
      "traduccion": "Las aves pueden volar, pero los perros no.",
      "respuesta": "can / can't",
      "opciones": [
        "can / can't",
        "can't / can",
        "is / isn't",
        "do / don't"
      ],
      "explicacion": "'Can' expresa habilidad y 'can't' incapacidad."
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Look! She ___ playing soccer now.",
      "traduccion": "¡Mira! Ella está jugando fútbol ahora.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "am",
        "do"
      ],
      "explicacion": "Con 'She' usamos 'is + verbo-ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Prepositions",
      "pregunta": "The book is ___ the table.",
      "traduccion": "El libro está sobre la mesa.",
      "respuesta": "on",
      "opciones": [
        "on",
        "in",
        "under",
        "at"
      ],
      "explicacion": "'On' indica encima de una superficie."
    },
    {
      "modalidad": "seleccion",
      "tema": "Clothes • Ropa",
      "pregunta": "What do you wear on your feet?",
      "traduccion": "¿Qué usas en tus pies?",
      "respuesta": "Shoes",
      "opciones": [
        "Shoes",
        "Hat",
        "Shirt",
        "Gloves"
      ],
      "explicacion": "'Shoes' significa zapatos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What can you do very well?",
      "traduccion": "Responde: ¿Qué sabes hacer muy bien?",
      "respuesta": "I can play soccer and draw.",
      "opciones": [
        "I can play soccer and draw.",
        "I am wearing jeans.",
        "It is sunny today.",
        "They are my shoes."
      ],
      "explicacion": "'I can...' expresa habilidades."
    },
    {
      "modalidad": "seleccion",
      "tema": "Can / Can't",
      "pregunta": "Birds ___ fly, but dogs ___. (Practice 2)",
      "traduccion": "Las aves pueden volar, pero los perros no.",
      "respuesta": "can / can't",
      "opciones": [
        "can / can't",
        "can't / can",
        "is / isn't",
        "do / don't"
      ],
      "explicacion": "'Can' expresa habilidad y 'can't' incapacidad."
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Look! She ___ playing soccer now. (Practice 2)",
      "traduccion": "¡Mira! Ella está jugando fútbol ahora.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "am",
        "do"
      ],
      "explicacion": "Con 'She' usamos 'is + verbo-ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Prepositions",
      "pregunta": "The book is ___ the table. (Practice 2)",
      "traduccion": "El libro está sobre la mesa.",
      "respuesta": "on",
      "opciones": [
        "on",
        "in",
        "under",
        "at"
      ],
      "explicacion": "'On' indica encima de una superficie."
    },
    {
      "modalidad": "seleccion",
      "tema": "Clothes • Ropa",
      "pregunta": "What do you wear on your feet? (Practice 2)",
      "traduccion": "¿Qué usas en tus pies?",
      "respuesta": "Shoes",
      "opciones": [
        "Shoes",
        "Hat",
        "Shirt",
        "Gloves"
      ],
      "explicacion": "'Shoes' significa zapatos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What can you do very well? (Practice 2)",
      "traduccion": "Responde: ¿Qué sabes hacer muy bien?",
      "respuesta": "I can play soccer and draw.",
      "opciones": [
        "I can play soccer and draw.",
        "I am wearing jeans.",
        "It is sunny today.",
        "They are my shoes."
      ],
      "explicacion": "'I can...' expresa habilidades."
    },
    {
      "modalidad": "seleccion",
      "tema": "Can / Can't",
      "pregunta": "Birds ___ fly, but dogs ___. (Practice 3)",
      "traduccion": "Las aves pueden volar, pero los perros no.",
      "respuesta": "can / can't",
      "opciones": [
        "can / can't",
        "can't / can",
        "is / isn't",
        "do / don't"
      ],
      "explicacion": "'Can' expresa habilidad y 'can't' incapacidad."
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Look! She ___ playing soccer now. (Practice 3)",
      "traduccion": "¡Mira! Ella está jugando fútbol ahora.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "am",
        "do"
      ],
      "explicacion": "Con 'She' usamos 'is + verbo-ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Prepositions",
      "pregunta": "The book is ___ the table. (Practice 3)",
      "traduccion": "El libro está sobre la mesa.",
      "respuesta": "on",
      "opciones": [
        "on",
        "in",
        "under",
        "at"
      ],
      "explicacion": "'On' indica encima de una superficie."
    },
    {
      "modalidad": "seleccion",
      "tema": "Clothes • Ropa",
      "pregunta": "What do you wear on your feet? (Practice 3)",
      "traduccion": "¿Qué usas en tus pies?",
      "respuesta": "Shoes",
      "opciones": [
        "Shoes",
        "Hat",
        "Shirt",
        "Gloves"
      ],
      "explicacion": "'Shoes' significa zapatos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What can you do very well? (Practice 3)",
      "traduccion": "Responde: ¿Qué sabes hacer muy bien?",
      "respuesta": "I can play soccer and draw.",
      "opciones": [
        "I can play soccer and draw.",
        "I am wearing jeans.",
        "It is sunny today.",
        "They are my shoes."
      ],
      "explicacion": "'I can...' expresa habilidades."
    },
    {
      "modalidad": "seleccion",
      "tema": "Can / Can't",
      "pregunta": "Birds ___ fly, but dogs ___. (Practice 4)",
      "traduccion": "Las aves pueden volar, pero los perros no.",
      "respuesta": "can / can't",
      "opciones": [
        "can / can't",
        "can't / can",
        "is / isn't",
        "do / don't"
      ],
      "explicacion": "'Can' expresa habilidad y 'can't' incapacidad."
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Look! She ___ playing soccer now. (Practice 4)",
      "traduccion": "¡Mira! Ella está jugando fútbol ahora.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "am",
        "do"
      ],
      "explicacion": "Con 'She' usamos 'is + verbo-ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Prepositions",
      "pregunta": "The book is ___ the table. (Practice 4)",
      "traduccion": "El libro está sobre la mesa.",
      "respuesta": "on",
      "opciones": [
        "on",
        "in",
        "under",
        "at"
      ],
      "explicacion": "'On' indica encima de una superficie."
    },
    {
      "modalidad": "seleccion",
      "tema": "Clothes • Ropa",
      "pregunta": "What do you wear on your feet? (Practice 4)",
      "traduccion": "¿Qué usas en tus pies?",
      "respuesta": "Shoes",
      "opciones": [
        "Shoes",
        "Hat",
        "Shirt",
        "Gloves"
      ],
      "explicacion": "'Shoes' significa zapatos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What can you do very well? (Practice 4)",
      "traduccion": "Responde: ¿Qué sabes hacer muy bien?",
      "respuesta": "I can play soccer and draw.",
      "opciones": [
        "I can play soccer and draw.",
        "I am wearing jeans.",
        "It is sunny today.",
        "They are my shoes."
      ],
      "explicacion": "'I can...' expresa habilidades."
    },
    {
      "modalidad": "seleccion",
      "tema": "Can / Can't",
      "pregunta": "Birds ___ fly, but dogs ___. (Practice 5)",
      "traduccion": "Las aves pueden volar, pero los perros no.",
      "respuesta": "can / can't",
      "opciones": [
        "can / can't",
        "can't / can",
        "is / isn't",
        "do / don't"
      ],
      "explicacion": "'Can' expresa habilidad y 'can't' incapacidad."
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Look! She ___ playing soccer now. (Practice 5)",
      "traduccion": "¡Mira! Ella está jugando fútbol ahora.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "am",
        "do"
      ],
      "explicacion": "Con 'She' usamos 'is + verbo-ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Prepositions",
      "pregunta": "The book is ___ the table. (Practice 5)",
      "traduccion": "El libro está sobre la mesa.",
      "respuesta": "on",
      "opciones": [
        "on",
        "in",
        "under",
        "at"
      ],
      "explicacion": "'On' indica encima de una superficie."
    },
    {
      "modalidad": "seleccion",
      "tema": "Clothes • Ropa",
      "pregunta": "What do you wear on your feet? (Practice 5)",
      "traduccion": "¿Qué usas en tus pies?",
      "respuesta": "Shoes",
      "opciones": [
        "Shoes",
        "Hat",
        "Shirt",
        "Gloves"
      ],
      "explicacion": "'Shoes' significa zapatos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What can you do very well? (Practice 5)",
      "traduccion": "Responde: ¿Qué sabes hacer muy bien?",
      "respuesta": "I can play soccer and draw.",
      "opciones": [
        "I can play soccer and draw.",
        "I am wearing jeans.",
        "It is sunny today.",
        "They are my shoes."
      ],
      "explicacion": "'I can...' expresa habilidades."
    },
    {
      "modalidad": "seleccion",
      "tema": "Can / Can't",
      "pregunta": "Birds ___ fly, but dogs ___. (Practice 6)",
      "traduccion": "Las aves pueden volar, pero los perros no.",
      "respuesta": "can / can't",
      "opciones": [
        "can / can't",
        "can't / can",
        "is / isn't",
        "do / don't"
      ],
      "explicacion": "'Can' expresa habilidad y 'can't' incapacidad."
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Look! She ___ playing soccer now. (Practice 6)",
      "traduccion": "¡Mira! Ella está jugando fútbol ahora.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "am",
        "do"
      ],
      "explicacion": "Con 'She' usamos 'is + verbo-ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Prepositions",
      "pregunta": "The book is ___ the table. (Practice 6)",
      "traduccion": "El libro está sobre la mesa.",
      "respuesta": "on",
      "opciones": [
        "on",
        "in",
        "under",
        "at"
      ],
      "explicacion": "'On' indica encima de una superficie."
    },
    {
      "modalidad": "seleccion",
      "tema": "Clothes • Ropa",
      "pregunta": "What do you wear on your feet? (Practice 6)",
      "traduccion": "¿Qué usas en tus pies?",
      "respuesta": "Shoes",
      "opciones": [
        "Shoes",
        "Hat",
        "Shirt",
        "Gloves"
      ],
      "explicacion": "'Shoes' significa zapatos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What can you do very well? (Practice 6)",
      "traduccion": "Responde: ¿Qué sabes hacer muy bien?",
      "respuesta": "I can play soccer and draw.",
      "opciones": [
        "I can play soccer and draw.",
        "I am wearing jeans.",
        "It is sunny today.",
        "They are my shoes."
      ],
      "explicacion": "'I can...' expresa habilidades."
    },
    {
      "modalidad": "seleccion",
      "tema": "Can / Can't",
      "pregunta": "Birds ___ fly, but dogs ___. (Practice 7)",
      "traduccion": "Las aves pueden volar, pero los perros no.",
      "respuesta": "can / can't",
      "opciones": [
        "can / can't",
        "can't / can",
        "is / isn't",
        "do / don't"
      ],
      "explicacion": "'Can' expresa habilidad y 'can't' incapacidad."
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Look! She ___ playing soccer now. (Practice 7)",
      "traduccion": "¡Mira! Ella está jugando fútbol ahora.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "am",
        "do"
      ],
      "explicacion": "Con 'She' usamos 'is + verbo-ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Prepositions",
      "pregunta": "The book is ___ the table. (Practice 7)",
      "traduccion": "El libro está sobre la mesa.",
      "respuesta": "on",
      "opciones": [
        "on",
        "in",
        "under",
        "at"
      ],
      "explicacion": "'On' indica encima de una superficie."
    },
    {
      "modalidad": "seleccion",
      "tema": "Clothes • Ropa",
      "pregunta": "What do you wear on your feet? (Practice 7)",
      "traduccion": "¿Qué usas en tus pies?",
      "respuesta": "Shoes",
      "opciones": [
        "Shoes",
        "Hat",
        "Shirt",
        "Gloves"
      ],
      "explicacion": "'Shoes' significa zapatos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What can you do very well? (Practice 7)",
      "traduccion": "Responde: ¿Qué sabes hacer muy bien?",
      "respuesta": "I can play soccer and draw.",
      "opciones": [
        "I can play soccer and draw.",
        "I am wearing jeans.",
        "It is sunny today.",
        "They are my shoes."
      ],
      "explicacion": "'I can...' expresa habilidades."
    },
    {
      "modalidad": "seleccion",
      "tema": "Can / Can't",
      "pregunta": "Birds ___ fly, but dogs ___. (Practice 8)",
      "traduccion": "Las aves pueden volar, pero los perros no.",
      "respuesta": "can / can't",
      "opciones": [
        "can / can't",
        "can't / can",
        "is / isn't",
        "do / don't"
      ],
      "explicacion": "'Can' expresa habilidad y 'can't' incapacidad."
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Look! She ___ playing soccer now. (Practice 8)",
      "traduccion": "¡Mira! Ella está jugando fútbol ahora.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "am",
        "do"
      ],
      "explicacion": "Con 'She' usamos 'is + verbo-ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Prepositions",
      "pregunta": "The book is ___ the table. (Practice 8)",
      "traduccion": "El libro está sobre la mesa.",
      "respuesta": "on",
      "opciones": [
        "on",
        "in",
        "under",
        "at"
      ],
      "explicacion": "'On' indica encima de una superficie."
    },
    {
      "modalidad": "seleccion",
      "tema": "Clothes • Ropa",
      "pregunta": "What do you wear on your feet? (Practice 8)",
      "traduccion": "¿Qué usas en tus pies?",
      "respuesta": "Shoes",
      "opciones": [
        "Shoes",
        "Hat",
        "Shirt",
        "Gloves"
      ],
      "explicacion": "'Shoes' significa zapatos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What can you do very well? (Practice 8)",
      "traduccion": "Responde: ¿Qué sabes hacer muy bien?",
      "respuesta": "I can play soccer and draw.",
      "opciones": [
        "I can play soccer and draw.",
        "I am wearing jeans.",
        "It is sunny today.",
        "They are my shoes."
      ],
      "explicacion": "'I can...' expresa habilidades."
    },
    {
      "modalidad": "seleccion",
      "tema": "Can / Can't",
      "pregunta": "Birds ___ fly, but dogs ___. (Practice 9)",
      "traduccion": "Las aves pueden volar, pero los perros no.",
      "respuesta": "can / can't",
      "opciones": [
        "can / can't",
        "can't / can",
        "is / isn't",
        "do / don't"
      ],
      "explicacion": "'Can' expresa habilidad y 'can't' incapacidad."
    },
    {
      "modalidad": "completar",
      "tema": "Present Continuous",
      "pregunta": "Look! She ___ playing soccer now. (Practice 9)",
      "traduccion": "¡Mira! Ella está jugando fútbol ahora.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "am",
        "do"
      ],
      "explicacion": "Con 'She' usamos 'is + verbo-ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Prepositions",
      "pregunta": "The book is ___ the table. (Practice 9)",
      "traduccion": "El libro está sobre la mesa.",
      "respuesta": "on",
      "opciones": [
        "on",
        "in",
        "under",
        "at"
      ],
      "explicacion": "'On' indica encima de una superficie."
    },
    {
      "modalidad": "seleccion",
      "tema": "Clothes • Ropa",
      "pregunta": "What do you wear on your feet? (Practice 9)",
      "traduccion": "¿Qué usas en tus pies?",
      "respuesta": "Shoes",
      "opciones": [
        "Shoes",
        "Hat",
        "Shirt",
        "Gloves"
      ],
      "explicacion": "'Shoes' significa zapatos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What can you do very well? (Practice 9)",
      "traduccion": "Responde: ¿Qué sabes hacer muy bien?",
      "respuesta": "I can play soccer and draw.",
      "opciones": [
        "I can play soccer and draw.",
        "I am wearing jeans.",
        "It is sunny today.",
        "They are my shoes."
      ],
      "explicacion": "'I can...' expresa habilidades."
    }
  ],
  "5.º Grado": [
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning.",
      "traduccion": "Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "is walk"
      ],
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "He ___ like broccoli.",
      "traduccion": "A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ],
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Frequency",
      "pregunta": "I ___ brush my teeth every day (100%).",
      "traduccion": "Siempre me cepillo los dientes (100%).",
      "respuesta": "always",
      "opciones": [
        "always",
        "never",
        "sometimes",
        "rarely"
      ],
      "explicacion": "'Always' significa siempre."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What is your morning routine?",
      "traduccion": "Responde: ¿Cuál es tu rutina de la mañana?",
      "respuesta": "I wake up at six and have breakfast.",
      "opciones": [
        "I wake up at six and have breakfast.",
        "I am sleeping now.",
        "She went yesterday.",
        "There are two books."
      ],
      "explicacion": "Las rutinas usan Presente Simple."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning.",
      "traduccion": "Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "is walk"
      ],
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "He ___ like broccoli.",
      "traduccion": "A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ],
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Frequency",
      "pregunta": "I ___ brush my teeth every day (100%).",
      "traduccion": "Siempre me cepillo los dientes (100%).",
      "respuesta": "always",
      "opciones": [
        "always",
        "never",
        "sometimes",
        "rarely"
      ],
      "explicacion": "'Always' significa siempre."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What is your morning routine?",
      "traduccion": "Responde: ¿Cuál es tu rutina de la mañana?",
      "respuesta": "I wake up at six and have breakfast.",
      "opciones": [
        "I wake up at six and have breakfast.",
        "I am sleeping now.",
        "She went yesterday.",
        "There are two books."
      ],
      "explicacion": "Las rutinas usan Presente Simple."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning. (Practice 2)",
      "traduccion": "Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "is walk"
      ],
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "He ___ like broccoli. (Practice 2)",
      "traduccion": "A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ],
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Frequency",
      "pregunta": "I ___ brush my teeth every day (100%). (Practice 2)",
      "traduccion": "Siempre me cepillo los dientes (100%).",
      "respuesta": "always",
      "opciones": [
        "always",
        "never",
        "sometimes",
        "rarely"
      ],
      "explicacion": "'Always' significa siempre."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What is your morning routine? (Practice 2)",
      "traduccion": "Responde: ¿Cuál es tu rutina de la mañana?",
      "respuesta": "I wake up at six and have breakfast.",
      "opciones": [
        "I wake up at six and have breakfast.",
        "I am sleeping now.",
        "She went yesterday.",
        "There are two books."
      ],
      "explicacion": "Las rutinas usan Presente Simple."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning. (Practice 3)",
      "traduccion": "Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "is walk"
      ],
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "He ___ like broccoli. (Practice 3)",
      "traduccion": "A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ],
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Frequency",
      "pregunta": "I ___ brush my teeth every day (100%). (Practice 3)",
      "traduccion": "Siempre me cepillo los dientes (100%).",
      "respuesta": "always",
      "opciones": [
        "always",
        "never",
        "sometimes",
        "rarely"
      ],
      "explicacion": "'Always' significa siempre."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What is your morning routine? (Practice 3)",
      "traduccion": "Responde: ¿Cuál es tu rutina de la mañana?",
      "respuesta": "I wake up at six and have breakfast.",
      "opciones": [
        "I wake up at six and have breakfast.",
        "I am sleeping now.",
        "She went yesterday.",
        "There are two books."
      ],
      "explicacion": "Las rutinas usan Presente Simple."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning. (Practice 4)",
      "traduccion": "Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "is walk"
      ],
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "He ___ like broccoli. (Practice 4)",
      "traduccion": "A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ],
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Frequency",
      "pregunta": "I ___ brush my teeth every day (100%). (Practice 4)",
      "traduccion": "Siempre me cepillo los dientes (100%).",
      "respuesta": "always",
      "opciones": [
        "always",
        "never",
        "sometimes",
        "rarely"
      ],
      "explicacion": "'Always' significa siempre."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What is your morning routine? (Practice 4)",
      "traduccion": "Responde: ¿Cuál es tu rutina de la mañana?",
      "respuesta": "I wake up at six and have breakfast.",
      "opciones": [
        "I wake up at six and have breakfast.",
        "I am sleeping now.",
        "She went yesterday.",
        "There are two books."
      ],
      "explicacion": "Las rutinas usan Presente Simple."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning. (Practice 5)",
      "traduccion": "Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "is walk"
      ],
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "He ___ like broccoli. (Practice 5)",
      "traduccion": "A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ],
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Frequency",
      "pregunta": "I ___ brush my teeth every day (100%). (Practice 5)",
      "traduccion": "Siempre me cepillo los dientes (100%).",
      "respuesta": "always",
      "opciones": [
        "always",
        "never",
        "sometimes",
        "rarely"
      ],
      "explicacion": "'Always' significa siempre."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What is your morning routine? (Practice 5)",
      "traduccion": "Responde: ¿Cuál es tu rutina de la mañana?",
      "respuesta": "I wake up at six and have breakfast.",
      "opciones": [
        "I wake up at six and have breakfast.",
        "I am sleeping now.",
        "She went yesterday.",
        "There are two books."
      ],
      "explicacion": "Las rutinas usan Presente Simple."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning. (Practice 6)",
      "traduccion": "Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "is walk"
      ],
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "He ___ like broccoli. (Practice 6)",
      "traduccion": "A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ],
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Frequency",
      "pregunta": "I ___ brush my teeth every day (100%). (Practice 6)",
      "traduccion": "Siempre me cepillo los dientes (100%).",
      "respuesta": "always",
      "opciones": [
        "always",
        "never",
        "sometimes",
        "rarely"
      ],
      "explicacion": "'Always' significa siempre."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What is your morning routine? (Practice 6)",
      "traduccion": "Responde: ¿Cuál es tu rutina de la mañana?",
      "respuesta": "I wake up at six and have breakfast.",
      "opciones": [
        "I wake up at six and have breakfast.",
        "I am sleeping now.",
        "She went yesterday.",
        "There are two books."
      ],
      "explicacion": "Las rutinas usan Presente Simple."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning. (Practice 7)",
      "traduccion": "Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "is walk"
      ],
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "He ___ like broccoli. (Practice 7)",
      "traduccion": "A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ],
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Frequency",
      "pregunta": "I ___ brush my teeth every day (100%). (Practice 7)",
      "traduccion": "Siempre me cepillo los dientes (100%).",
      "respuesta": "always",
      "opciones": [
        "always",
        "never",
        "sometimes",
        "rarely"
      ],
      "explicacion": "'Always' significa siempre."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What is your morning routine? (Practice 7)",
      "traduccion": "Responde: ¿Cuál es tu rutina de la mañana?",
      "respuesta": "I wake up at six and have breakfast.",
      "opciones": [
        "I wake up at six and have breakfast.",
        "I am sleeping now.",
        "She went yesterday.",
        "There are two books."
      ],
      "explicacion": "Las rutinas usan Presente Simple."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning. (Practice 8)",
      "traduccion": "Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "is walk"
      ],
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "He ___ like broccoli. (Practice 8)",
      "traduccion": "A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ],
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Frequency",
      "pregunta": "I ___ brush my teeth every day (100%). (Practice 8)",
      "traduccion": "Siempre me cepillo los dientes (100%).",
      "respuesta": "always",
      "opciones": [
        "always",
        "never",
        "sometimes",
        "rarely"
      ],
      "explicacion": "'Always' significa siempre."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What is your morning routine? (Practice 8)",
      "traduccion": "Responde: ¿Cuál es tu rutina de la mañana?",
      "respuesta": "I wake up at six and have breakfast.",
      "opciones": [
        "I wake up at six and have breakfast.",
        "I am sleeping now.",
        "She went yesterday.",
        "There are two books."
      ],
      "explicacion": "Las rutinas usan Presente Simple."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning. (Practice 9)",
      "traduccion": "Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "is walk"
      ],
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "He ___ like broccoli. (Practice 9)",
      "traduccion": "A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ],
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Frequency",
      "pregunta": "I ___ brush my teeth every day (100%). (Practice 9)",
      "traduccion": "Siempre me cepillo los dientes (100%).",
      "respuesta": "always",
      "opciones": [
        "always",
        "never",
        "sometimes",
        "rarely"
      ],
      "explicacion": "'Always' significa siempre."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What is your morning routine? (Practice 9)",
      "traduccion": "Responde: ¿Cuál es tu rutina de la mañana?",
      "respuesta": "I wake up at six and have breakfast.",
      "opciones": [
        "I wake up at six and have breakfast.",
        "I am sleeping now.",
        "She went yesterday.",
        "There are two books."
      ],
      "explicacion": "Las rutinas usan Presente Simple."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning. (Practice 10)",
      "traduccion": "Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "is walk"
      ],
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "He ___ like broccoli. (Practice 10)",
      "traduccion": "A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ],
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Frequency",
      "pregunta": "I ___ brush my teeth every day (100%). (Practice 10)",
      "traduccion": "Siempre me cepillo los dientes (100%).",
      "respuesta": "always",
      "opciones": [
        "always",
        "never",
        "sometimes",
        "rarely"
      ],
      "explicacion": "'Always' significa siempre."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What is your morning routine? (Practice 10)",
      "traduccion": "Responde: ¿Cuál es tu rutina de la mañana?",
      "respuesta": "I wake up at six and have breakfast.",
      "opciones": [
        "I wake up at six and have breakfast.",
        "I am sleeping now.",
        "She went yesterday.",
        "There are two books."
      ],
      "explicacion": "Las rutinas usan Presente Simple."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning. (Practice 11)",
      "traduccion": "Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "is walk"
      ],
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "He ___ like broccoli. (Practice 11)",
      "traduccion": "A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ],
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Frequency",
      "pregunta": "I ___ brush my teeth every day (100%). (Practice 11)",
      "traduccion": "Siempre me cepillo los dientes (100%).",
      "respuesta": "always",
      "opciones": [
        "always",
        "never",
        "sometimes",
        "rarely"
      ],
      "explicacion": "'Always' significa siempre."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What is your morning routine? (Practice 11)",
      "traduccion": "Responde: ¿Cuál es tu rutina de la mañana?",
      "respuesta": "I wake up at six and have breakfast.",
      "opciones": [
        "I wake up at six and have breakfast.",
        "I am sleeping now.",
        "She went yesterday.",
        "There are two books."
      ],
      "explicacion": "Las rutinas usan Presente Simple."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple",
      "pregunta": "She ___ to school every morning. (Practice 12)",
      "traduccion": "Ella camina a la escuela cada mañana.",
      "respuesta": "walks",
      "opciones": [
        "walks",
        "walk",
        "walking",
        "is walk"
      ],
      "explicacion": "En tercera persona singular ('She') agregamos -s al verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Simple Negative",
      "pregunta": "He ___ like broccoli. (Practice 12)",
      "traduccion": "A él no le gusta el brócoli.",
      "respuesta": "doesn't",
      "opciones": [
        "doesn't",
        "don't",
        "isn't",
        "aren't"
      ],
      "explicacion": "Para negar con 'He/She/It' usamos 'doesn't'."
    }
  ],
  "6.º Grado": [
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse.",
      "traduccion": "Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ],
      "explicacion": "Adjetivos cortos CVC duplican consonante + -er: 'bigger'."
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "How ___ water do you drink a day?",
      "traduccion": "¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "opciones": [
        "much",
        "many",
        "any",
        "few"
      ],
      "explicacion": "'Water' es incontable, usamos 'How much'."
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Yesterday I ___ at the library.",
      "traduccion": "Ayer estuve en la biblioteca.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "is"
      ],
      "explicacion": "El pasado de 'am' para 'I' es 'was'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: Where were you yesterday?",
      "traduccion": "Responde: ¿Dónde estuviste ayer?",
      "respuesta": "I was at home doing my homework.",
      "opciones": [
        "I was at home doing my homework.",
        "I am at school now.",
        "We will go tomorrow.",
        "She has a cat."
      ],
      "explicacion": "'I was...' indica ubicación en el pasado."
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse.",
      "traduccion": "Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ],
      "explicacion": "Adjetivos cortos CVC duplican consonante + -er: 'bigger'."
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "How ___ water do you drink a day?",
      "traduccion": "¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "opciones": [
        "much",
        "many",
        "any",
        "few"
      ],
      "explicacion": "'Water' es incontable, usamos 'How much'."
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Yesterday I ___ at the library.",
      "traduccion": "Ayer estuve en la biblioteca.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "is"
      ],
      "explicacion": "El pasado de 'am' para 'I' es 'was'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: Where were you yesterday?",
      "traduccion": "Responde: ¿Dónde estuviste ayer?",
      "respuesta": "I was at home doing my homework.",
      "opciones": [
        "I was at home doing my homework.",
        "I am at school now.",
        "We will go tomorrow.",
        "She has a cat."
      ],
      "explicacion": "'I was...' indica ubicación en el pasado."
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse. (Practice 2)",
      "traduccion": "Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ],
      "explicacion": "Adjetivos cortos CVC duplican consonante + -er: 'bigger'."
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "How ___ water do you drink a day? (Practice 2)",
      "traduccion": "¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "opciones": [
        "much",
        "many",
        "any",
        "few"
      ],
      "explicacion": "'Water' es incontable, usamos 'How much'."
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Yesterday I ___ at the library. (Practice 2)",
      "traduccion": "Ayer estuve en la biblioteca.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "is"
      ],
      "explicacion": "El pasado de 'am' para 'I' es 'was'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: Where were you yesterday? (Practice 2)",
      "traduccion": "Responde: ¿Dónde estuviste ayer?",
      "respuesta": "I was at home doing my homework.",
      "opciones": [
        "I was at home doing my homework.",
        "I am at school now.",
        "We will go tomorrow.",
        "She has a cat."
      ],
      "explicacion": "'I was...' indica ubicación en el pasado."
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse. (Practice 3)",
      "traduccion": "Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ],
      "explicacion": "Adjetivos cortos CVC duplican consonante + -er: 'bigger'."
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "How ___ water do you drink a day? (Practice 3)",
      "traduccion": "¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "opciones": [
        "much",
        "many",
        "any",
        "few"
      ],
      "explicacion": "'Water' es incontable, usamos 'How much'."
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Yesterday I ___ at the library. (Practice 3)",
      "traduccion": "Ayer estuve en la biblioteca.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "is"
      ],
      "explicacion": "El pasado de 'am' para 'I' es 'was'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: Where were you yesterday? (Practice 3)",
      "traduccion": "Responde: ¿Dónde estuviste ayer?",
      "respuesta": "I was at home doing my homework.",
      "opciones": [
        "I was at home doing my homework.",
        "I am at school now.",
        "We will go tomorrow.",
        "She has a cat."
      ],
      "explicacion": "'I was...' indica ubicación en el pasado."
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse. (Practice 4)",
      "traduccion": "Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ],
      "explicacion": "Adjetivos cortos CVC duplican consonante + -er: 'bigger'."
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "How ___ water do you drink a day? (Practice 4)",
      "traduccion": "¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "opciones": [
        "much",
        "many",
        "any",
        "few"
      ],
      "explicacion": "'Water' es incontable, usamos 'How much'."
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Yesterday I ___ at the library. (Practice 4)",
      "traduccion": "Ayer estuve en la biblioteca.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "is"
      ],
      "explicacion": "El pasado de 'am' para 'I' es 'was'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: Where were you yesterday? (Practice 4)",
      "traduccion": "Responde: ¿Dónde estuviste ayer?",
      "respuesta": "I was at home doing my homework.",
      "opciones": [
        "I was at home doing my homework.",
        "I am at school now.",
        "We will go tomorrow.",
        "She has a cat."
      ],
      "explicacion": "'I was...' indica ubicación en el pasado."
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse. (Practice 5)",
      "traduccion": "Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ],
      "explicacion": "Adjetivos cortos CVC duplican consonante + -er: 'bigger'."
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "How ___ water do you drink a day? (Practice 5)",
      "traduccion": "¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "opciones": [
        "much",
        "many",
        "any",
        "few"
      ],
      "explicacion": "'Water' es incontable, usamos 'How much'."
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Yesterday I ___ at the library. (Practice 5)",
      "traduccion": "Ayer estuve en la biblioteca.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "is"
      ],
      "explicacion": "El pasado de 'am' para 'I' es 'was'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: Where were you yesterday? (Practice 5)",
      "traduccion": "Responde: ¿Dónde estuviste ayer?",
      "respuesta": "I was at home doing my homework.",
      "opciones": [
        "I was at home doing my homework.",
        "I am at school now.",
        "We will go tomorrow.",
        "She has a cat."
      ],
      "explicacion": "'I was...' indica ubicación en el pasado."
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse. (Practice 6)",
      "traduccion": "Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ],
      "explicacion": "Adjetivos cortos CVC duplican consonante + -er: 'bigger'."
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "How ___ water do you drink a day? (Practice 6)",
      "traduccion": "¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "opciones": [
        "much",
        "many",
        "any",
        "few"
      ],
      "explicacion": "'Water' es incontable, usamos 'How much'."
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Yesterday I ___ at the library. (Practice 6)",
      "traduccion": "Ayer estuve en la biblioteca.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "is"
      ],
      "explicacion": "El pasado de 'am' para 'I' es 'was'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: Where were you yesterday? (Practice 6)",
      "traduccion": "Responde: ¿Dónde estuviste ayer?",
      "respuesta": "I was at home doing my homework.",
      "opciones": [
        "I was at home doing my homework.",
        "I am at school now.",
        "We will go tomorrow.",
        "She has a cat."
      ],
      "explicacion": "'I was...' indica ubicación en el pasado."
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse. (Practice 7)",
      "traduccion": "Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ],
      "explicacion": "Adjetivos cortos CVC duplican consonante + -er: 'bigger'."
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "How ___ water do you drink a day? (Practice 7)",
      "traduccion": "¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "opciones": [
        "much",
        "many",
        "any",
        "few"
      ],
      "explicacion": "'Water' es incontable, usamos 'How much'."
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Yesterday I ___ at the library. (Practice 7)",
      "traduccion": "Ayer estuve en la biblioteca.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "is"
      ],
      "explicacion": "El pasado de 'am' para 'I' es 'was'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: Where were you yesterday? (Practice 7)",
      "traduccion": "Responde: ¿Dónde estuviste ayer?",
      "respuesta": "I was at home doing my homework.",
      "opciones": [
        "I was at home doing my homework.",
        "I am at school now.",
        "We will go tomorrow.",
        "She has a cat."
      ],
      "explicacion": "'I was...' indica ubicación en el pasado."
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse. (Practice 8)",
      "traduccion": "Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ],
      "explicacion": "Adjetivos cortos CVC duplican consonante + -er: 'bigger'."
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "How ___ water do you drink a day? (Practice 8)",
      "traduccion": "¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "opciones": [
        "much",
        "many",
        "any",
        "few"
      ],
      "explicacion": "'Water' es incontable, usamos 'How much'."
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Yesterday I ___ at the library. (Practice 8)",
      "traduccion": "Ayer estuve en la biblioteca.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "is"
      ],
      "explicacion": "El pasado de 'am' para 'I' es 'was'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: Where were you yesterday? (Practice 8)",
      "traduccion": "Responde: ¿Dónde estuviste ayer?",
      "respuesta": "I was at home doing my homework.",
      "opciones": [
        "I was at home doing my homework.",
        "I am at school now.",
        "We will go tomorrow.",
        "She has a cat."
      ],
      "explicacion": "'I was...' indica ubicación en el pasado."
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse. (Practice 9)",
      "traduccion": "Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ],
      "explicacion": "Adjetivos cortos CVC duplican consonante + -er: 'bigger'."
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "How ___ water do you drink a day? (Practice 9)",
      "traduccion": "¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "opciones": [
        "much",
        "many",
        "any",
        "few"
      ],
      "explicacion": "'Water' es incontable, usamos 'How much'."
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Yesterday I ___ at the library. (Practice 9)",
      "traduccion": "Ayer estuve en la biblioteca.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "is"
      ],
      "explicacion": "El pasado de 'am' para 'I' es 'was'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: Where were you yesterday? (Practice 9)",
      "traduccion": "Responde: ¿Dónde estuviste ayer?",
      "respuesta": "I was at home doing my homework.",
      "opciones": [
        "I was at home doing my homework.",
        "I am at school now.",
        "We will go tomorrow.",
        "She has a cat."
      ],
      "explicacion": "'I was...' indica ubicación en el pasado."
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse. (Practice 10)",
      "traduccion": "Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ],
      "explicacion": "Adjetivos cortos CVC duplican consonante + -er: 'bigger'."
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "How ___ water do you drink a day? (Practice 10)",
      "traduccion": "¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "opciones": [
        "much",
        "many",
        "any",
        "few"
      ],
      "explicacion": "'Water' es incontable, usamos 'How much'."
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Yesterday I ___ at the library. (Practice 10)",
      "traduccion": "Ayer estuve en la biblioteca.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "is"
      ],
      "explicacion": "El pasado de 'am' para 'I' es 'was'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: Where were you yesterday? (Practice 10)",
      "traduccion": "Responde: ¿Dónde estuviste ayer?",
      "respuesta": "I was at home doing my homework.",
      "opciones": [
        "I was at home doing my homework.",
        "I am at school now.",
        "We will go tomorrow.",
        "She has a cat."
      ],
      "explicacion": "'I was...' indica ubicación en el pasado."
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse. (Practice 11)",
      "traduccion": "Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ],
      "explicacion": "Adjetivos cortos CVC duplican consonante + -er: 'bigger'."
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "How ___ water do you drink a day? (Practice 11)",
      "traduccion": "¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "opciones": [
        "much",
        "many",
        "any",
        "few"
      ],
      "explicacion": "'Water' es incontable, usamos 'How much'."
    },
    {
      "modalidad": "completar",
      "tema": "Past of To Be",
      "pregunta": "Yesterday I ___ at the library. (Practice 11)",
      "traduccion": "Ayer estuve en la biblioteca.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "is"
      ],
      "explicacion": "El pasado de 'am' para 'I' es 'was'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: Where were you yesterday? (Practice 11)",
      "traduccion": "Responde: ¿Dónde estuviste ayer?",
      "respuesta": "I was at home doing my homework.",
      "opciones": [
        "I was at home doing my homework.",
        "I am at school now.",
        "We will go tomorrow.",
        "She has a cat."
      ],
      "explicacion": "'I was...' indica ubicación en el pasado."
    },
    {
      "modalidad": "completar",
      "tema": "Comparatives",
      "pregunta": "An elephant is ___ than a mouse. (Practice 12)",
      "traduccion": "Un elefante es más grande que un ratón.",
      "respuesta": "bigger",
      "opciones": [
        "bigger",
        "big",
        "biggest",
        "more big"
      ],
      "explicacion": "Adjetivos cortos CVC duplican consonante + -er: 'bigger'."
    },
    {
      "modalidad": "completar",
      "tema": "Quantifiers",
      "pregunta": "How ___ water do you drink a day? (Practice 12)",
      "traduccion": "¿Cuánta agua bebes al día?",
      "respuesta": "much",
      "opciones": [
        "much",
        "many",
        "any",
        "few"
      ],
      "explicacion": "'Water' es incontable, usamos 'How much'."
    }
  ],
  "7.º Grado": [
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "She ___ for the English test last night.",
      "traduccion": "Ella estudió para el examen anoche.",
      "respuesta": "studied",
      "opciones": [
        "studied",
        "study",
        "studies",
        "studying"
      ],
      "explicacion": "Consonante + y cambia a '-ied': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world.",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ],
      "explicacion": "Superlativo corto: 'the + adjetivo-est'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Advice",
      "pregunta": "You have a toothache. You ___ see a dentist.",
      "traduccion": "Tienes dolor de muela. Deberías ver a un dentista.",
      "respuesta": "should",
      "opciones": [
        "should",
        "shouldn't",
        "mustn't",
        "can't"
      ],
      "explicacion": "'Should' se usa para dar consejos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What did you do last weekend?",
      "traduccion": "Responde: ¿Qué hiciste el fin de semana pasado?",
      "respuesta": "I visited my grandparents and played soccer.",
      "opciones": [
        "I visited my grandparents and played soccer.",
        "I visit them tomorrow.",
        "She is playing now.",
        "You should rest."
      ],
      "explicacion": "Los verbos regulares en pasado terminan en '-ed'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "She ___ for the English test last night.",
      "traduccion": "Ella estudió para el examen anoche.",
      "respuesta": "studied",
      "opciones": [
        "studied",
        "study",
        "studies",
        "studying"
      ],
      "explicacion": "Consonante + y cambia a '-ied': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world.",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ],
      "explicacion": "Superlativo corto: 'the + adjetivo-est'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Advice",
      "pregunta": "You have a toothache. You ___ see a dentist.",
      "traduccion": "Tienes dolor de muela. Deberías ver a un dentista.",
      "respuesta": "should",
      "opciones": [
        "should",
        "shouldn't",
        "mustn't",
        "can't"
      ],
      "explicacion": "'Should' se usa para dar consejos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What did you do last weekend?",
      "traduccion": "Responde: ¿Qué hiciste el fin de semana pasado?",
      "respuesta": "I visited my grandparents and played soccer.",
      "opciones": [
        "I visited my grandparents and played soccer.",
        "I visit them tomorrow.",
        "She is playing now.",
        "You should rest."
      ],
      "explicacion": "Los verbos regulares en pasado terminan en '-ed'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "She ___ for the English test last night. (Practice 2)",
      "traduccion": "Ella estudió para el examen anoche.",
      "respuesta": "studied",
      "opciones": [
        "studied",
        "study",
        "studies",
        "studying"
      ],
      "explicacion": "Consonante + y cambia a '-ied': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world. (Practice 2)",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ],
      "explicacion": "Superlativo corto: 'the + adjetivo-est'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Advice",
      "pregunta": "You have a toothache. You ___ see a dentist. (Practice 2)",
      "traduccion": "Tienes dolor de muela. Deberías ver a un dentista.",
      "respuesta": "should",
      "opciones": [
        "should",
        "shouldn't",
        "mustn't",
        "can't"
      ],
      "explicacion": "'Should' se usa para dar consejos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What did you do last weekend? (Practice 2)",
      "traduccion": "Responde: ¿Qué hiciste el fin de semana pasado?",
      "respuesta": "I visited my grandparents and played soccer.",
      "opciones": [
        "I visited my grandparents and played soccer.",
        "I visit them tomorrow.",
        "She is playing now.",
        "You should rest."
      ],
      "explicacion": "Los verbos regulares en pasado terminan en '-ed'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "She ___ for the English test last night. (Practice 3)",
      "traduccion": "Ella estudió para el examen anoche.",
      "respuesta": "studied",
      "opciones": [
        "studied",
        "study",
        "studies",
        "studying"
      ],
      "explicacion": "Consonante + y cambia a '-ied': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world. (Practice 3)",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ],
      "explicacion": "Superlativo corto: 'the + adjetivo-est'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Advice",
      "pregunta": "You have a toothache. You ___ see a dentist. (Practice 3)",
      "traduccion": "Tienes dolor de muela. Deberías ver a un dentista.",
      "respuesta": "should",
      "opciones": [
        "should",
        "shouldn't",
        "mustn't",
        "can't"
      ],
      "explicacion": "'Should' se usa para dar consejos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What did you do last weekend? (Practice 3)",
      "traduccion": "Responde: ¿Qué hiciste el fin de semana pasado?",
      "respuesta": "I visited my grandparents and played soccer.",
      "opciones": [
        "I visited my grandparents and played soccer.",
        "I visit them tomorrow.",
        "She is playing now.",
        "You should rest."
      ],
      "explicacion": "Los verbos regulares en pasado terminan en '-ed'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "She ___ for the English test last night. (Practice 4)",
      "traduccion": "Ella estudió para el examen anoche.",
      "respuesta": "studied",
      "opciones": [
        "studied",
        "study",
        "studies",
        "studying"
      ],
      "explicacion": "Consonante + y cambia a '-ied': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world. (Practice 4)",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ],
      "explicacion": "Superlativo corto: 'the + adjetivo-est'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Advice",
      "pregunta": "You have a toothache. You ___ see a dentist. (Practice 4)",
      "traduccion": "Tienes dolor de muela. Deberías ver a un dentista.",
      "respuesta": "should",
      "opciones": [
        "should",
        "shouldn't",
        "mustn't",
        "can't"
      ],
      "explicacion": "'Should' se usa para dar consejos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What did you do last weekend? (Practice 4)",
      "traduccion": "Responde: ¿Qué hiciste el fin de semana pasado?",
      "respuesta": "I visited my grandparents and played soccer.",
      "opciones": [
        "I visited my grandparents and played soccer.",
        "I visit them tomorrow.",
        "She is playing now.",
        "You should rest."
      ],
      "explicacion": "Los verbos regulares en pasado terminan en '-ed'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "She ___ for the English test last night. (Practice 5)",
      "traduccion": "Ella estudió para el examen anoche.",
      "respuesta": "studied",
      "opciones": [
        "studied",
        "study",
        "studies",
        "studying"
      ],
      "explicacion": "Consonante + y cambia a '-ied': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world. (Practice 5)",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ],
      "explicacion": "Superlativo corto: 'the + adjetivo-est'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Advice",
      "pregunta": "You have a toothache. You ___ see a dentist. (Practice 5)",
      "traduccion": "Tienes dolor de muela. Deberías ver a un dentista.",
      "respuesta": "should",
      "opciones": [
        "should",
        "shouldn't",
        "mustn't",
        "can't"
      ],
      "explicacion": "'Should' se usa para dar consejos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What did you do last weekend? (Practice 5)",
      "traduccion": "Responde: ¿Qué hiciste el fin de semana pasado?",
      "respuesta": "I visited my grandparents and played soccer.",
      "opciones": [
        "I visited my grandparents and played soccer.",
        "I visit them tomorrow.",
        "She is playing now.",
        "You should rest."
      ],
      "explicacion": "Los verbos regulares en pasado terminan en '-ed'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "She ___ for the English test last night. (Practice 6)",
      "traduccion": "Ella estudió para el examen anoche.",
      "respuesta": "studied",
      "opciones": [
        "studied",
        "study",
        "studies",
        "studying"
      ],
      "explicacion": "Consonante + y cambia a '-ied': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world. (Practice 6)",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ],
      "explicacion": "Superlativo corto: 'the + adjetivo-est'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Advice",
      "pregunta": "You have a toothache. You ___ see a dentist. (Practice 6)",
      "traduccion": "Tienes dolor de muela. Deberías ver a un dentista.",
      "respuesta": "should",
      "opciones": [
        "should",
        "shouldn't",
        "mustn't",
        "can't"
      ],
      "explicacion": "'Should' se usa para dar consejos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What did you do last weekend? (Practice 6)",
      "traduccion": "Responde: ¿Qué hiciste el fin de semana pasado?",
      "respuesta": "I visited my grandparents and played soccer.",
      "opciones": [
        "I visited my grandparents and played soccer.",
        "I visit them tomorrow.",
        "She is playing now.",
        "You should rest."
      ],
      "explicacion": "Los verbos regulares en pasado terminan en '-ed'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "She ___ for the English test last night. (Practice 7)",
      "traduccion": "Ella estudió para el examen anoche.",
      "respuesta": "studied",
      "opciones": [
        "studied",
        "study",
        "studies",
        "studying"
      ],
      "explicacion": "Consonante + y cambia a '-ied': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world. (Practice 7)",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ],
      "explicacion": "Superlativo corto: 'the + adjetivo-est'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Advice",
      "pregunta": "You have a toothache. You ___ see a dentist. (Practice 7)",
      "traduccion": "Tienes dolor de muela. Deberías ver a un dentista.",
      "respuesta": "should",
      "opciones": [
        "should",
        "shouldn't",
        "mustn't",
        "can't"
      ],
      "explicacion": "'Should' se usa para dar consejos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What did you do last weekend? (Practice 7)",
      "traduccion": "Responde: ¿Qué hiciste el fin de semana pasado?",
      "respuesta": "I visited my grandparents and played soccer.",
      "opciones": [
        "I visited my grandparents and played soccer.",
        "I visit them tomorrow.",
        "She is playing now.",
        "You should rest."
      ],
      "explicacion": "Los verbos regulares en pasado terminan en '-ed'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "She ___ for the English test last night. (Practice 8)",
      "traduccion": "Ella estudió para el examen anoche.",
      "respuesta": "studied",
      "opciones": [
        "studied",
        "study",
        "studies",
        "studying"
      ],
      "explicacion": "Consonante + y cambia a '-ied': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world. (Practice 8)",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ],
      "explicacion": "Superlativo corto: 'the + adjetivo-est'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Advice",
      "pregunta": "You have a toothache. You ___ see a dentist. (Practice 8)",
      "traduccion": "Tienes dolor de muela. Deberías ver a un dentista.",
      "respuesta": "should",
      "opciones": [
        "should",
        "shouldn't",
        "mustn't",
        "can't"
      ],
      "explicacion": "'Should' se usa para dar consejos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What did you do last weekend? (Practice 8)",
      "traduccion": "Responde: ¿Qué hiciste el fin de semana pasado?",
      "respuesta": "I visited my grandparents and played soccer.",
      "opciones": [
        "I visited my grandparents and played soccer.",
        "I visit them tomorrow.",
        "She is playing now.",
        "You should rest."
      ],
      "explicacion": "Los verbos regulares en pasado terminan en '-ed'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "She ___ for the English test last night. (Practice 9)",
      "traduccion": "Ella estudió para el examen anoche.",
      "respuesta": "studied",
      "opciones": [
        "studied",
        "study",
        "studies",
        "studying"
      ],
      "explicacion": "Consonante + y cambia a '-ied': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world. (Practice 9)",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ],
      "explicacion": "Superlativo corto: 'the + adjetivo-est'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Advice",
      "pregunta": "You have a toothache. You ___ see a dentist. (Practice 9)",
      "traduccion": "Tienes dolor de muela. Deberías ver a un dentista.",
      "respuesta": "should",
      "opciones": [
        "should",
        "shouldn't",
        "mustn't",
        "can't"
      ],
      "explicacion": "'Should' se usa para dar consejos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What did you do last weekend? (Practice 9)",
      "traduccion": "Responde: ¿Qué hiciste el fin de semana pasado?",
      "respuesta": "I visited my grandparents and played soccer.",
      "opciones": [
        "I visited my grandparents and played soccer.",
        "I visit them tomorrow.",
        "She is playing now.",
        "You should rest."
      ],
      "explicacion": "Los verbos regulares en pasado terminan en '-ed'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "She ___ for the English test last night. (Practice 10)",
      "traduccion": "Ella estudió para el examen anoche.",
      "respuesta": "studied",
      "opciones": [
        "studied",
        "study",
        "studies",
        "studying"
      ],
      "explicacion": "Consonante + y cambia a '-ied': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world. (Practice 10)",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ],
      "explicacion": "Superlativo corto: 'the + adjetivo-est'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Advice",
      "pregunta": "You have a toothache. You ___ see a dentist. (Practice 10)",
      "traduccion": "Tienes dolor de muela. Deberías ver a un dentista.",
      "respuesta": "should",
      "opciones": [
        "should",
        "shouldn't",
        "mustn't",
        "can't"
      ],
      "explicacion": "'Should' se usa para dar consejos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What did you do last weekend? (Practice 10)",
      "traduccion": "Responde: ¿Qué hiciste el fin de semana pasado?",
      "respuesta": "I visited my grandparents and played soccer.",
      "opciones": [
        "I visited my grandparents and played soccer.",
        "I visit them tomorrow.",
        "She is playing now.",
        "You should rest."
      ],
      "explicacion": "Los verbos regulares en pasado terminan en '-ed'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "She ___ for the English test last night. (Practice 11)",
      "traduccion": "Ella estudió para el examen anoche.",
      "respuesta": "studied",
      "opciones": [
        "studied",
        "study",
        "studies",
        "studying"
      ],
      "explicacion": "Consonante + y cambia a '-ied': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world. (Practice 11)",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ],
      "explicacion": "Superlativo corto: 'the + adjetivo-est'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Advice",
      "pregunta": "You have a toothache. You ___ see a dentist. (Practice 11)",
      "traduccion": "Tienes dolor de muela. Deberías ver a un dentista.",
      "respuesta": "should",
      "opciones": [
        "should",
        "shouldn't",
        "mustn't",
        "can't"
      ],
      "explicacion": "'Should' se usa para dar consejos."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What did you do last weekend? (Practice 11)",
      "traduccion": "Responde: ¿Qué hiciste el fin de semana pasado?",
      "respuesta": "I visited my grandparents and played soccer.",
      "opciones": [
        "I visited my grandparents and played soccer.",
        "I visit them tomorrow.",
        "She is playing now.",
        "You should rest."
      ],
      "explicacion": "Los verbos regulares en pasado terminan en '-ed'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Simple",
      "pregunta": "She ___ for the English test last night. (Practice 12)",
      "traduccion": "Ella estudió para el examen anoche.",
      "respuesta": "studied",
      "opciones": [
        "studied",
        "study",
        "studies",
        "studying"
      ],
      "explicacion": "Consonante + y cambia a '-ied': 'studied'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Superlatives",
      "pregunta": "Mount Everest is the ___ mountain in the world. (Practice 12)",
      "traduccion": "El Monte Everest es la montaña más alta del mundo.",
      "respuesta": "highest",
      "opciones": [
        "highest",
        "higher",
        "high",
        "most high"
      ],
      "explicacion": "Superlativo corto: 'the + adjetivo-est'."
    }
  ],
  "8.º Grado": [
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum.",
      "traduccion": "Ayer fui al museo.",
      "respuesta": "went",
      "opciones": [
        "went",
        "go",
        "goed",
        "going"
      ],
      "explicacion": "El pasado irregular de 'go' es 'went'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying.",
      "traduccion": "Ayer a las 8 PM estaba estudiando.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ],
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Adverbs",
      "pregunta": "She speaks English very ___.",
      "traduccion": "Ella habla inglés muy bien.",
      "respuesta": "well",
      "opciones": [
        "well",
        "good",
        "goodly",
        "best"
      ],
      "explicacion": "El adverbio de modo de 'good' es 'well'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What rules do you have at home?",
      "traduccion": "Responde: ¿Qué reglas tienes en casa?",
      "respuesta": "I have to clean my room and do my homework.",
      "opciones": [
        "I have to clean my room and do my homework.",
        "I went to the beach.",
        "It is raining heavily.",
        "She speaks very well."
      ],
      "explicacion": "'Have to' expresa obligaciones."
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum.",
      "traduccion": "Ayer fui al museo.",
      "respuesta": "went",
      "opciones": [
        "went",
        "go",
        "goed",
        "going"
      ],
      "explicacion": "El pasado irregular de 'go' es 'went'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying.",
      "traduccion": "Ayer a las 8 PM estaba estudiando.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ],
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Adverbs",
      "pregunta": "She speaks English very ___.",
      "traduccion": "Ella habla inglés muy bien.",
      "respuesta": "well",
      "opciones": [
        "well",
        "good",
        "goodly",
        "best"
      ],
      "explicacion": "El adverbio de modo de 'good' es 'well'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What rules do you have at home?",
      "traduccion": "Responde: ¿Qué reglas tienes en casa?",
      "respuesta": "I have to clean my room and do my homework.",
      "opciones": [
        "I have to clean my room and do my homework.",
        "I went to the beach.",
        "It is raining heavily.",
        "She speaks very well."
      ],
      "explicacion": "'Have to' expresa obligaciones."
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum. (Practice 2)",
      "traduccion": "Ayer fui al museo.",
      "respuesta": "went",
      "opciones": [
        "went",
        "go",
        "goed",
        "going"
      ],
      "explicacion": "El pasado irregular de 'go' es 'went'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying. (Practice 2)",
      "traduccion": "Ayer a las 8 PM estaba estudiando.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ],
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Adverbs",
      "pregunta": "She speaks English very ___. (Practice 2)",
      "traduccion": "Ella habla inglés muy bien.",
      "respuesta": "well",
      "opciones": [
        "well",
        "good",
        "goodly",
        "best"
      ],
      "explicacion": "El adverbio de modo de 'good' es 'well'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What rules do you have at home? (Practice 2)",
      "traduccion": "Responde: ¿Qué reglas tienes en casa?",
      "respuesta": "I have to clean my room and do my homework.",
      "opciones": [
        "I have to clean my room and do my homework.",
        "I went to the beach.",
        "It is raining heavily.",
        "She speaks very well."
      ],
      "explicacion": "'Have to' expresa obligaciones."
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum. (Practice 3)",
      "traduccion": "Ayer fui al museo.",
      "respuesta": "went",
      "opciones": [
        "went",
        "go",
        "goed",
        "going"
      ],
      "explicacion": "El pasado irregular de 'go' es 'went'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying. (Practice 3)",
      "traduccion": "Ayer a las 8 PM estaba estudiando.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ],
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Adverbs",
      "pregunta": "She speaks English very ___. (Practice 3)",
      "traduccion": "Ella habla inglés muy bien.",
      "respuesta": "well",
      "opciones": [
        "well",
        "good",
        "goodly",
        "best"
      ],
      "explicacion": "El adverbio de modo de 'good' es 'well'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What rules do you have at home? (Practice 3)",
      "traduccion": "Responde: ¿Qué reglas tienes en casa?",
      "respuesta": "I have to clean my room and do my homework.",
      "opciones": [
        "I have to clean my room and do my homework.",
        "I went to the beach.",
        "It is raining heavily.",
        "She speaks very well."
      ],
      "explicacion": "'Have to' expresa obligaciones."
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum. (Practice 4)",
      "traduccion": "Ayer fui al museo.",
      "respuesta": "went",
      "opciones": [
        "went",
        "go",
        "goed",
        "going"
      ],
      "explicacion": "El pasado irregular de 'go' es 'went'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying. (Practice 4)",
      "traduccion": "Ayer a las 8 PM estaba estudiando.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ],
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Adverbs",
      "pregunta": "She speaks English very ___. (Practice 4)",
      "traduccion": "Ella habla inglés muy bien.",
      "respuesta": "well",
      "opciones": [
        "well",
        "good",
        "goodly",
        "best"
      ],
      "explicacion": "El adverbio de modo de 'good' es 'well'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What rules do you have at home? (Practice 4)",
      "traduccion": "Responde: ¿Qué reglas tienes en casa?",
      "respuesta": "I have to clean my room and do my homework.",
      "opciones": [
        "I have to clean my room and do my homework.",
        "I went to the beach.",
        "It is raining heavily.",
        "She speaks very well."
      ],
      "explicacion": "'Have to' expresa obligaciones."
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum. (Practice 5)",
      "traduccion": "Ayer fui al museo.",
      "respuesta": "went",
      "opciones": [
        "went",
        "go",
        "goed",
        "going"
      ],
      "explicacion": "El pasado irregular de 'go' es 'went'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying. (Practice 5)",
      "traduccion": "Ayer a las 8 PM estaba estudiando.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ],
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Adverbs",
      "pregunta": "She speaks English very ___. (Practice 5)",
      "traduccion": "Ella habla inglés muy bien.",
      "respuesta": "well",
      "opciones": [
        "well",
        "good",
        "goodly",
        "best"
      ],
      "explicacion": "El adverbio de modo de 'good' es 'well'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What rules do you have at home? (Practice 5)",
      "traduccion": "Responde: ¿Qué reglas tienes en casa?",
      "respuesta": "I have to clean my room and do my homework.",
      "opciones": [
        "I have to clean my room and do my homework.",
        "I went to the beach.",
        "It is raining heavily.",
        "She speaks very well."
      ],
      "explicacion": "'Have to' expresa obligaciones."
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum. (Practice 6)",
      "traduccion": "Ayer fui al museo.",
      "respuesta": "went",
      "opciones": [
        "went",
        "go",
        "goed",
        "going"
      ],
      "explicacion": "El pasado irregular de 'go' es 'went'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying. (Practice 6)",
      "traduccion": "Ayer a las 8 PM estaba estudiando.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ],
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Adverbs",
      "pregunta": "She speaks English very ___. (Practice 6)",
      "traduccion": "Ella habla inglés muy bien.",
      "respuesta": "well",
      "opciones": [
        "well",
        "good",
        "goodly",
        "best"
      ],
      "explicacion": "El adverbio de modo de 'good' es 'well'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What rules do you have at home? (Practice 6)",
      "traduccion": "Responde: ¿Qué reglas tienes en casa?",
      "respuesta": "I have to clean my room and do my homework.",
      "opciones": [
        "I have to clean my room and do my homework.",
        "I went to the beach.",
        "It is raining heavily.",
        "She speaks very well."
      ],
      "explicacion": "'Have to' expresa obligaciones."
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum. (Practice 7)",
      "traduccion": "Ayer fui al museo.",
      "respuesta": "went",
      "opciones": [
        "went",
        "go",
        "goed",
        "going"
      ],
      "explicacion": "El pasado irregular de 'go' es 'went'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying. (Practice 7)",
      "traduccion": "Ayer a las 8 PM estaba estudiando.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ],
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Adverbs",
      "pregunta": "She speaks English very ___. (Practice 7)",
      "traduccion": "Ella habla inglés muy bien.",
      "respuesta": "well",
      "opciones": [
        "well",
        "good",
        "goodly",
        "best"
      ],
      "explicacion": "El adverbio de modo de 'good' es 'well'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What rules do you have at home? (Practice 7)",
      "traduccion": "Responde: ¿Qué reglas tienes en casa?",
      "respuesta": "I have to clean my room and do my homework.",
      "opciones": [
        "I have to clean my room and do my homework.",
        "I went to the beach.",
        "It is raining heavily.",
        "She speaks very well."
      ],
      "explicacion": "'Have to' expresa obligaciones."
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum. (Practice 8)",
      "traduccion": "Ayer fui al museo.",
      "respuesta": "went",
      "opciones": [
        "went",
        "go",
        "goed",
        "going"
      ],
      "explicacion": "El pasado irregular de 'go' es 'went'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying. (Practice 8)",
      "traduccion": "Ayer a las 8 PM estaba estudiando.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ],
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Adverbs",
      "pregunta": "She speaks English very ___. (Practice 8)",
      "traduccion": "Ella habla inglés muy bien.",
      "respuesta": "well",
      "opciones": [
        "well",
        "good",
        "goodly",
        "best"
      ],
      "explicacion": "El adverbio de modo de 'good' es 'well'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What rules do you have at home? (Practice 8)",
      "traduccion": "Responde: ¿Qué reglas tienes en casa?",
      "respuesta": "I have to clean my room and do my homework.",
      "opciones": [
        "I have to clean my room and do my homework.",
        "I went to the beach.",
        "It is raining heavily.",
        "She speaks very well."
      ],
      "explicacion": "'Have to' expresa obligaciones."
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum. (Practice 9)",
      "traduccion": "Ayer fui al museo.",
      "respuesta": "went",
      "opciones": [
        "went",
        "go",
        "goed",
        "going"
      ],
      "explicacion": "El pasado irregular de 'go' es 'went'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying. (Practice 9)",
      "traduccion": "Ayer a las 8 PM estaba estudiando.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ],
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Adverbs",
      "pregunta": "She speaks English very ___. (Practice 9)",
      "traduccion": "Ella habla inglés muy bien.",
      "respuesta": "well",
      "opciones": [
        "well",
        "good",
        "goodly",
        "best"
      ],
      "explicacion": "El adverbio de modo de 'good' es 'well'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What rules do you have at home? (Practice 9)",
      "traduccion": "Responde: ¿Qué reglas tienes en casa?",
      "respuesta": "I have to clean my room and do my homework.",
      "opciones": [
        "I have to clean my room and do my homework.",
        "I went to the beach.",
        "It is raining heavily.",
        "She speaks very well."
      ],
      "explicacion": "'Have to' expresa obligaciones."
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum. (Practice 10)",
      "traduccion": "Ayer fui al museo.",
      "respuesta": "went",
      "opciones": [
        "went",
        "go",
        "goed",
        "going"
      ],
      "explicacion": "El pasado irregular de 'go' es 'went'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying. (Practice 10)",
      "traduccion": "Ayer a las 8 PM estaba estudiando.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ],
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Adverbs",
      "pregunta": "She speaks English very ___. (Practice 10)",
      "traduccion": "Ella habla inglés muy bien.",
      "respuesta": "well",
      "opciones": [
        "well",
        "good",
        "goodly",
        "best"
      ],
      "explicacion": "El adverbio de modo de 'good' es 'well'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What rules do you have at home? (Practice 10)",
      "traduccion": "Responde: ¿Qué reglas tienes en casa?",
      "respuesta": "I have to clean my room and do my homework.",
      "opciones": [
        "I have to clean my room and do my homework.",
        "I went to the beach.",
        "It is raining heavily.",
        "She speaks very well."
      ],
      "explicacion": "'Have to' expresa obligaciones."
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum. (Practice 11)",
      "traduccion": "Ayer fui al museo.",
      "respuesta": "went",
      "opciones": [
        "went",
        "go",
        "goed",
        "going"
      ],
      "explicacion": "El pasado irregular de 'go' es 'went'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying. (Practice 11)",
      "traduccion": "Ayer a las 8 PM estaba estudiando.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ],
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Adverbs",
      "pregunta": "She speaks English very ___. (Practice 11)",
      "traduccion": "Ella habla inglés muy bien.",
      "respuesta": "well",
      "opciones": [
        "well",
        "good",
        "goodly",
        "best"
      ],
      "explicacion": "El adverbio de modo de 'good' es 'well'."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What rules do you have at home? (Practice 11)",
      "traduccion": "Responde: ¿Qué reglas tienes en casa?",
      "respuesta": "I have to clean my room and do my homework.",
      "opciones": [
        "I have to clean my room and do my homework.",
        "I went to the beach.",
        "It is raining heavily.",
        "She speaks very well."
      ],
      "explicacion": "'Have to' expresa obligaciones."
    },
    {
      "modalidad": "completar",
      "tema": "Irregular Past",
      "pregunta": "Yesterday I ___ to the museum. (Practice 12)",
      "traduccion": "Ayer fui al museo.",
      "respuesta": "went",
      "opciones": [
        "went",
        "go",
        "goed",
        "going"
      ],
      "explicacion": "El pasado irregular de 'go' es 'went'."
    },
    {
      "modalidad": "completar",
      "tema": "Past Continuous",
      "pregunta": "At 8 PM yesterday, I ___ studying. (Practice 12)",
      "traduccion": "Ayer a las 8 PM estaba estudiando.",
      "respuesta": "was",
      "opciones": [
        "was",
        "were",
        "am",
        "did"
      ],
      "explicacion": "Past Continuous con 'I' usa 'was + -ing'."
    }
  ],
  "9.º Grado": [
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador.",
      "traduccion": "He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ],
      "explicacion": "Present Perfect con 'I' usa 'have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home.",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ],
      "explicacion": "First Conditional: If + Present Simple, will + verbo."
    },
    {
      "modalidad": "seleccion",
      "tema": "For / Since",
      "pregunta": "We have lived here ___ 2018.",
      "traduccion": "Hemos vivido aquí desde 2018.",
      "respuesta": "since",
      "opciones": [
        "since",
        "for",
        "ago",
        "from"
      ],
      "explicacion": "'Since' indica el punto exacto de inicio."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: How long have you studied at your school?",
      "traduccion": "Responde: ¿Cuánto tiempo has estudiado en tu colegio?",
      "respuesta": "I have studied here for three years.",
      "opciones": [
        "I have studied here for three years.",
        "I study tomorrow.",
        "If it rains, I stay.",
        "It is too hot."
      ],
      "explicacion": "'For' indica duración de tiempo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador.",
      "traduccion": "He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ],
      "explicacion": "Present Perfect con 'I' usa 'have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home.",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ],
      "explicacion": "First Conditional: If + Present Simple, will + verbo."
    },
    {
      "modalidad": "seleccion",
      "tema": "For / Since",
      "pregunta": "We have lived here ___ 2018.",
      "traduccion": "Hemos vivido aquí desde 2018.",
      "respuesta": "since",
      "opciones": [
        "since",
        "for",
        "ago",
        "from"
      ],
      "explicacion": "'Since' indica el punto exacto de inicio."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: How long have you studied at your school?",
      "traduccion": "Responde: ¿Cuánto tiempo has estudiado en tu colegio?",
      "respuesta": "I have studied here for three years.",
      "opciones": [
        "I have studied here for three years.",
        "I study tomorrow.",
        "If it rains, I stay.",
        "It is too hot."
      ],
      "explicacion": "'For' indica duración de tiempo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador. (Practice 2)",
      "traduccion": "He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ],
      "explicacion": "Present Perfect con 'I' usa 'have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home. (Practice 2)",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ],
      "explicacion": "First Conditional: If + Present Simple, will + verbo."
    },
    {
      "modalidad": "seleccion",
      "tema": "For / Since",
      "pregunta": "We have lived here ___ 2018. (Practice 2)",
      "traduccion": "Hemos vivido aquí desde 2018.",
      "respuesta": "since",
      "opciones": [
        "since",
        "for",
        "ago",
        "from"
      ],
      "explicacion": "'Since' indica el punto exacto de inicio."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: How long have you studied at your school? (Practice 2)",
      "traduccion": "Responde: ¿Cuánto tiempo has estudiado en tu colegio?",
      "respuesta": "I have studied here for three years.",
      "opciones": [
        "I have studied here for three years.",
        "I study tomorrow.",
        "If it rains, I stay.",
        "It is too hot."
      ],
      "explicacion": "'For' indica duración de tiempo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador. (Practice 3)",
      "traduccion": "He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ],
      "explicacion": "Present Perfect con 'I' usa 'have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home. (Practice 3)",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ],
      "explicacion": "First Conditional: If + Present Simple, will + verbo."
    },
    {
      "modalidad": "seleccion",
      "tema": "For / Since",
      "pregunta": "We have lived here ___ 2018. (Practice 3)",
      "traduccion": "Hemos vivido aquí desde 2018.",
      "respuesta": "since",
      "opciones": [
        "since",
        "for",
        "ago",
        "from"
      ],
      "explicacion": "'Since' indica el punto exacto de inicio."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: How long have you studied at your school? (Practice 3)",
      "traduccion": "Responde: ¿Cuánto tiempo has estudiado en tu colegio?",
      "respuesta": "I have studied here for three years.",
      "opciones": [
        "I have studied here for three years.",
        "I study tomorrow.",
        "If it rains, I stay.",
        "It is too hot."
      ],
      "explicacion": "'For' indica duración de tiempo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador. (Practice 4)",
      "traduccion": "He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ],
      "explicacion": "Present Perfect con 'I' usa 'have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home. (Practice 4)",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ],
      "explicacion": "First Conditional: If + Present Simple, will + verbo."
    },
    {
      "modalidad": "seleccion",
      "tema": "For / Since",
      "pregunta": "We have lived here ___ 2018. (Practice 4)",
      "traduccion": "Hemos vivido aquí desde 2018.",
      "respuesta": "since",
      "opciones": [
        "since",
        "for",
        "ago",
        "from"
      ],
      "explicacion": "'Since' indica el punto exacto de inicio."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: How long have you studied at your school? (Practice 4)",
      "traduccion": "Responde: ¿Cuánto tiempo has estudiado en tu colegio?",
      "respuesta": "I have studied here for three years.",
      "opciones": [
        "I have studied here for three years.",
        "I study tomorrow.",
        "If it rains, I stay.",
        "It is too hot."
      ],
      "explicacion": "'For' indica duración de tiempo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador. (Practice 5)",
      "traduccion": "He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ],
      "explicacion": "Present Perfect con 'I' usa 'have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home. (Practice 5)",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ],
      "explicacion": "First Conditional: If + Present Simple, will + verbo."
    },
    {
      "modalidad": "seleccion",
      "tema": "For / Since",
      "pregunta": "We have lived here ___ 2018. (Practice 5)",
      "traduccion": "Hemos vivido aquí desde 2018.",
      "respuesta": "since",
      "opciones": [
        "since",
        "for",
        "ago",
        "from"
      ],
      "explicacion": "'Since' indica el punto exacto de inicio."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: How long have you studied at your school? (Practice 5)",
      "traduccion": "Responde: ¿Cuánto tiempo has estudiado en tu colegio?",
      "respuesta": "I have studied here for three years.",
      "opciones": [
        "I have studied here for three years.",
        "I study tomorrow.",
        "If it rains, I stay.",
        "It is too hot."
      ],
      "explicacion": "'For' indica duración de tiempo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador. (Practice 6)",
      "traduccion": "He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ],
      "explicacion": "Present Perfect con 'I' usa 'have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home. (Practice 6)",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ],
      "explicacion": "First Conditional: If + Present Simple, will + verbo."
    },
    {
      "modalidad": "seleccion",
      "tema": "For / Since",
      "pregunta": "We have lived here ___ 2018. (Practice 6)",
      "traduccion": "Hemos vivido aquí desde 2018.",
      "respuesta": "since",
      "opciones": [
        "since",
        "for",
        "ago",
        "from"
      ],
      "explicacion": "'Since' indica el punto exacto de inicio."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: How long have you studied at your school? (Practice 6)",
      "traduccion": "Responde: ¿Cuánto tiempo has estudiado en tu colegio?",
      "respuesta": "I have studied here for three years.",
      "opciones": [
        "I have studied here for three years.",
        "I study tomorrow.",
        "If it rains, I stay.",
        "It is too hot."
      ],
      "explicacion": "'For' indica duración de tiempo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador. (Practice 7)",
      "traduccion": "He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ],
      "explicacion": "Present Perfect con 'I' usa 'have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home. (Practice 7)",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ],
      "explicacion": "First Conditional: If + Present Simple, will + verbo."
    },
    {
      "modalidad": "seleccion",
      "tema": "For / Since",
      "pregunta": "We have lived here ___ 2018. (Practice 7)",
      "traduccion": "Hemos vivido aquí desde 2018.",
      "respuesta": "since",
      "opciones": [
        "since",
        "for",
        "ago",
        "from"
      ],
      "explicacion": "'Since' indica el punto exacto de inicio."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: How long have you studied at your school? (Practice 7)",
      "traduccion": "Responde: ¿Cuánto tiempo has estudiado en tu colegio?",
      "respuesta": "I have studied here for three years.",
      "opciones": [
        "I have studied here for three years.",
        "I study tomorrow.",
        "If it rains, I stay.",
        "It is too hot."
      ],
      "explicacion": "'For' indica duración de tiempo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador. (Practice 8)",
      "traduccion": "He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ],
      "explicacion": "Present Perfect con 'I' usa 'have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home. (Practice 8)",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ],
      "explicacion": "First Conditional: If + Present Simple, will + verbo."
    },
    {
      "modalidad": "seleccion",
      "tema": "For / Since",
      "pregunta": "We have lived here ___ 2018. (Practice 8)",
      "traduccion": "Hemos vivido aquí desde 2018.",
      "respuesta": "since",
      "opciones": [
        "since",
        "for",
        "ago",
        "from"
      ],
      "explicacion": "'Since' indica el punto exacto de inicio."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: How long have you studied at your school? (Practice 8)",
      "traduccion": "Responde: ¿Cuánto tiempo has estudiado en tu colegio?",
      "respuesta": "I have studied here for three years.",
      "opciones": [
        "I have studied here for three years.",
        "I study tomorrow.",
        "If it rains, I stay.",
        "It is too hot."
      ],
      "explicacion": "'For' indica duración de tiempo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador. (Practice 9)",
      "traduccion": "He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ],
      "explicacion": "Present Perfect con 'I' usa 'have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home. (Practice 9)",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ],
      "explicacion": "First Conditional: If + Present Simple, will + verbo."
    },
    {
      "modalidad": "seleccion",
      "tema": "For / Since",
      "pregunta": "We have lived here ___ 2018. (Practice 9)",
      "traduccion": "Hemos vivido aquí desde 2018.",
      "respuesta": "since",
      "opciones": [
        "since",
        "for",
        "ago",
        "from"
      ],
      "explicacion": "'Since' indica el punto exacto de inicio."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: How long have you studied at your school? (Practice 9)",
      "traduccion": "Responde: ¿Cuánto tiempo has estudiado en tu colegio?",
      "respuesta": "I have studied here for three years.",
      "opciones": [
        "I have studied here for three years.",
        "I study tomorrow.",
        "If it rains, I stay.",
        "It is too hot."
      ],
      "explicacion": "'For' indica duración de tiempo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador. (Practice 10)",
      "traduccion": "He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ],
      "explicacion": "Present Perfect con 'I' usa 'have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home. (Practice 10)",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ],
      "explicacion": "First Conditional: If + Present Simple, will + verbo."
    },
    {
      "modalidad": "seleccion",
      "tema": "For / Since",
      "pregunta": "We have lived here ___ 2018. (Practice 10)",
      "traduccion": "Hemos vivido aquí desde 2018.",
      "respuesta": "since",
      "opciones": [
        "since",
        "for",
        "ago",
        "from"
      ],
      "explicacion": "'Since' indica el punto exacto de inicio."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: How long have you studied at your school? (Practice 10)",
      "traduccion": "Responde: ¿Cuánto tiempo has estudiado en tu colegio?",
      "respuesta": "I have studied here for three years.",
      "opciones": [
        "I have studied here for three years.",
        "I study tomorrow.",
        "If it rains, I stay.",
        "It is too hot."
      ],
      "explicacion": "'For' indica duración de tiempo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador. (Practice 11)",
      "traduccion": "He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ],
      "explicacion": "Present Perfect con 'I' usa 'have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home. (Practice 11)",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ],
      "explicacion": "First Conditional: If + Present Simple, will + verbo."
    },
    {
      "modalidad": "seleccion",
      "tema": "For / Since",
      "pregunta": "We have lived here ___ 2018. (Practice 11)",
      "traduccion": "Hemos vivido aquí desde 2018.",
      "respuesta": "since",
      "opciones": [
        "since",
        "for",
        "ago",
        "from"
      ],
      "explicacion": "'Since' indica el punto exacto de inicio."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: How long have you studied at your school? (Practice 11)",
      "traduccion": "Responde: ¿Cuánto tiempo has estudiado en tu colegio?",
      "respuesta": "I have studied here for three years.",
      "opciones": [
        "I have studied here for three years.",
        "I study tomorrow.",
        "If it rains, I stay.",
        "It is too hot."
      ],
      "explicacion": "'For' indica duración de tiempo."
    },
    {
      "modalidad": "completar",
      "tema": "Present Perfect",
      "pregunta": "I ___ visited three provinces in Ecuador. (Practice 12)",
      "traduccion": "He visitado tres provincias en Ecuador.",
      "respuesta": "have",
      "opciones": [
        "have",
        "has",
        "am",
        "was"
      ],
      "explicacion": "Present Perfect con 'I' usa 'have + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "First Conditional",
      "pregunta": "If it rains tomorrow, we ___ stay at home. (Practice 12)",
      "traduccion": "Si llueve mañana, nos quedaremos en casa.",
      "respuesta": "will",
      "opciones": [
        "will",
        "would",
        "did",
        "are"
      ],
      "explicacion": "First Conditional: If + Present Simple, will + verbo."
    }
  ],
  "10.º Grado": [
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel.",
      "traduccion": "Si tuviera un millón de dólares, viajaría.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ],
      "explicacion": "Second Conditional: If + Past Simple, would + verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Coffee ___ grown in Ecuador.",
      "traduccion": "El café es cultivado en Ecuador.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "has",
        "did"
      ],
      "explicacion": "Voz pasiva presente singular: 'is + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Used to",
      "pregunta": "When I was a child, I ___ play with toys.",
      "traduccion": "Cuando era niño, solía jugar con juguetes.",
      "respuesta": "used to",
      "opciones": [
        "used to",
        "use to",
        "am used to",
        "using to"
      ],
      "explicacion": "'Used to' expresa hábitos del pasado."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What would you do if you could visit any country?",
      "traduccion": "Responde: ¿Qué harías si pudieras visitar cualquier país?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "opciones": [
        "If I could visit any country, I would go to Japan.",
        "I used to play soccer.",
        "Coffee is grown here.",
        "Turn off the lights."
      ],
      "explicacion": "Second Conditional usa 'could' y 'would'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel.",
      "traduccion": "Si tuviera un millón de dólares, viajaría.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ],
      "explicacion": "Second Conditional: If + Past Simple, would + verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Coffee ___ grown in Ecuador.",
      "traduccion": "El café es cultivado en Ecuador.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "has",
        "did"
      ],
      "explicacion": "Voz pasiva presente singular: 'is + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Used to",
      "pregunta": "When I was a child, I ___ play with toys.",
      "traduccion": "Cuando era niño, solía jugar con juguetes.",
      "respuesta": "used to",
      "opciones": [
        "used to",
        "use to",
        "am used to",
        "using to"
      ],
      "explicacion": "'Used to' expresa hábitos del pasado."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What would you do if you could visit any country?",
      "traduccion": "Responde: ¿Qué harías si pudieras visitar cualquier país?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "opciones": [
        "If I could visit any country, I would go to Japan.",
        "I used to play soccer.",
        "Coffee is grown here.",
        "Turn off the lights."
      ],
      "explicacion": "Second Conditional usa 'could' y 'would'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel. (Practice 2)",
      "traduccion": "Si tuviera un millón de dólares, viajaría.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ],
      "explicacion": "Second Conditional: If + Past Simple, would + verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Coffee ___ grown in Ecuador. (Practice 2)",
      "traduccion": "El café es cultivado en Ecuador.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "has",
        "did"
      ],
      "explicacion": "Voz pasiva presente singular: 'is + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Used to",
      "pregunta": "When I was a child, I ___ play with toys. (Practice 2)",
      "traduccion": "Cuando era niño, solía jugar con juguetes.",
      "respuesta": "used to",
      "opciones": [
        "used to",
        "use to",
        "am used to",
        "using to"
      ],
      "explicacion": "'Used to' expresa hábitos del pasado."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What would you do if you could visit any country? (Practice 2)",
      "traduccion": "Responde: ¿Qué harías si pudieras visitar cualquier país?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "opciones": [
        "If I could visit any country, I would go to Japan.",
        "I used to play soccer.",
        "Coffee is grown here.",
        "Turn off the lights."
      ],
      "explicacion": "Second Conditional usa 'could' y 'would'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel. (Practice 3)",
      "traduccion": "Si tuviera un millón de dólares, viajaría.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ],
      "explicacion": "Second Conditional: If + Past Simple, would + verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Coffee ___ grown in Ecuador. (Practice 3)",
      "traduccion": "El café es cultivado en Ecuador.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "has",
        "did"
      ],
      "explicacion": "Voz pasiva presente singular: 'is + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Used to",
      "pregunta": "When I was a child, I ___ play with toys. (Practice 3)",
      "traduccion": "Cuando era niño, solía jugar con juguetes.",
      "respuesta": "used to",
      "opciones": [
        "used to",
        "use to",
        "am used to",
        "using to"
      ],
      "explicacion": "'Used to' expresa hábitos del pasado."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What would you do if you could visit any country? (Practice 3)",
      "traduccion": "Responde: ¿Qué harías si pudieras visitar cualquier país?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "opciones": [
        "If I could visit any country, I would go to Japan.",
        "I used to play soccer.",
        "Coffee is grown here.",
        "Turn off the lights."
      ],
      "explicacion": "Second Conditional usa 'could' y 'would'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel. (Practice 4)",
      "traduccion": "Si tuviera un millón de dólares, viajaría.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ],
      "explicacion": "Second Conditional: If + Past Simple, would + verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Coffee ___ grown in Ecuador. (Practice 4)",
      "traduccion": "El café es cultivado en Ecuador.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "has",
        "did"
      ],
      "explicacion": "Voz pasiva presente singular: 'is + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Used to",
      "pregunta": "When I was a child, I ___ play with toys. (Practice 4)",
      "traduccion": "Cuando era niño, solía jugar con juguetes.",
      "respuesta": "used to",
      "opciones": [
        "used to",
        "use to",
        "am used to",
        "using to"
      ],
      "explicacion": "'Used to' expresa hábitos del pasado."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What would you do if you could visit any country? (Practice 4)",
      "traduccion": "Responde: ¿Qué harías si pudieras visitar cualquier país?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "opciones": [
        "If I could visit any country, I would go to Japan.",
        "I used to play soccer.",
        "Coffee is grown here.",
        "Turn off the lights."
      ],
      "explicacion": "Second Conditional usa 'could' y 'would'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel. (Practice 5)",
      "traduccion": "Si tuviera un millón de dólares, viajaría.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ],
      "explicacion": "Second Conditional: If + Past Simple, would + verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Coffee ___ grown in Ecuador. (Practice 5)",
      "traduccion": "El café es cultivado en Ecuador.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "has",
        "did"
      ],
      "explicacion": "Voz pasiva presente singular: 'is + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Used to",
      "pregunta": "When I was a child, I ___ play with toys. (Practice 5)",
      "traduccion": "Cuando era niño, solía jugar con juguetes.",
      "respuesta": "used to",
      "opciones": [
        "used to",
        "use to",
        "am used to",
        "using to"
      ],
      "explicacion": "'Used to' expresa hábitos del pasado."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What would you do if you could visit any country? (Practice 5)",
      "traduccion": "Responde: ¿Qué harías si pudieras visitar cualquier país?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "opciones": [
        "If I could visit any country, I would go to Japan.",
        "I used to play soccer.",
        "Coffee is grown here.",
        "Turn off the lights."
      ],
      "explicacion": "Second Conditional usa 'could' y 'would'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel. (Practice 6)",
      "traduccion": "Si tuviera un millón de dólares, viajaría.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ],
      "explicacion": "Second Conditional: If + Past Simple, would + verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Coffee ___ grown in Ecuador. (Practice 6)",
      "traduccion": "El café es cultivado en Ecuador.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "has",
        "did"
      ],
      "explicacion": "Voz pasiva presente singular: 'is + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Used to",
      "pregunta": "When I was a child, I ___ play with toys. (Practice 6)",
      "traduccion": "Cuando era niño, solía jugar con juguetes.",
      "respuesta": "used to",
      "opciones": [
        "used to",
        "use to",
        "am used to",
        "using to"
      ],
      "explicacion": "'Used to' expresa hábitos del pasado."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What would you do if you could visit any country? (Practice 6)",
      "traduccion": "Responde: ¿Qué harías si pudieras visitar cualquier país?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "opciones": [
        "If I could visit any country, I would go to Japan.",
        "I used to play soccer.",
        "Coffee is grown here.",
        "Turn off the lights."
      ],
      "explicacion": "Second Conditional usa 'could' y 'would'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel. (Practice 7)",
      "traduccion": "Si tuviera un millón de dólares, viajaría.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ],
      "explicacion": "Second Conditional: If + Past Simple, would + verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Coffee ___ grown in Ecuador. (Practice 7)",
      "traduccion": "El café es cultivado en Ecuador.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "has",
        "did"
      ],
      "explicacion": "Voz pasiva presente singular: 'is + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Used to",
      "pregunta": "When I was a child, I ___ play with toys. (Practice 7)",
      "traduccion": "Cuando era niño, solía jugar con juguetes.",
      "respuesta": "used to",
      "opciones": [
        "used to",
        "use to",
        "am used to",
        "using to"
      ],
      "explicacion": "'Used to' expresa hábitos del pasado."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What would you do if you could visit any country? (Practice 7)",
      "traduccion": "Responde: ¿Qué harías si pudieras visitar cualquier país?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "opciones": [
        "If I could visit any country, I would go to Japan.",
        "I used to play soccer.",
        "Coffee is grown here.",
        "Turn off the lights."
      ],
      "explicacion": "Second Conditional usa 'could' y 'would'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel. (Practice 8)",
      "traduccion": "Si tuviera un millón de dólares, viajaría.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ],
      "explicacion": "Second Conditional: If + Past Simple, would + verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Coffee ___ grown in Ecuador. (Practice 8)",
      "traduccion": "El café es cultivado en Ecuador.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "has",
        "did"
      ],
      "explicacion": "Voz pasiva presente singular: 'is + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Used to",
      "pregunta": "When I was a child, I ___ play with toys. (Practice 8)",
      "traduccion": "Cuando era niño, solía jugar con juguetes.",
      "respuesta": "used to",
      "opciones": [
        "used to",
        "use to",
        "am used to",
        "using to"
      ],
      "explicacion": "'Used to' expresa hábitos del pasado."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What would you do if you could visit any country? (Practice 8)",
      "traduccion": "Responde: ¿Qué harías si pudieras visitar cualquier país?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "opciones": [
        "If I could visit any country, I would go to Japan.",
        "I used to play soccer.",
        "Coffee is grown here.",
        "Turn off the lights."
      ],
      "explicacion": "Second Conditional usa 'could' y 'would'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel. (Practice 9)",
      "traduccion": "Si tuviera un millón de dólares, viajaría.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ],
      "explicacion": "Second Conditional: If + Past Simple, would + verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Coffee ___ grown in Ecuador. (Practice 9)",
      "traduccion": "El café es cultivado en Ecuador.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "has",
        "did"
      ],
      "explicacion": "Voz pasiva presente singular: 'is + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Used to",
      "pregunta": "When I was a child, I ___ play with toys. (Practice 9)",
      "traduccion": "Cuando era niño, solía jugar con juguetes.",
      "respuesta": "used to",
      "opciones": [
        "used to",
        "use to",
        "am used to",
        "using to"
      ],
      "explicacion": "'Used to' expresa hábitos del pasado."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What would you do if you could visit any country? (Practice 9)",
      "traduccion": "Responde: ¿Qué harías si pudieras visitar cualquier país?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "opciones": [
        "If I could visit any country, I would go to Japan.",
        "I used to play soccer.",
        "Coffee is grown here.",
        "Turn off the lights."
      ],
      "explicacion": "Second Conditional usa 'could' y 'would'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel. (Practice 10)",
      "traduccion": "Si tuviera un millón de dólares, viajaría.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ],
      "explicacion": "Second Conditional: If + Past Simple, would + verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Coffee ___ grown in Ecuador. (Practice 10)",
      "traduccion": "El café es cultivado en Ecuador.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "has",
        "did"
      ],
      "explicacion": "Voz pasiva presente singular: 'is + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Used to",
      "pregunta": "When I was a child, I ___ play with toys. (Practice 10)",
      "traduccion": "Cuando era niño, solía jugar con juguetes.",
      "respuesta": "used to",
      "opciones": [
        "used to",
        "use to",
        "am used to",
        "using to"
      ],
      "explicacion": "'Used to' expresa hábitos del pasado."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What would you do if you could visit any country? (Practice 10)",
      "traduccion": "Responde: ¿Qué harías si pudieras visitar cualquier país?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "opciones": [
        "If I could visit any country, I would go to Japan.",
        "I used to play soccer.",
        "Coffee is grown here.",
        "Turn off the lights."
      ],
      "explicacion": "Second Conditional usa 'could' y 'would'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel. (Practice 11)",
      "traduccion": "Si tuviera un millón de dólares, viajaría.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ],
      "explicacion": "Second Conditional: If + Past Simple, would + verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Coffee ___ grown in Ecuador. (Practice 11)",
      "traduccion": "El café es cultivado en Ecuador.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "has",
        "did"
      ],
      "explicacion": "Voz pasiva presente singular: 'is + participio'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Used to",
      "pregunta": "When I was a child, I ___ play with toys. (Practice 11)",
      "traduccion": "Cuando era niño, solía jugar con juguetes.",
      "respuesta": "used to",
      "opciones": [
        "used to",
        "use to",
        "am used to",
        "using to"
      ],
      "explicacion": "'Used to' expresa hábitos del pasado."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: What would you do if you could visit any country? (Practice 11)",
      "traduccion": "Responde: ¿Qué harías si pudieras visitar cualquier país?",
      "respuesta": "If I could visit any country, I would go to Japan.",
      "opciones": [
        "If I could visit any country, I would go to Japan.",
        "I used to play soccer.",
        "Coffee is grown here.",
        "Turn off the lights."
      ],
      "explicacion": "Second Conditional usa 'could' y 'would'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Second Conditional",
      "pregunta": "If I ___ a million dollars, I would travel. (Practice 12)",
      "traduccion": "Si tuviera un millón de dólares, viajaría.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "will have",
        "would have"
      ],
      "explicacion": "Second Conditional: If + Past Simple, would + verbo."
    },
    {
      "modalidad": "completar",
      "tema": "Passive Voice",
      "pregunta": "Coffee ___ grown in Ecuador. (Practice 12)",
      "traduccion": "El café es cultivado en Ecuador.",
      "respuesta": "is",
      "opciones": [
        "is",
        "are",
        "has",
        "did"
      ],
      "explicacion": "Voz pasiva presente singular: 'is + participio'."
    }
  ],
  "1.º Bachillerato": [
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "When we arrived, the train ___ already left.",
      "traduccion": "Cuando llegamos, el tren ya había salido.",
      "respuesta": "had",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ],
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior en pasado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → She said she ___ tired.",
      "traduccion": "Ella dijo que estaba cansada.",
      "respuesta": "was",
      "opciones": [
        "was",
        "is",
        "will be",
        "has"
      ],
      "explicacion": "En Reported Speech el presente retrocede a pasado ('was')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Gerund vs Infinitive",
      "pregunta": "He enjoys ___ podcasts in English.",
      "traduccion": "Él disfruta escuchar podcasts en inglés.",
      "respuesta": "listening to",
      "opciones": [
        "listening to",
        "to listen",
        "listen",
        "listened"
      ],
      "explicacion": "El verbo 'enjoy' siempre exige gerundio ('-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: Why is learning English important?",
      "traduccion": "Responde: ¿Por qué es importante aprender inglés?",
      "respuesta": "It opens opportunities for university and international jobs.",
      "opciones": [
        "It opens opportunities for university and international jobs.",
        "The train had left.",
        "She enjoys listening to music.",
        "Despite the rain, we went."
      ],
      "explicacion": "Argumentación clara en nivel B1."
    },
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "When we arrived, the train ___ already left.",
      "traduccion": "Cuando llegamos, el tren ya había salido.",
      "respuesta": "had",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ],
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior en pasado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → She said she ___ tired.",
      "traduccion": "Ella dijo que estaba cansada.",
      "respuesta": "was",
      "opciones": [
        "was",
        "is",
        "will be",
        "has"
      ],
      "explicacion": "En Reported Speech el presente retrocede a pasado ('was')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Gerund vs Infinitive",
      "pregunta": "He enjoys ___ podcasts in English.",
      "traduccion": "Él disfruta escuchar podcasts en inglés.",
      "respuesta": "listening to",
      "opciones": [
        "listening to",
        "to listen",
        "listen",
        "listened"
      ],
      "explicacion": "El verbo 'enjoy' siempre exige gerundio ('-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: Why is learning English important?",
      "traduccion": "Responde: ¿Por qué es importante aprender inglés?",
      "respuesta": "It opens opportunities for university and international jobs.",
      "opciones": [
        "It opens opportunities for university and international jobs.",
        "The train had left.",
        "She enjoys listening to music.",
        "Despite the rain, we went."
      ],
      "explicacion": "Argumentación clara en nivel B1."
    },
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "When we arrived, the train ___ already left. (Practice 2)",
      "traduccion": "Cuando llegamos, el tren ya había salido.",
      "respuesta": "had",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ],
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior en pasado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → She said she ___ tired. (Practice 2)",
      "traduccion": "Ella dijo que estaba cansada.",
      "respuesta": "was",
      "opciones": [
        "was",
        "is",
        "will be",
        "has"
      ],
      "explicacion": "En Reported Speech el presente retrocede a pasado ('was')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Gerund vs Infinitive",
      "pregunta": "He enjoys ___ podcasts in English. (Practice 2)",
      "traduccion": "Él disfruta escuchar podcasts en inglés.",
      "respuesta": "listening to",
      "opciones": [
        "listening to",
        "to listen",
        "listen",
        "listened"
      ],
      "explicacion": "El verbo 'enjoy' siempre exige gerundio ('-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: Why is learning English important? (Practice 2)",
      "traduccion": "Responde: ¿Por qué es importante aprender inglés?",
      "respuesta": "It opens opportunities for university and international jobs.",
      "opciones": [
        "It opens opportunities for university and international jobs.",
        "The train had left.",
        "She enjoys listening to music.",
        "Despite the rain, we went."
      ],
      "explicacion": "Argumentación clara en nivel B1."
    },
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "When we arrived, the train ___ already left. (Practice 3)",
      "traduccion": "Cuando llegamos, el tren ya había salido.",
      "respuesta": "had",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ],
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior en pasado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → She said she ___ tired. (Practice 3)",
      "traduccion": "Ella dijo que estaba cansada.",
      "respuesta": "was",
      "opciones": [
        "was",
        "is",
        "will be",
        "has"
      ],
      "explicacion": "En Reported Speech el presente retrocede a pasado ('was')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Gerund vs Infinitive",
      "pregunta": "He enjoys ___ podcasts in English. (Practice 3)",
      "traduccion": "Él disfruta escuchar podcasts en inglés.",
      "respuesta": "listening to",
      "opciones": [
        "listening to",
        "to listen",
        "listen",
        "listened"
      ],
      "explicacion": "El verbo 'enjoy' siempre exige gerundio ('-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: Why is learning English important? (Practice 3)",
      "traduccion": "Responde: ¿Por qué es importante aprender inglés?",
      "respuesta": "It opens opportunities for university and international jobs.",
      "opciones": [
        "It opens opportunities for university and international jobs.",
        "The train had left.",
        "She enjoys listening to music.",
        "Despite the rain, we went."
      ],
      "explicacion": "Argumentación clara en nivel B1."
    },
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "When we arrived, the train ___ already left. (Practice 4)",
      "traduccion": "Cuando llegamos, el tren ya había salido.",
      "respuesta": "had",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ],
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior en pasado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → She said she ___ tired. (Practice 4)",
      "traduccion": "Ella dijo que estaba cansada.",
      "respuesta": "was",
      "opciones": [
        "was",
        "is",
        "will be",
        "has"
      ],
      "explicacion": "En Reported Speech el presente retrocede a pasado ('was')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Gerund vs Infinitive",
      "pregunta": "He enjoys ___ podcasts in English. (Practice 4)",
      "traduccion": "Él disfruta escuchar podcasts en inglés.",
      "respuesta": "listening to",
      "opciones": [
        "listening to",
        "to listen",
        "listen",
        "listened"
      ],
      "explicacion": "El verbo 'enjoy' siempre exige gerundio ('-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: Why is learning English important? (Practice 4)",
      "traduccion": "Responde: ¿Por qué es importante aprender inglés?",
      "respuesta": "It opens opportunities for university and international jobs.",
      "opciones": [
        "It opens opportunities for university and international jobs.",
        "The train had left.",
        "She enjoys listening to music.",
        "Despite the rain, we went."
      ],
      "explicacion": "Argumentación clara en nivel B1."
    },
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "When we arrived, the train ___ already left. (Practice 5)",
      "traduccion": "Cuando llegamos, el tren ya había salido.",
      "respuesta": "had",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ],
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior en pasado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → She said she ___ tired. (Practice 5)",
      "traduccion": "Ella dijo que estaba cansada.",
      "respuesta": "was",
      "opciones": [
        "was",
        "is",
        "will be",
        "has"
      ],
      "explicacion": "En Reported Speech el presente retrocede a pasado ('was')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Gerund vs Infinitive",
      "pregunta": "He enjoys ___ podcasts in English. (Practice 5)",
      "traduccion": "Él disfruta escuchar podcasts en inglés.",
      "respuesta": "listening to",
      "opciones": [
        "listening to",
        "to listen",
        "listen",
        "listened"
      ],
      "explicacion": "El verbo 'enjoy' siempre exige gerundio ('-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: Why is learning English important? (Practice 5)",
      "traduccion": "Responde: ¿Por qué es importante aprender inglés?",
      "respuesta": "It opens opportunities for university and international jobs.",
      "opciones": [
        "It opens opportunities for university and international jobs.",
        "The train had left.",
        "She enjoys listening to music.",
        "Despite the rain, we went."
      ],
      "explicacion": "Argumentación clara en nivel B1."
    },
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "When we arrived, the train ___ already left. (Practice 6)",
      "traduccion": "Cuando llegamos, el tren ya había salido.",
      "respuesta": "had",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ],
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior en pasado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → She said she ___ tired. (Practice 6)",
      "traduccion": "Ella dijo que estaba cansada.",
      "respuesta": "was",
      "opciones": [
        "was",
        "is",
        "will be",
        "has"
      ],
      "explicacion": "En Reported Speech el presente retrocede a pasado ('was')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Gerund vs Infinitive",
      "pregunta": "He enjoys ___ podcasts in English. (Practice 6)",
      "traduccion": "Él disfruta escuchar podcasts en inglés.",
      "respuesta": "listening to",
      "opciones": [
        "listening to",
        "to listen",
        "listen",
        "listened"
      ],
      "explicacion": "El verbo 'enjoy' siempre exige gerundio ('-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: Why is learning English important? (Practice 6)",
      "traduccion": "Responde: ¿Por qué es importante aprender inglés?",
      "respuesta": "It opens opportunities for university and international jobs.",
      "opciones": [
        "It opens opportunities for university and international jobs.",
        "The train had left.",
        "She enjoys listening to music.",
        "Despite the rain, we went."
      ],
      "explicacion": "Argumentación clara en nivel B1."
    },
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "When we arrived, the train ___ already left. (Practice 7)",
      "traduccion": "Cuando llegamos, el tren ya había salido.",
      "respuesta": "had",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ],
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior en pasado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → She said she ___ tired. (Practice 7)",
      "traduccion": "Ella dijo que estaba cansada.",
      "respuesta": "was",
      "opciones": [
        "was",
        "is",
        "will be",
        "has"
      ],
      "explicacion": "En Reported Speech el presente retrocede a pasado ('was')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Gerund vs Infinitive",
      "pregunta": "He enjoys ___ podcasts in English. (Practice 7)",
      "traduccion": "Él disfruta escuchar podcasts en inglés.",
      "respuesta": "listening to",
      "opciones": [
        "listening to",
        "to listen",
        "listen",
        "listened"
      ],
      "explicacion": "El verbo 'enjoy' siempre exige gerundio ('-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: Why is learning English important? (Practice 7)",
      "traduccion": "Responde: ¿Por qué es importante aprender inglés?",
      "respuesta": "It opens opportunities for university and international jobs.",
      "opciones": [
        "It opens opportunities for university and international jobs.",
        "The train had left.",
        "She enjoys listening to music.",
        "Despite the rain, we went."
      ],
      "explicacion": "Argumentación clara en nivel B1."
    },
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "When we arrived, the train ___ already left. (Practice 8)",
      "traduccion": "Cuando llegamos, el tren ya había salido.",
      "respuesta": "had",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ],
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior en pasado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → She said she ___ tired. (Practice 8)",
      "traduccion": "Ella dijo que estaba cansada.",
      "respuesta": "was",
      "opciones": [
        "was",
        "is",
        "will be",
        "has"
      ],
      "explicacion": "En Reported Speech el presente retrocede a pasado ('was')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Gerund vs Infinitive",
      "pregunta": "He enjoys ___ podcasts in English. (Practice 8)",
      "traduccion": "Él disfruta escuchar podcasts en inglés.",
      "respuesta": "listening to",
      "opciones": [
        "listening to",
        "to listen",
        "listen",
        "listened"
      ],
      "explicacion": "El verbo 'enjoy' siempre exige gerundio ('-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: Why is learning English important? (Practice 8)",
      "traduccion": "Responde: ¿Por qué es importante aprender inglés?",
      "respuesta": "It opens opportunities for university and international jobs.",
      "opciones": [
        "It opens opportunities for university and international jobs.",
        "The train had left.",
        "She enjoys listening to music.",
        "Despite the rain, we went."
      ],
      "explicacion": "Argumentación clara en nivel B1."
    },
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "When we arrived, the train ___ already left. (Practice 9)",
      "traduccion": "Cuando llegamos, el tren ya había salido.",
      "respuesta": "had",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ],
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior en pasado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → She said she ___ tired. (Practice 9)",
      "traduccion": "Ella dijo que estaba cansada.",
      "respuesta": "was",
      "opciones": [
        "was",
        "is",
        "will be",
        "has"
      ],
      "explicacion": "En Reported Speech el presente retrocede a pasado ('was')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Gerund vs Infinitive",
      "pregunta": "He enjoys ___ podcasts in English. (Practice 9)",
      "traduccion": "Él disfruta escuchar podcasts en inglés.",
      "respuesta": "listening to",
      "opciones": [
        "listening to",
        "to listen",
        "listen",
        "listened"
      ],
      "explicacion": "El verbo 'enjoy' siempre exige gerundio ('-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: Why is learning English important? (Practice 9)",
      "traduccion": "Responde: ¿Por qué es importante aprender inglés?",
      "respuesta": "It opens opportunities for university and international jobs.",
      "opciones": [
        "It opens opportunities for university and international jobs.",
        "The train had left.",
        "She enjoys listening to music.",
        "Despite the rain, we went."
      ],
      "explicacion": "Argumentación clara en nivel B1."
    },
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "When we arrived, the train ___ already left. (Practice 10)",
      "traduccion": "Cuando llegamos, el tren ya había salido.",
      "respuesta": "had",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ],
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior en pasado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → She said she ___ tired. (Practice 10)",
      "traduccion": "Ella dijo que estaba cansada.",
      "respuesta": "was",
      "opciones": [
        "was",
        "is",
        "will be",
        "has"
      ],
      "explicacion": "En Reported Speech el presente retrocede a pasado ('was')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Gerund vs Infinitive",
      "pregunta": "He enjoys ___ podcasts in English. (Practice 10)",
      "traduccion": "Él disfruta escuchar podcasts en inglés.",
      "respuesta": "listening to",
      "opciones": [
        "listening to",
        "to listen",
        "listen",
        "listened"
      ],
      "explicacion": "El verbo 'enjoy' siempre exige gerundio ('-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: Why is learning English important? (Practice 10)",
      "traduccion": "Responde: ¿Por qué es importante aprender inglés?",
      "respuesta": "It opens opportunities for university and international jobs.",
      "opciones": [
        "It opens opportunities for university and international jobs.",
        "The train had left.",
        "She enjoys listening to music.",
        "Despite the rain, we went."
      ],
      "explicacion": "Argumentación clara en nivel B1."
    },
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "When we arrived, the train ___ already left. (Practice 11)",
      "traduccion": "Cuando llegamos, el tren ya había salido.",
      "respuesta": "had",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ],
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior en pasado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → She said she ___ tired. (Practice 11)",
      "traduccion": "Ella dijo que estaba cansada.",
      "respuesta": "was",
      "opciones": [
        "was",
        "is",
        "will be",
        "has"
      ],
      "explicacion": "En Reported Speech el presente retrocede a pasado ('was')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Gerund vs Infinitive",
      "pregunta": "He enjoys ___ podcasts in English. (Practice 11)",
      "traduccion": "Él disfruta escuchar podcasts en inglés.",
      "respuesta": "listening to",
      "opciones": [
        "listening to",
        "to listen",
        "listen",
        "listened"
      ],
      "explicacion": "El verbo 'enjoy' siempre exige gerundio ('-ing')."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Interview",
      "pregunta": "Answer: Why is learning English important? (Practice 11)",
      "traduccion": "Responde: ¿Por qué es importante aprender inglés?",
      "respuesta": "It opens opportunities for university and international jobs.",
      "opciones": [
        "It opens opportunities for university and international jobs.",
        "The train had left.",
        "She enjoys listening to music.",
        "Despite the rain, we went."
      ],
      "explicacion": "Argumentación clara en nivel B1."
    },
    {
      "modalidad": "completar",
      "tema": "Past Perfect",
      "pregunta": "When we arrived, the train ___ already left. (Practice 12)",
      "traduccion": "Cuando llegamos, el tren ya había salido.",
      "respuesta": "had",
      "opciones": [
        "had",
        "has",
        "was",
        "did"
      ],
      "explicacion": "Past Perfect ('had + participio') indica una acción anterior en pasado."
    },
    {
      "modalidad": "seleccion",
      "tema": "Reported Speech",
      "pregunta": "Direct: 'I am tired.' → She said she ___ tired. (Practice 12)",
      "traduccion": "Ella dijo que estaba cansada.",
      "respuesta": "was",
      "opciones": [
        "was",
        "is",
        "will be",
        "has"
      ],
      "explicacion": "En Reported Speech el presente retrocede a pasado ('was')."
    }
  ],
  "2.º Bachillerato": [
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed.",
      "traduccion": "Si hubiera estudiado más duro, habría aprobado.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "would",
        "did"
      ],
      "explicacion": "Third Conditional: If + had + participio, would have + participio."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to",
      "pregunta": "I am used to ___ early for school.",
      "traduccion": "Estoy acostumbrado a despertarme temprano.",
      "respuesta": "waking up",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken"
      ],
      "explicacion": "'Be used to' va seguido de gerundio ('-ing')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Idioms",
      "pregunta": "Passing the exam was a ___! It was super easy.",
      "traduccion": "¡Aprobar el examen fue pan comido!",
      "respuesta": "piece of cake",
      "opciones": [
        "piece of cake",
        "break a leg",
        "under the weather",
        "once in a blue moon"
      ],
      "explicacion": "'A piece of cake' significa algo muy fácil."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: What are the pros and cons of social media?",
      "traduccion": "Responde: ¿Cuáles son los pros y contras de las redes sociales?",
      "respuesta": "They keep us connected, however they can be a distraction.",
      "opciones": [
        "They keep us connected, however they can be a distraction.",
        "If I had studied, I would have passed.",
        "I wish I could fly.",
        "It was a piece of cake."
      ],
      "explicacion": "'However' introduce un contraste formal."
    },
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed.",
      "traduccion": "Si hubiera estudiado más duro, habría aprobado.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "would",
        "did"
      ],
      "explicacion": "Third Conditional: If + had + participio, would have + participio."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to",
      "pregunta": "I am used to ___ early for school.",
      "traduccion": "Estoy acostumbrado a despertarme temprano.",
      "respuesta": "waking up",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken"
      ],
      "explicacion": "'Be used to' va seguido de gerundio ('-ing')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Idioms",
      "pregunta": "Passing the exam was a ___! It was super easy.",
      "traduccion": "¡Aprobar el examen fue pan comido!",
      "respuesta": "piece of cake",
      "opciones": [
        "piece of cake",
        "break a leg",
        "under the weather",
        "once in a blue moon"
      ],
      "explicacion": "'A piece of cake' significa algo muy fácil."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: What are the pros and cons of social media?",
      "traduccion": "Responde: ¿Cuáles son los pros y contras de las redes sociales?",
      "respuesta": "They keep us connected, however they can be a distraction.",
      "opciones": [
        "They keep us connected, however they can be a distraction.",
        "If I had studied, I would have passed.",
        "I wish I could fly.",
        "It was a piece of cake."
      ],
      "explicacion": "'However' introduce un contraste formal."
    },
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed. (Practice 2)",
      "traduccion": "Si hubiera estudiado más duro, habría aprobado.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "would",
        "did"
      ],
      "explicacion": "Third Conditional: If + had + participio, would have + participio."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to",
      "pregunta": "I am used to ___ early for school. (Practice 2)",
      "traduccion": "Estoy acostumbrado a despertarme temprano.",
      "respuesta": "waking up",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken"
      ],
      "explicacion": "'Be used to' va seguido de gerundio ('-ing')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Idioms",
      "pregunta": "Passing the exam was a ___! It was super easy. (Practice 2)",
      "traduccion": "¡Aprobar el examen fue pan comido!",
      "respuesta": "piece of cake",
      "opciones": [
        "piece of cake",
        "break a leg",
        "under the weather",
        "once in a blue moon"
      ],
      "explicacion": "'A piece of cake' significa algo muy fácil."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: What are the pros and cons of social media? (Practice 2)",
      "traduccion": "Responde: ¿Cuáles son los pros y contras de las redes sociales?",
      "respuesta": "They keep us connected, however they can be a distraction.",
      "opciones": [
        "They keep us connected, however they can be a distraction.",
        "If I had studied, I would have passed.",
        "I wish I could fly.",
        "It was a piece of cake."
      ],
      "explicacion": "'However' introduce un contraste formal."
    },
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed. (Practice 3)",
      "traduccion": "Si hubiera estudiado más duro, habría aprobado.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "would",
        "did"
      ],
      "explicacion": "Third Conditional: If + had + participio, would have + participio."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to",
      "pregunta": "I am used to ___ early for school. (Practice 3)",
      "traduccion": "Estoy acostumbrado a despertarme temprano.",
      "respuesta": "waking up",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken"
      ],
      "explicacion": "'Be used to' va seguido de gerundio ('-ing')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Idioms",
      "pregunta": "Passing the exam was a ___! It was super easy. (Practice 3)",
      "traduccion": "¡Aprobar el examen fue pan comido!",
      "respuesta": "piece of cake",
      "opciones": [
        "piece of cake",
        "break a leg",
        "under the weather",
        "once in a blue moon"
      ],
      "explicacion": "'A piece of cake' significa algo muy fácil."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: What are the pros and cons of social media? (Practice 3)",
      "traduccion": "Responde: ¿Cuáles son los pros y contras de las redes sociales?",
      "respuesta": "They keep us connected, however they can be a distraction.",
      "opciones": [
        "They keep us connected, however they can be a distraction.",
        "If I had studied, I would have passed.",
        "I wish I could fly.",
        "It was a piece of cake."
      ],
      "explicacion": "'However' introduce un contraste formal."
    },
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed. (Practice 4)",
      "traduccion": "Si hubiera estudiado más duro, habría aprobado.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "would",
        "did"
      ],
      "explicacion": "Third Conditional: If + had + participio, would have + participio."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to",
      "pregunta": "I am used to ___ early for school. (Practice 4)",
      "traduccion": "Estoy acostumbrado a despertarme temprano.",
      "respuesta": "waking up",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken"
      ],
      "explicacion": "'Be used to' va seguido de gerundio ('-ing')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Idioms",
      "pregunta": "Passing the exam was a ___! It was super easy. (Practice 4)",
      "traduccion": "¡Aprobar el examen fue pan comido!",
      "respuesta": "piece of cake",
      "opciones": [
        "piece of cake",
        "break a leg",
        "under the weather",
        "once in a blue moon"
      ],
      "explicacion": "'A piece of cake' significa algo muy fácil."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: What are the pros and cons of social media? (Practice 4)",
      "traduccion": "Responde: ¿Cuáles son los pros y contras de las redes sociales?",
      "respuesta": "They keep us connected, however they can be a distraction.",
      "opciones": [
        "They keep us connected, however they can be a distraction.",
        "If I had studied, I would have passed.",
        "I wish I could fly.",
        "It was a piece of cake."
      ],
      "explicacion": "'However' introduce un contraste formal."
    },
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed. (Practice 5)",
      "traduccion": "Si hubiera estudiado más duro, habría aprobado.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "would",
        "did"
      ],
      "explicacion": "Third Conditional: If + had + participio, would have + participio."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to",
      "pregunta": "I am used to ___ early for school. (Practice 5)",
      "traduccion": "Estoy acostumbrado a despertarme temprano.",
      "respuesta": "waking up",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken"
      ],
      "explicacion": "'Be used to' va seguido de gerundio ('-ing')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Idioms",
      "pregunta": "Passing the exam was a ___! It was super easy. (Practice 5)",
      "traduccion": "¡Aprobar el examen fue pan comido!",
      "respuesta": "piece of cake",
      "opciones": [
        "piece of cake",
        "break a leg",
        "under the weather",
        "once in a blue moon"
      ],
      "explicacion": "'A piece of cake' significa algo muy fácil."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: What are the pros and cons of social media? (Practice 5)",
      "traduccion": "Responde: ¿Cuáles son los pros y contras de las redes sociales?",
      "respuesta": "They keep us connected, however they can be a distraction.",
      "opciones": [
        "They keep us connected, however they can be a distraction.",
        "If I had studied, I would have passed.",
        "I wish I could fly.",
        "It was a piece of cake."
      ],
      "explicacion": "'However' introduce un contraste formal."
    },
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed. (Practice 6)",
      "traduccion": "Si hubiera estudiado más duro, habría aprobado.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "would",
        "did"
      ],
      "explicacion": "Third Conditional: If + had + participio, would have + participio."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to",
      "pregunta": "I am used to ___ early for school. (Practice 6)",
      "traduccion": "Estoy acostumbrado a despertarme temprano.",
      "respuesta": "waking up",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken"
      ],
      "explicacion": "'Be used to' va seguido de gerundio ('-ing')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Idioms",
      "pregunta": "Passing the exam was a ___! It was super easy. (Practice 6)",
      "traduccion": "¡Aprobar el examen fue pan comido!",
      "respuesta": "piece of cake",
      "opciones": [
        "piece of cake",
        "break a leg",
        "under the weather",
        "once in a blue moon"
      ],
      "explicacion": "'A piece of cake' significa algo muy fácil."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: What are the pros and cons of social media? (Practice 6)",
      "traduccion": "Responde: ¿Cuáles son los pros y contras de las redes sociales?",
      "respuesta": "They keep us connected, however they can be a distraction.",
      "opciones": [
        "They keep us connected, however they can be a distraction.",
        "If I had studied, I would have passed.",
        "I wish I could fly.",
        "It was a piece of cake."
      ],
      "explicacion": "'However' introduce un contraste formal."
    },
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed. (Practice 7)",
      "traduccion": "Si hubiera estudiado más duro, habría aprobado.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "would",
        "did"
      ],
      "explicacion": "Third Conditional: If + had + participio, would have + participio."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to",
      "pregunta": "I am used to ___ early for school. (Practice 7)",
      "traduccion": "Estoy acostumbrado a despertarme temprano.",
      "respuesta": "waking up",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken"
      ],
      "explicacion": "'Be used to' va seguido de gerundio ('-ing')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Idioms",
      "pregunta": "Passing the exam was a ___! It was super easy. (Practice 7)",
      "traduccion": "¡Aprobar el examen fue pan comido!",
      "respuesta": "piece of cake",
      "opciones": [
        "piece of cake",
        "break a leg",
        "under the weather",
        "once in a blue moon"
      ],
      "explicacion": "'A piece of cake' significa algo muy fácil."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: What are the pros and cons of social media? (Practice 7)",
      "traduccion": "Responde: ¿Cuáles son los pros y contras de las redes sociales?",
      "respuesta": "They keep us connected, however they can be a distraction.",
      "opciones": [
        "They keep us connected, however they can be a distraction.",
        "If I had studied, I would have passed.",
        "I wish I could fly.",
        "It was a piece of cake."
      ],
      "explicacion": "'However' introduce un contraste formal."
    },
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed. (Practice 8)",
      "traduccion": "Si hubiera estudiado más duro, habría aprobado.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "would",
        "did"
      ],
      "explicacion": "Third Conditional: If + had + participio, would have + participio."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to",
      "pregunta": "I am used to ___ early for school. (Practice 8)",
      "traduccion": "Estoy acostumbrado a despertarme temprano.",
      "respuesta": "waking up",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken"
      ],
      "explicacion": "'Be used to' va seguido de gerundio ('-ing')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Idioms",
      "pregunta": "Passing the exam was a ___! It was super easy. (Practice 8)",
      "traduccion": "¡Aprobar el examen fue pan comido!",
      "respuesta": "piece of cake",
      "opciones": [
        "piece of cake",
        "break a leg",
        "under the weather",
        "once in a blue moon"
      ],
      "explicacion": "'A piece of cake' significa algo muy fácil."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: What are the pros and cons of social media? (Practice 8)",
      "traduccion": "Responde: ¿Cuáles son los pros y contras de las redes sociales?",
      "respuesta": "They keep us connected, however they can be a distraction.",
      "opciones": [
        "They keep us connected, however they can be a distraction.",
        "If I had studied, I would have passed.",
        "I wish I could fly.",
        "It was a piece of cake."
      ],
      "explicacion": "'However' introduce un contraste formal."
    },
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed. (Practice 9)",
      "traduccion": "Si hubiera estudiado más duro, habría aprobado.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "would",
        "did"
      ],
      "explicacion": "Third Conditional: If + had + participio, would have + participio."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to",
      "pregunta": "I am used to ___ early for school. (Practice 9)",
      "traduccion": "Estoy acostumbrado a despertarme temprano.",
      "respuesta": "waking up",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken"
      ],
      "explicacion": "'Be used to' va seguido de gerundio ('-ing')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Idioms",
      "pregunta": "Passing the exam was a ___! It was super easy. (Practice 9)",
      "traduccion": "¡Aprobar el examen fue pan comido!",
      "respuesta": "piece of cake",
      "opciones": [
        "piece of cake",
        "break a leg",
        "under the weather",
        "once in a blue moon"
      ],
      "explicacion": "'A piece of cake' significa algo muy fácil."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: What are the pros and cons of social media? (Practice 9)",
      "traduccion": "Responde: ¿Cuáles son los pros y contras de las redes sociales?",
      "respuesta": "They keep us connected, however they can be a distraction.",
      "opciones": [
        "They keep us connected, however they can be a distraction.",
        "If I had studied, I would have passed.",
        "I wish I could fly.",
        "It was a piece of cake."
      ],
      "explicacion": "'However' introduce un contraste formal."
    },
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed. (Practice 10)",
      "traduccion": "Si hubiera estudiado más duro, habría aprobado.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "would",
        "did"
      ],
      "explicacion": "Third Conditional: If + had + participio, would have + participio."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to",
      "pregunta": "I am used to ___ early for school. (Practice 10)",
      "traduccion": "Estoy acostumbrado a despertarme temprano.",
      "respuesta": "waking up",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken"
      ],
      "explicacion": "'Be used to' va seguido de gerundio ('-ing')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Idioms",
      "pregunta": "Passing the exam was a ___! It was super easy. (Practice 10)",
      "traduccion": "¡Aprobar el examen fue pan comido!",
      "respuesta": "piece of cake",
      "opciones": [
        "piece of cake",
        "break a leg",
        "under the weather",
        "once in a blue moon"
      ],
      "explicacion": "'A piece of cake' significa algo muy fácil."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: What are the pros and cons of social media? (Practice 10)",
      "traduccion": "Responde: ¿Cuáles son los pros y contras de las redes sociales?",
      "respuesta": "They keep us connected, however they can be a distraction.",
      "opciones": [
        "They keep us connected, however they can be a distraction.",
        "If I had studied, I would have passed.",
        "I wish I could fly.",
        "It was a piece of cake."
      ],
      "explicacion": "'However' introduce un contraste formal."
    },
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed. (Practice 11)",
      "traduccion": "Si hubiera estudiado más duro, habría aprobado.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "would",
        "did"
      ],
      "explicacion": "Third Conditional: If + had + participio, would have + participio."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to",
      "pregunta": "I am used to ___ early for school. (Practice 11)",
      "traduccion": "Estoy acostumbrado a despertarme temprano.",
      "respuesta": "waking up",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken"
      ],
      "explicacion": "'Be used to' va seguido de gerundio ('-ing')."
    },
    {
      "modalidad": "seleccion",
      "tema": "Idioms",
      "pregunta": "Passing the exam was a ___! It was super easy. (Practice 11)",
      "traduccion": "¡Aprobar el examen fue pan comido!",
      "respuesta": "piece of cake",
      "opciones": [
        "piece of cake",
        "break a leg",
        "under the weather",
        "once in a blue moon"
      ],
      "explicacion": "'A piece of cake' significa algo muy fácil."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Diagnosis",
      "pregunta": "Answer: What are the pros and cons of social media? (Practice 11)",
      "traduccion": "Responde: ¿Cuáles son los pros y contras de las redes sociales?",
      "respuesta": "They keep us connected, however they can be a distraction.",
      "opciones": [
        "They keep us connected, however they can be a distraction.",
        "If I had studied, I would have passed.",
        "I wish I could fly.",
        "It was a piece of cake."
      ],
      "explicacion": "'However' introduce un contraste formal."
    },
    {
      "modalidad": "completar",
      "tema": "Third Conditional",
      "pregunta": "If I ___ studied harder, I would have passed. (Practice 12)",
      "traduccion": "Si hubiera estudiado más duro, habría aprobado.",
      "respuesta": "had",
      "opciones": [
        "had",
        "have",
        "would",
        "did"
      ],
      "explicacion": "Third Conditional: If + had + participio, would have + participio."
    },
    {
      "modalidad": "seleccion",
      "tema": "Be used to",
      "pregunta": "I am used to ___ early for school. (Practice 12)",
      "traduccion": "Estoy acostumbrado a despertarme temprano.",
      "respuesta": "waking up",
      "opciones": [
        "waking up",
        "wake up",
        "woke up",
        "waken"
      ],
      "explicacion": "'Be used to' va seguido de gerundio ('-ing')."
    }
  ],
  "3.º Bachillerato": [
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school.",
      "traduccion": "Para el próximo julio, me habré graduado.",
      "respuesta": "will have",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going"
      ],
      "explicacion": "Future Perfect: 'will have + participio pasado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that exercise improves mental health.",
      "traduccion": "Se cree que el ejercicio mejora la salud mental.",
      "respuesta": "believed",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ],
      "explicacion": "Estructura académica impersonal: 'It is believed that...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Phrasal Verbs",
      "pregunta": "We need to ___ a creative solution.",
      "traduccion": "Necesitamos idear una solución creativa.",
      "respuesta": "come up with",
      "opciones": [
        "come up with",
        "put up with",
        "get away with",
        "run out of"
      ],
      "explicacion": "'Come up with' significa proponer o idear."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Answer: Where do you see yourself in five years?",
      "traduccion": "Responde: ¿Dónde te ves en cinco años?",
      "respuesta": "In five years, I will have completed my university degree.",
      "opciones": [
        "In five years, I will have completed my university degree.",
        "I graduated yesterday.",
        "What I need is rest.",
        "Notwithstanding the cost, we bought it."
      ],
      "explicacion": "Respuesta profesional usando Future Perfect."
    },
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school.",
      "traduccion": "Para el próximo julio, me habré graduado.",
      "respuesta": "will have",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going"
      ],
      "explicacion": "Future Perfect: 'will have + participio pasado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that exercise improves mental health.",
      "traduccion": "Se cree que el ejercicio mejora la salud mental.",
      "respuesta": "believed",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ],
      "explicacion": "Estructura académica impersonal: 'It is believed that...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Phrasal Verbs",
      "pregunta": "We need to ___ a creative solution.",
      "traduccion": "Necesitamos idear una solución creativa.",
      "respuesta": "come up with",
      "opciones": [
        "come up with",
        "put up with",
        "get away with",
        "run out of"
      ],
      "explicacion": "'Come up with' significa proponer o idear."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Answer: Where do you see yourself in five years?",
      "traduccion": "Responde: ¿Dónde te ves en cinco años?",
      "respuesta": "In five years, I will have completed my university degree.",
      "opciones": [
        "In five years, I will have completed my university degree.",
        "I graduated yesterday.",
        "What I need is rest.",
        "Notwithstanding the cost, we bought it."
      ],
      "explicacion": "Respuesta profesional usando Future Perfect."
    },
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school. (Practice 2)",
      "traduccion": "Para el próximo julio, me habré graduado.",
      "respuesta": "will have",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going"
      ],
      "explicacion": "Future Perfect: 'will have + participio pasado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that exercise improves mental health. (Practice 2)",
      "traduccion": "Se cree que el ejercicio mejora la salud mental.",
      "respuesta": "believed",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ],
      "explicacion": "Estructura académica impersonal: 'It is believed that...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Phrasal Verbs",
      "pregunta": "We need to ___ a creative solution. (Practice 2)",
      "traduccion": "Necesitamos idear una solución creativa.",
      "respuesta": "come up with",
      "opciones": [
        "come up with",
        "put up with",
        "get away with",
        "run out of"
      ],
      "explicacion": "'Come up with' significa proponer o idear."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Answer: Where do you see yourself in five years? (Practice 2)",
      "traduccion": "Responde: ¿Dónde te ves en cinco años?",
      "respuesta": "In five years, I will have completed my university degree.",
      "opciones": [
        "In five years, I will have completed my university degree.",
        "I graduated yesterday.",
        "What I need is rest.",
        "Notwithstanding the cost, we bought it."
      ],
      "explicacion": "Respuesta profesional usando Future Perfect."
    },
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school. (Practice 3)",
      "traduccion": "Para el próximo julio, me habré graduado.",
      "respuesta": "will have",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going"
      ],
      "explicacion": "Future Perfect: 'will have + participio pasado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that exercise improves mental health. (Practice 3)",
      "traduccion": "Se cree que el ejercicio mejora la salud mental.",
      "respuesta": "believed",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ],
      "explicacion": "Estructura académica impersonal: 'It is believed that...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Phrasal Verbs",
      "pregunta": "We need to ___ a creative solution. (Practice 3)",
      "traduccion": "Necesitamos idear una solución creativa.",
      "respuesta": "come up with",
      "opciones": [
        "come up with",
        "put up with",
        "get away with",
        "run out of"
      ],
      "explicacion": "'Come up with' significa proponer o idear."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Answer: Where do you see yourself in five years? (Practice 3)",
      "traduccion": "Responde: ¿Dónde te ves en cinco años?",
      "respuesta": "In five years, I will have completed my university degree.",
      "opciones": [
        "In five years, I will have completed my university degree.",
        "I graduated yesterday.",
        "What I need is rest.",
        "Notwithstanding the cost, we bought it."
      ],
      "explicacion": "Respuesta profesional usando Future Perfect."
    },
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school. (Practice 4)",
      "traduccion": "Para el próximo julio, me habré graduado.",
      "respuesta": "will have",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going"
      ],
      "explicacion": "Future Perfect: 'will have + participio pasado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that exercise improves mental health. (Practice 4)",
      "traduccion": "Se cree que el ejercicio mejora la salud mental.",
      "respuesta": "believed",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ],
      "explicacion": "Estructura académica impersonal: 'It is believed that...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Phrasal Verbs",
      "pregunta": "We need to ___ a creative solution. (Practice 4)",
      "traduccion": "Necesitamos idear una solución creativa.",
      "respuesta": "come up with",
      "opciones": [
        "come up with",
        "put up with",
        "get away with",
        "run out of"
      ],
      "explicacion": "'Come up with' significa proponer o idear."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Answer: Where do you see yourself in five years? (Practice 4)",
      "traduccion": "Responde: ¿Dónde te ves en cinco años?",
      "respuesta": "In five years, I will have completed my university degree.",
      "opciones": [
        "In five years, I will have completed my university degree.",
        "I graduated yesterday.",
        "What I need is rest.",
        "Notwithstanding the cost, we bought it."
      ],
      "explicacion": "Respuesta profesional usando Future Perfect."
    },
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school. (Practice 5)",
      "traduccion": "Para el próximo julio, me habré graduado.",
      "respuesta": "will have",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going"
      ],
      "explicacion": "Future Perfect: 'will have + participio pasado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that exercise improves mental health. (Practice 5)",
      "traduccion": "Se cree que el ejercicio mejora la salud mental.",
      "respuesta": "believed",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ],
      "explicacion": "Estructura académica impersonal: 'It is believed that...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Phrasal Verbs",
      "pregunta": "We need to ___ a creative solution. (Practice 5)",
      "traduccion": "Necesitamos idear una solución creativa.",
      "respuesta": "come up with",
      "opciones": [
        "come up with",
        "put up with",
        "get away with",
        "run out of"
      ],
      "explicacion": "'Come up with' significa proponer o idear."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Answer: Where do you see yourself in five years? (Practice 5)",
      "traduccion": "Responde: ¿Dónde te ves en cinco años?",
      "respuesta": "In five years, I will have completed my university degree.",
      "opciones": [
        "In five years, I will have completed my university degree.",
        "I graduated yesterday.",
        "What I need is rest.",
        "Notwithstanding the cost, we bought it."
      ],
      "explicacion": "Respuesta profesional usando Future Perfect."
    },
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school. (Practice 6)",
      "traduccion": "Para el próximo julio, me habré graduado.",
      "respuesta": "will have",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going"
      ],
      "explicacion": "Future Perfect: 'will have + participio pasado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that exercise improves mental health. (Practice 6)",
      "traduccion": "Se cree que el ejercicio mejora la salud mental.",
      "respuesta": "believed",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ],
      "explicacion": "Estructura académica impersonal: 'It is believed that...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Phrasal Verbs",
      "pregunta": "We need to ___ a creative solution. (Practice 6)",
      "traduccion": "Necesitamos idear una solución creativa.",
      "respuesta": "come up with",
      "opciones": [
        "come up with",
        "put up with",
        "get away with",
        "run out of"
      ],
      "explicacion": "'Come up with' significa proponer o idear."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Answer: Where do you see yourself in five years? (Practice 6)",
      "traduccion": "Responde: ¿Dónde te ves en cinco años?",
      "respuesta": "In five years, I will have completed my university degree.",
      "opciones": [
        "In five years, I will have completed my university degree.",
        "I graduated yesterday.",
        "What I need is rest.",
        "Notwithstanding the cost, we bought it."
      ],
      "explicacion": "Respuesta profesional usando Future Perfect."
    },
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school. (Practice 7)",
      "traduccion": "Para el próximo julio, me habré graduado.",
      "respuesta": "will have",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going"
      ],
      "explicacion": "Future Perfect: 'will have + participio pasado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that exercise improves mental health. (Practice 7)",
      "traduccion": "Se cree que el ejercicio mejora la salud mental.",
      "respuesta": "believed",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ],
      "explicacion": "Estructura académica impersonal: 'It is believed that...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Phrasal Verbs",
      "pregunta": "We need to ___ a creative solution. (Practice 7)",
      "traduccion": "Necesitamos idear una solución creativa.",
      "respuesta": "come up with",
      "opciones": [
        "come up with",
        "put up with",
        "get away with",
        "run out of"
      ],
      "explicacion": "'Come up with' significa proponer o idear."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Answer: Where do you see yourself in five years? (Practice 7)",
      "traduccion": "Responde: ¿Dónde te ves en cinco años?",
      "respuesta": "In five years, I will have completed my university degree.",
      "opciones": [
        "In five years, I will have completed my university degree.",
        "I graduated yesterday.",
        "What I need is rest.",
        "Notwithstanding the cost, we bought it."
      ],
      "explicacion": "Respuesta profesional usando Future Perfect."
    },
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school. (Practice 8)",
      "traduccion": "Para el próximo julio, me habré graduado.",
      "respuesta": "will have",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going"
      ],
      "explicacion": "Future Perfect: 'will have + participio pasado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that exercise improves mental health. (Practice 8)",
      "traduccion": "Se cree que el ejercicio mejora la salud mental.",
      "respuesta": "believed",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ],
      "explicacion": "Estructura académica impersonal: 'It is believed that...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Phrasal Verbs",
      "pregunta": "We need to ___ a creative solution. (Practice 8)",
      "traduccion": "Necesitamos idear una solución creativa.",
      "respuesta": "come up with",
      "opciones": [
        "come up with",
        "put up with",
        "get away with",
        "run out of"
      ],
      "explicacion": "'Come up with' significa proponer o idear."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Answer: Where do you see yourself in five years? (Practice 8)",
      "traduccion": "Responde: ¿Dónde te ves en cinco años?",
      "respuesta": "In five years, I will have completed my university degree.",
      "opciones": [
        "In five years, I will have completed my university degree.",
        "I graduated yesterday.",
        "What I need is rest.",
        "Notwithstanding the cost, we bought it."
      ],
      "explicacion": "Respuesta profesional usando Future Perfect."
    },
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school. (Practice 9)",
      "traduccion": "Para el próximo julio, me habré graduado.",
      "respuesta": "will have",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going"
      ],
      "explicacion": "Future Perfect: 'will have + participio pasado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that exercise improves mental health. (Practice 9)",
      "traduccion": "Se cree que el ejercicio mejora la salud mental.",
      "respuesta": "believed",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ],
      "explicacion": "Estructura académica impersonal: 'It is believed that...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Phrasal Verbs",
      "pregunta": "We need to ___ a creative solution. (Practice 9)",
      "traduccion": "Necesitamos idear una solución creativa.",
      "respuesta": "come up with",
      "opciones": [
        "come up with",
        "put up with",
        "get away with",
        "run out of"
      ],
      "explicacion": "'Come up with' significa proponer o idear."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Answer: Where do you see yourself in five years? (Practice 9)",
      "traduccion": "Responde: ¿Dónde te ves en cinco años?",
      "respuesta": "In five years, I will have completed my university degree.",
      "opciones": [
        "In five years, I will have completed my university degree.",
        "I graduated yesterday.",
        "What I need is rest.",
        "Notwithstanding the cost, we bought it."
      ],
      "explicacion": "Respuesta profesional usando Future Perfect."
    },
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school. (Practice 10)",
      "traduccion": "Para el próximo julio, me habré graduado.",
      "respuesta": "will have",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going"
      ],
      "explicacion": "Future Perfect: 'will have + participio pasado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that exercise improves mental health. (Practice 10)",
      "traduccion": "Se cree que el ejercicio mejora la salud mental.",
      "respuesta": "believed",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ],
      "explicacion": "Estructura académica impersonal: 'It is believed that...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Phrasal Verbs",
      "pregunta": "We need to ___ a creative solution. (Practice 10)",
      "traduccion": "Necesitamos idear una solución creativa.",
      "respuesta": "come up with",
      "opciones": [
        "come up with",
        "put up with",
        "get away with",
        "run out of"
      ],
      "explicacion": "'Come up with' significa proponer o idear."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Answer: Where do you see yourself in five years? (Practice 10)",
      "traduccion": "Responde: ¿Dónde te ves en cinco años?",
      "respuesta": "In five years, I will have completed my university degree.",
      "opciones": [
        "In five years, I will have completed my university degree.",
        "I graduated yesterday.",
        "What I need is rest.",
        "Notwithstanding the cost, we bought it."
      ],
      "explicacion": "Respuesta profesional usando Future Perfect."
    },
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school. (Practice 11)",
      "traduccion": "Para el próximo julio, me habré graduado.",
      "respuesta": "will have",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going"
      ],
      "explicacion": "Future Perfect: 'will have + participio pasado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that exercise improves mental health. (Practice 11)",
      "traduccion": "Se cree que el ejercicio mejora la salud mental.",
      "respuesta": "believed",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ],
      "explicacion": "Estructura académica impersonal: 'It is believed that...'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Phrasal Verbs",
      "pregunta": "We need to ___ a creative solution. (Practice 11)",
      "traduccion": "Necesitamos idear una solución creativa.",
      "respuesta": "come up with",
      "opciones": [
        "come up with",
        "put up with",
        "get away with",
        "run out of"
      ],
      "explicacion": "'Come up with' significa proponer o idear."
    },
    {
      "modalidad": "oral",
      "tema": "Oral Job Interview",
      "pregunta": "Answer: Where do you see yourself in five years? (Practice 11)",
      "traduccion": "Responde: ¿Dónde te ves en cinco años?",
      "respuesta": "In five years, I will have completed my university degree.",
      "opciones": [
        "In five years, I will have completed my university degree.",
        "I graduated yesterday.",
        "What I need is rest.",
        "Notwithstanding the cost, we bought it."
      ],
      "explicacion": "Respuesta profesional usando Future Perfect."
    },
    {
      "modalidad": "seleccion",
      "tema": "Future Perfect",
      "pregunta": "By next July, I ___ graduated from high school. (Practice 12)",
      "traduccion": "Para el próximo julio, me habré graduado.",
      "respuesta": "will have",
      "opciones": [
        "will have",
        "will be",
        "have",
        "am going"
      ],
      "explicacion": "Future Perfect: 'will have + participio pasado'."
    },
    {
      "modalidad": "seleccion",
      "tema": "Academic Reporting",
      "pregunta": "It is ___ that exercise improves mental health. (Practice 12)",
      "traduccion": "Se cree que el ejercicio mejora la salud mental.",
      "respuesta": "believed",
      "opciones": [
        "believed",
        "believe",
        "believing",
        "to believe"
      ],
      "explicacion": "Estructura académica impersonal: 'It is believed that...'."
    }
  ]
};
