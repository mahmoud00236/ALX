/* ===== Slider الكاتيجوري ===== */
const categoryCards = document.querySelectorAll(".category-card");
let currentCategory = 0;

setInterval(() => {
  categoryCards[currentCategory].classList.remove("active");
  currentCategory = (currentCategory + 1) % categoryCards.length;
  categoryCards[currentCategory].classList.add("active");
}, 3000);


/* ===== تمييز الكروت ===== */
const gridCards = document.querySelectorAll(".card");
let currentIndex = 0;
let interval;

/* تمييز كارت */
function setCenter(index){
  gridCards.forEach(card => card.classList.remove("is-center"));
  gridCards[index].classList.add("is-center");
  currentIndex = index;
}

/* التبديل التلقائي */
function highlightNextCard() {
  currentIndex = (currentIndex + 1) % gridCards.length;
  setCenter(currentIndex);
}

/* تشغيل */
function start() {
  interval = setInterval(highlightNextCard, 2000);
}

/* إيقاف */
function stop() {
  clearInterval(interval);
}

/* تشغيل أول مرة */
setCenter(0);
start();

/* ===== Hover behavior ===== */
gridCards.forEach((card, index) => {
  card.addEventListener("mouseenter", () => {
    stop();          // وقف الحركة
    setCenter(index); // خلي الكارت اللي عليه الماوس هو المميز
  });

  card.addEventListener("mouseleave", () => {
    start();         // رجّع الحركة
  });
});
