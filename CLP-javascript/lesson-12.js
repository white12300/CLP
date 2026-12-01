const button = document.querySelector(".button");
const image = document.querySelector(".image");

const getDogImage = async () => {
    if (!image) {
        return;
    }

    try {
        const response = await fetch("https://dog.ceo/api/breeds/image/random");
        if (!response.ok) {
            throw new Error(String(response.status));
        }

        const result = await response.json();
        console.log(result);
        image.src = result.message;
    } catch (error) {
        console.error(error);
    }
};

button.addEventListener("click",async() => {
    await getDogImage();
})