// --- HOLA MUNDO ---
// Por consola
console.log("Hello World");
// En el documento
document.write("<h1>Hello World</h1>");

// --- MENSAJES DE CONSOLA ---
console.error("La aplicación ha fallado");
// console.table() o console.time() son otros mencionados


// --- TIPOS DE DATOS ---

// Strings (Cadenas de caracteres)
"Esto es un string"
'Esto también es un string'

// Numbers
14
14.3
-20

// Booleans (Lógicos)
true
false

// Arrays (Listas / Arreglos)
['ryan', 'joe', 'marta']
[1, 2, 3]
[true, false, true]

// Objects (Objetos - Par Clave:Valor)
/* 
{
    "username": "ryan",
    "score": 70.4,
    "hours": 14,
    "professional": true
}
*/


// --- VARIABLES Y CONSTANTES ---
var nameUser = "john"; // Forma antigua
let lastName = "carter"; // Forma moderna (recomendada)
const PI = 3.1415; // Valor que no cambia

// Reasignación de variable
nameUser = "pepe";

// Camel Case (Convención de nombres)
let nombreDePersona = "Gordon";


// --- COMENTARIOS ---
// Comentario de una sola línea
/* 
   Comentario 
   de múltiples 
   líneas 
*/


// --- OPERADORES ---
let numberOne = 100;
let numberTwo = 500;

let resultSum = numberOne + numberTwo; // Suma
let resultMult = numberOne * numberTwo; // Multiplicación
let name = "Joe";
let last = "McMillan";
let completeName = name + " " + last; // Concatenación de strings

// Comparación
let comparacion = numberOne > numberTwo; // false


// --- CONTROL DE FLUJO (CONDICIONALES) ---

// Ejemplo: Login
let passwordDB = "pepe123";
let input = "pepe123";
let result = input == passwordDB;

if (result === true) {
    console.log("Login correcto");
} else {
    console.log("Contraseña incorrecta");
}

// Ejemplo: Score
let score = 70;
if (score > 30) {
    console.log("Necesitas practicar más");
} else if (score > 15) {
    console.log("Estás mejorando");
} else {
    console.log("Sigue el tutorial");
}

// Ejemplo: Switch (Tipo de tarjeta)
let typeCard = "Debit Card";
switch (typeCard) {
    case "Debit Card":
        console.log("Esta es una tarjeta de débito");
        break;
    case "Credit Card":
        console.log("Esta es una tarjeta de crédito");
        break;
    default:
        console.log("No tienes tarjeta");
        break;
}


// --- ITERADORES (BUCLES) ---

// Bucle While
let count = 1;
while (count <= 50) {
    console.log(count);
    count++; // Incremento: suma 1 en cada vuelta
}

// Bucle For (Recorrer arreglos)
let names = ['ryan', 'joe', 'marta'];

for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
}


// --- FUNCIONES ---

// Definición de función
function greetings(personName) {
    console.log("Hello " + personName);
}

// Ejecución/Llamada
greetings("Marcus");
greetings("Ryan");

// Función para sumar
function add(n1, n2) {
    console.log(n1 + n2);
}

add(3, 2);    // Resultado: 5
add(100, 300); // Resultado: 400