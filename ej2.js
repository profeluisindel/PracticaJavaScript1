const precioOriginal = 150;
const descuento = 20;

const montoDescuento = (precioOriginal * descuento) / 100;
const precioFinal = precioOriginal - montoDescuento;

console.log(`Precio original: $${precioOriginal}`);
console.log(`Descuento (${descuento}%): $${montoDescuento}`);
console.log(`Precio final: $${precioFinal}`);