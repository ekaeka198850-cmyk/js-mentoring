const value = "0";

if (value === 0) {
    console.log("რიცხვი ნულია");
} else if (value) {
    console.log("მნიშვნელობა truthy-ა");
} else {
console.log("მნიშვნელობა falsy-ა");
    }

    switch (value)  {
        case "0":
            console.log("ტექსტი ნულია");
            break;
            default:
            console.log("სხვა მნიშვნელობა");
    }