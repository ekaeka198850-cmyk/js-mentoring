const hasLicense = true;
const isSober = true;
const isShopOpen = true;
const isDeliveryAvailable = false;

if (hasLicense && isSober) {
    console.log("მართვა დაშვებულია");
} else {
    console.log("მართვა აკლძალულია");
}

if (isShopOpen || isDeliveryAvailable) {
    console.log("შეკვეთა შესაძლებელია");
} else {
    console.log("ამჟამად მიუწვდომელია");
}