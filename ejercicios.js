// GUÍA DE EJERCICIOS BÁSICOS DE JAVASCRIPT
// Estudiante: Gustavo Palacios

// Ejercicio 01: Mi primera presentación
const nombre = "Gustavo Palacios";
let edad = 37;
console.log(`Hola, mi nombre es ${nombre} y tengo ${edad} años.`);

// Ejercicio 02: Calculadora de precio con descuento
const precioOriginal = 150;
const descuento = 20; 
const montoDescuento = (precioOriginal * descuento) / 100;
const precioFinal = precioOriginal - montoDescuento;

console.log(`Precio original: $${precioOriginal}`);
console.log(`Descuento (${descuento}%): $${montoDescuento}`);
console.log(`Precio final: $${precioFinal}`);

// Ejercicio 03: ¿Es mayor de edad?
let edadPersona = 16; 
if (edadPersona >= 18) {
  console.log('La persona es mayor de edad.');
} else {
  console.log('La persona es menor de edad.');
}

// Ejercicio 04: Clasificador de notas
let nota = 7;
if (nota >= 9) {
  console.log('Excelente');
} else if (nota >= 7) {
  console.log('Bueno');
} else if (nota >= 5) {
  console.log('Regular');
} else {
  console.log('Reprobado');
}

// Ejercicio 05: Día de la semana
let dia = 3;
switch (dia) {
  case 1: console.log('Lunes'); break;
  case 2: console.log('Martes'); break;
  case 3: console.log('Miércoles'); break;
  case 4: console.log('Jueves'); break;
  case 5: console.log('Viernes'); break;
  case 6: console.log('Sábado'); break;
  case 7: console.log('Domingo'); break;
  default: console.log('Día inválido');
}

// Ejercicio 06: Contando hasta 10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Ejercicio 07: Suma acumulada
let suma = 0;
for (let i = 1; i <= 100; i++) {
  suma += i;
}
console.log(`La suma de 1 a 100 es: ${suma}`);

// Ejercicio 08: Cuenta regresiva
let contador = 5;
while (contador >= 1) {
  console.log(contador);
  contador--;
}
console.log('¡Despegue!');
