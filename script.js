let count = 0;
function increment() {
   count++;

   const inc = document.getElementById("count").textContent = count;

}

function decrement() {
   count--;

   const dec = document.getElementById("count").textContent = count;
   
}
function reset() {
   count = 0;

   const reset = document.getElementById("count").textContent = count;
   
}