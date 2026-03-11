function debounce(func, delay) {
  let timerId;
  console.log("Starting the debounce "+timerId)

  return function (...args) {
    clearTimeout(timerId)
    console.log("clear timer new time "+timerId)

    timerId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}


const input = document.getElementById("search");

const debouncer = debounce((query) => {
  console.log("API Call:", query);
}, 2000);

input.addEventListener("keyup", (e) => {
  debouncer(e.target.value);
});
