const numbers = [1,2,3,4];

for (let i = 0; i < numbers.length; i++) {
    console.log(i);
}

for (const number of numbers) {
    console.log(number);
}

numbers.forEach((number, i) => {
    console.log(number,i);
})

const doubledNumbers = numbers.map((number) => {
    return number * 2;
});
console.log(doubledNumbers);

const users = [
    {
        name: "girudaria",
        age: 23,
        potision: "アナテマ"
    },
    {
        name: "alberl",
        age: 25,
        potision: "雷迅卿"
    },
];

users.forEach((user) => {
    console.log(user.name);
});