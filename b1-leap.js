const year = 2024;
const isLeap = year % 4 === 0;

if (isLeap) {
    console.log(`${year} ნაკიანი წელია (მარტივი შემოწმებით)`);
} else {
    console.log(`${year} არ არის ნაკიანი წელი`);
}