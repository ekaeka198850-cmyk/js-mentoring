const age = 15;
const isStudent = true;
const isEvening = false;

let price = 15;

if (age < 12) {
    price = 8;
} else if (age >= 65) {
    price = 10;
} else if (isStudent) {
    price = 11;
}

if (isEvening) {
    price += 3;
}
console.log(`ბილეთის ფასი: ${price} ლარი`);