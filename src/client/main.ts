const countEl = document.querySelector<HTMLSpanElement>("#count")
const incrementBtn = document.querySelector<HTMLButtonElement>("#increment");
const decrementBtn = document.querySelector<HTMLButtonElement>("#decrement");

if (countEl === null || incrementBtn === null || decrementBtn === null) {
    throw Error("Elements msising");
}

let count: number = parseInt(countEl.dataset.initial ?? "0");

incrementBtn.addEventListener("click", () => {
    count++;
    countEl.textContent = String(count);
});

decrementBtn.addEventListener("click", () => {
    count--;
    countEl.textContent = String(count);
});
