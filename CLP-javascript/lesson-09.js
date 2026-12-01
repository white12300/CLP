setTimeout(() => {
    console.log("3秒経過しました");
}, 3000);


const timerId = setTimeout(() => {
    console.log("これは未実行")
}, 5000);

clearTimeout(timerId);


const intervalId = setInterval(() => {
    console.log("これはキャンセルされる");
}, 1000);

clearInterval(intervalId);