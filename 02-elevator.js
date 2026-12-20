const maxWeight = 630;
const currentWeight = 710;

if (currentWeight > maxWeight) {
    const excess = currentWeight - maxWeight;
    console.log(`ლიმიტი გადაჭარბებულია ${excess} kg-ით`);
    } else {
        console.log("ლიფტის წონა ნორმაშია");
    }