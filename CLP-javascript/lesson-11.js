const promise = new Promise((resolve, reject) => {
    const response = true;

    if (response) {
        resolve(response);
    } else {
        reject(response);
    }
})

    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.error(error);
    });



const getData = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

        if (!response.ok) {
            throw new Error(String(response.status));
        }

        const result = await response.json();
        console.log(result);
    } catch (error) {
        console.error(error);
    }
};

await getData();