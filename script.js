// ===============================
// PHOTO SLIDESHOW
// ===============================
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

if (slides.length > 1) {
    setInterval(() => {
        slides[currentSlide].classList.remove("active");
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add("active");
    }, 2500);
}

// ===============================
// RUNNING "NO" BUTTON
// ===============================
const noBtn = document.getElementById("no");

if (noBtn) {
    noBtn.addEventListener("mouseenter", () => {

        const maxX = window.innerWidth - noBtn.offsetWidth - 20;
        const maxY = window.innerHeight - noBtn.offsetHeight - 20;

        noBtn.style.left = Math.random() * maxX + "px";
        noBtn.style.top = Math.random() * maxY + "px";
    });
}

// ===============================
// SHOW FINAL MESSAGE
// ===============================
function showFinal() {

    const finalBox = document.getElementById("final");

    finalBox.style.display = "block";

    finalBox.scrollIntoView({
        behavior: "smooth"
    });

    heartBurst();
}

// ===============================
// HEART BURST
// ===============================
function heartBurst() {

    for (let i = 0; i < 30; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = window.innerHeight + "px";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";
        heart.style.pointerEvents = "none";
        heart.style.transition = "all 3s linear";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.top = "-50px";
            heart.style.opacity = "0";
        }, 50);

        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
}

// ===============================
// CONSOLE MESSAGE 😄
// ===============================
console.log("❤️ Dear Dhakkan... please forgive him. 😄");