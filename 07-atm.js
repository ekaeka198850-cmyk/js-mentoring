const correctPin = "1234";
const enteredPin = "1234";
const balance = 250;
const withdrawAmount = 100;

if (enteredPin === correctPin) {
    if (withdrawAmount <= balance) {
        console.log(`გაიცა ${withdrawAmount} ლარი. დარჩენილი ბალანსი: ${balance - withdrawAmount}`);
    } else {
        console.log("არასაკმარისი ბალანსი");
    }
} else {
    console.log("არასწორი PIN კოდი");
}