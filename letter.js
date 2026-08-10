const text = `Happy Birthday.

Semoga di usia yang baru ini kamu selalu diberikan kesehatan, kebahagiaan, dan semua hal baik yang kamu impikan. Saat hari-hari terasa berat, semoga kamu selalu diberi kekuatan dan saat kebahagiaan datang, semoga kamu bisa menikmatinya sepenuh hati.

Jangan terlalu keras pada diri sendiri. Tumbuh memang membutuhkan waktu, dan kamu sudah melangkah sejauh ini dengan sangat baik. Teruslah menjadi dirimu sendiri, karena itulah yang membuatmu begitu berharga.

Selamat merayakan hari istimewamu. Semoga tahun ini menjadi awal dari banyak cerita indah, mimpi yang tercapai, dan kenangan yang tak terlupakan.

Selamat ulang tahun yayass. Semoga bahagia selalu menyertaimu, hari ini, esok, dan di setiap perjalanan hidupmu.

Once again...

Happy Birthday`;

let i = 0;

const typing = document.getElementById("typing");

function type(){

    if(i < text.length){

        typing.innerHTML += text.charAt(i);

        i++;

        setTimeout(type,35);

    }

}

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

type();

function nextPage(){

    window.location.href="ending.html";

}