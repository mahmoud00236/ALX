/* ===== زر المقادير ===== */
const ingredientsBtn = document.getElementById("ingredientsBtn");
const ingredientsList = document.querySelector(".ingredients");
const ingredientItems = ingredientsList.querySelectorAll("li");

let ingredientsOpened = false;

ingredientsBtn.addEventListener("click", () => {
  if (!ingredientsOpened) {
    ingredientsList.style.display = "block";

    ingredientItems.forEach((item, index) => {
      item.classList.remove("show");
      setTimeout(() => {
        item.classList.add("show");
      }, index * 200);
    });

    ingredientsOpened = true;
  } else {
    ingredientItems.forEach(item => item.classList.remove("show"));
    ingredientsList.style.display = "none";
    ingredientsOpened = false;
  }
});


/* ===== زر تاني (steps) ===== */
const stepsBtn = document.getElementById("stepsBtn");
const stepsList = document.querySelector(".steps");
const stepsItems = stepsList.querySelectorAll("li");

let stepsOpened = false;

stepsBtn.addEventListener("click", () => {
  if (!stepsOpened) {
    stepsList.style.display = "block";

    stepsItems.forEach((item, index) => {
      item.classList.remove("show");
      setTimeout(() => {
        item.classList.add("show");
      }, index * 200);
    });

    stepsOpened = true;
  } else {
    stepsItems.forEach(item => item.classList.remove("show"));
    stepsList.style.display = "none";
    stepsOpened = false;
  }
});
