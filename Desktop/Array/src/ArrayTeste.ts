import { ArraySimples } from "./ArraySimples";

// a) Array vazio
const arrayVazio = new ArraySimples<number>([]);
console.log("a) Array vazio:", arrayVazio.removeDuplicados()); 
// Saída: []

// b) Array com todos os elementos iguais
const arrayIguais = new ArraySimples<number>([7, 7, 7, 7, 7]);
console.log("b) Todos iguais:", arrayIguais.removeDuplicados()); 
// Saída: [7]

// c) Array com elementos repetidos aleatoriamente
const arrayAleatorio = new ArraySimples<number>([1, 3, 2, 3, 4, 1, 5]);
console.log("c) Repetidos aleatórios:", arrayAleatorio.removeDuplicados()); 
// Saída: [1, 3, 2, 4, 5]

// d) Array com tipos primitivos diferentes e repetidos
const arrayMisto = new ArraySimples<(string | number | boolean)>([1, "a", true, "a", 1, false, true]);
console.log("d) Tipos primitivos mistos:", arrayMisto.removeDuplicados()); 
// Saída: [1, "a", true, false]
