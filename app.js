const submitBtn = document.getElementById("submit-btn");
const popupBox = document.querySelector(".popup-box");
const doneBtn = document.getElementById("done-btn");

submitBtn.addEventListener("click", () => {
  popupBox.classList.add("show");
});

doneBtn.addEventListener("click", () => {
  popupBox.classList.remove("show");
});
