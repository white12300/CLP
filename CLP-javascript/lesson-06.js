let temp = 29;

if (temp >= 35) {
    console.log("猛暑日です");
} else if (temp >= 30) {
    console.log("真夏日です");
} else {
    console.log("涼しいです");
}

const button = document.querySelector(".button");

const checkButton = () => {
    if (!button) {
        console.log("buttonねえぞ");
        return;
    }
    console.log(button);
};

button?.addEventListener("click", () => {
    console.log("クリックされたぞえ");
});