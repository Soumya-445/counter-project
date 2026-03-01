let count = 0;

const countValue = document.getElementById("count");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const clearBtn = document.getElementById("clear");
const errorMsg = document.getElementById("error");

incrementBtn.addEventListener("click", function () {
    count++;
    countValue.innerText = count;
    errorMsg.style.display = "none";

    if (count > 0) {
        clearBtn.style.display = "inline-block";
    }
});

decrementBtn.addEventListener("click", function () {

    if (count === 0) {
        errorMsg.style.display = "block";
        return;
    }

    count--;
    countValue.innerText = count;

    if (count === 0) {
        clearBtn.style.display = "none";
    }
});

clearBtn.addEventListener("click", function () {
    count = 0;
    countValue.innerText = count;
    clearBtn.style.display = "none";
});