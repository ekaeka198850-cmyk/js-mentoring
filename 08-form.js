const fullName = "ეკა";
const email = "eka@example.com";
const agreedToTerm = true;

if (!fullName.trim()) {
    console.log("შეავსე სახელის ველი");
} else if (!email.includes("@")) {
    console.log("შეიყვანე სწორი ელფოსტა");
} else if (!agreedToTerm) {
    console.log("დაეთანხმე წესებსა და პირობებს");
} else {
    console.log("ფორმა წარმატებით გაიგზავნა");
}