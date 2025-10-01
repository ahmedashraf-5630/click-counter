let count = 0;

const button = document.getElementById("clickme");

button.addEventListener("click", function () {
  count++;
  button.innerText = "Click me: " + count;
});
