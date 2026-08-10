const title = "Happy 19th Birthday 🎉";
const subtitle = "Panjang Umur";

let i = 0;
let j = 0;

function typeTitle() {
    if (i < title.length) {
        document.getElementById("typing").textContent += title.charAt(i);
        i++;
        setTimeout(typeTitle, 120);
    } else {
        setTimeout(typeSubtitle, 500);
    }
}

function typeSubtitle() {
    if (j < subtitle.length) {
        document.getElementById("typing2").textContent += subtitle.charAt(j);
        j++;
        setTimeout(typeSubtitle, 120);
    }
}

typeTitle();

const starsContainer = document.getElementById("stars");

const totalStars = 250;

for (let i = 0; i < totalStars; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    // Posisi random
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";

    // Ukuran random
    const size = Math.random() * 3 + 1;
    star.style.width = size + "px";
    star.style.height = size + "px";

    // Durasi animasi random
    star.style.animationDuration = (Math.random() * 3 + 2) + "s";

    // Delay random supaya tidak berkedip bersamaan
    star.style.animationDelay = (Math.random() * 5) + "s";

    starsContainer.appendChild(star);
}