// js/script.js

// Esperar a que cargue el DOM
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('runPart1').addEventListener('click', parte1);
  document.getElementById('runPart2').addEventListener('click', parte2);
  document.getElementById('runPart3').addEventListener('click', parte3);
});

/* -------------------------
   Parte 1: Declaración de variables y tipos
   ------------------------- */
function parte1() {
  // Declarar variables
  let nombre = "Ana Gómez";          // string
  let edad = 22;                     // number
  let esEstudiante = true;           // boolean

  // Mostrar en consola
  console.log("Parte 1 - Valores iniciales:");
  console.log("nombre:", nombre);
  console.log("edad:", edad);
  console.log("esEstudiante:", esEstudiante);

  // Mostrar en la UI
  const out = [];
  out.push(nombre: ${nombre} (tipo: ${typeof nombre}));
  out.push(edad: ${edad} (tipo: ${typeof edad}));
  out.push(esEstudiante: ${esEstudiante} (tipo: ${typeof esEstudiante}));

  // Cambiar valores
  nombre = "Carlos Pérez";
  edad = 30;
  esEstudiante = false;

  console.log("Parte 1 - Valores después de cambiar:");
  console.log("nombre:", nombre);
  console.log("edad:", edad);
  console.log("esEstudiante:", esEstudiante);

  out.push("--- después de cambiar ---");
  out.push(nombre: ${nombre});
  out.push(edad: ${edad});
  out.push(esEstudiante: ${esEstudiante});

  document.getElementById('outputPart1').textContent = out.join("\n");
}

/* -------------------------
   Parte 2: Operaciones matemáticas y comparación
   ------------------------- */
function parte2() {
  // Declarar variables numéricas
  const a = 12;
  const b = 5;

  // Operaciones aritméticas
  const suma = a + b;
  const resta = a - b;
  const mult = a * b;
  const div = a / b;
  const mod = a % b; // resto

  // Comparaciones
  const eqLoose = (a == b);   // == comparación suelta
  const eqStrict = (a === b); // === comparación estricta
  const mayor = a > b;
  const menor = a < b;
  const mayorIgual = a >= b;
  const menorIgual = a <= b;

  console.log("Parte 2 - Operaciones:");
  console.log({ a, b, suma, resta, mult, div, mod });
  console.log("Comparaciones:", { eqLoose, eqStrict, mayor, menor, mayorIgual, menorIgual });

  const out = [
    a = ${a}, b = ${b},
    suma: ${suma},
    resta: ${resta},
    multiplicación: ${mult},
    división: ${div},
    módulo (resto): ${mod},
    '--- comparaciones ---',
    a == b? ${eqLoose},
    a === b? ${eqStrict},
    a > b? ${mayor},
    a < b? ${menor},
    a >= b? ${mayorIgual},
    a <= b? ${menorIgual}
  ];

  document.getElementById('outputPart2').textContent = out.join("\n");
}

/* -------------------------
   Parte 3: Operadores lógicos y concatenación / template literals
   ------------------------- */
function parte3() {
  // Variables booleanas
  const esMayorDeEdad = true;  // por ejemplo: edad >= 18
  const tieneLicencia = false; // si tiene licencia de conducir

  // Usando operadores lógicos
  const puedeConducirAND = esMayorDeEdad && tieneLicencia; // necesita ambas condiciones
  const puedeConducirOR = esMayorDeEdad || tieneLicencia;  // al menos una

  // Usar concatenación y template literals
  const nombreUsuario = "María";
  // concatenación tradicional
  const mensajeConcat = "Hola " + nombreUsuario + ", ¿puedes conducir? " + (puedeConducirAND ? "Sí" : "No");
  // template literal (recomendado)
  const mensajeTemplate = Hola ${nombreUsuario}, esMayorDeEdad: ${esMayorDeEdad}, tieneLicencia: ${tieneLicencia}. Puede conducir (AND): ${puedeConducirAND}.;