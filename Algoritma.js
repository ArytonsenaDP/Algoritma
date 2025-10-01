const prompt = require ("prompt-sync")({sigint : true})
let x = Number(prompt(`input angka 1: `))
let y = Number(prompt(`input angka 2: `))
// Cara ke-1, dengan menambah 1 variable baru
let z = y
y = z 
x = z

//Cara ke-2, dengan aritmatika
x = x + y
y = x - y
x = x - y

// Cara ke-3, dengan XOR
x = x ^ y
y = x ^ y
x = x ^ y

console.log(`${x}, ${y} `)