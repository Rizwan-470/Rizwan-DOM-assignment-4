// Task 1: Add a Class

let para = document.getElementById("Para");
let button = document.getElementById("addBtn");

button.addEventListener("click", function () {
    para.classList.add("highlight");
});




// Task 2: Remove a Class
let removeBtn = document.getElementById("removeBtn");

removeBtn.addEventListener("click", function () {
    para.classList.remove("highlight");
});




// Task 3: Toggle a Class

let toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", function () {
    para.classList.toggle("highlight");
});


// Task 4: Check for Class Esists
let checkBtn = document.getElementById("checkBtn");

checkBtn.addEventListener("click", function () {
    if (para.classList.contains("highlight")) {
        alert("The paragraph has the 'highlight' class.");
    } else {
        alert("The paragraph does not have the 'highlight' class.");
    }
});


// Task 5: Button Active State (Real World)
let activeBtn = document.getElementById("buyBtn");

activeBtn.addEventListener("click", function () {
    activeBtn.classList.toggle("active-btn");
});


// Task 6: Dark Mode (Industry Example)
let darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});



