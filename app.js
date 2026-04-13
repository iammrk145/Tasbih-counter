// Create a function that increments the lapsCompleted variable with one
// Run it three times
let lapsCompleted = 0;

// function totalCompleted(){
//   lapsCompleted = lapsCompleted + 1
  
// };

// totalCompleted()
// totalCompleted()
// totalCompleted()
// console.log(lapsCompleted)



// intialize the count as 0
// listen for clicks on the increment button
// increment the count variable when the button is clicked (log it out)
// change the count-el in the HTML to reflect the new count

let countEl = document.getElementById("count-el");
let count = 0;

function increment() {
  // alert("click")
  count += 1;
  countEl.textContent = count;
};

// 1. Grab the save-el paragrah and store it in a variable called saveEl

let saveEl = document.getElementById("save-el");


function save(){
    // 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
    let saved = count + " - ";
    // 3. Render the variable in the saveEl using innerText
    saveEl.textContent += saved;
    // NB: Make sure to not delete the existing content of the paragraph

    count = 0;
    countEl.textContent = count;
}

