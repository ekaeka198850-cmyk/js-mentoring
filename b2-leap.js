const year = 2000;

const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

if (isLeap) {
    console.log(`${year} ნაკიანი წელია`);
} else {
    console.log(`${year} არ არის ნაკიანი წელი`);
}