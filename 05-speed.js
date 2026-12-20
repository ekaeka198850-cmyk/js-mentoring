const spead = 115;
const limit = 80;
const over = spead - limit;

if (over <= 0) {
    console.log("ჯარიმა არ არის");
    } else if (over <= 15) {
console.log("მსუბუქი ჯარიმა");
    } else if (over <= 40) {
     console.log("საშუალო ჯარიმა");   
    } else {
        console.log("მძიმე ჯარიმა / ლიშენიის რისკი");
    }