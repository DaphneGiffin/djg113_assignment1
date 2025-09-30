function DarkMode() {
  document.body.classList.toggle("dark-mode"); 
}

document.querySelector("#darkmode").addEventListener("click", DarkMode);




function makeBoxesPink() {
  const boxes = document.querySelectorAll(".book-box");
  boxes.forEach(box => {
    box.style.backgroundColor = "pink"; 
  });
}

document.querySelector("#pink-button").addEventListener("click", makeBoxesPink);
