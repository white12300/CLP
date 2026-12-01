const alertElement = document.querySelector(".alert");
console.log(alertElement?.classList.contains("disactive"));

setTimeout(() => {
    alertElement?.classList.add("disactive");
}, 3000);