const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let fireworks = [];
let particles = [];

// =========================
// Rocket
// =========================

class Firework{

    constructor(){

        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 20;

        this.targetY = Math.random() * canvas.height * 0.4 + 80;

        this.speed = 8;

        this.color = `hsl(${Math.random()*360},100%,60%)`;
        this.trail = [];
this.maxTrail = 18; // semakin besar, jejak semakin panjang
    }

    update(){

        this.y -= this.speed;
        this.trail.push({
    x: this.x,
    y: this.y
});

if(this.trail.length > this.maxTrail){
    this.trail.shift();
}

        if(this.y <= this.targetY){

            explode(this.x,this.y,this.color);

            return false;

        }

        return true;

    }

    draw(){

    // Gambar jejak roket
    for(let i = 0; i < this.trail.length - 1; i++){

        const alpha = i / this.trail.length;

        ctx.beginPath();
        ctx.moveTo(this.trail[i].x, this.trail[i].y);
        ctx.lineTo(this.trail[i+1].x, this.trail[i+1].y);

        ctx.strokeStyle = `hsla(${this.color.match(/\d+/)[0]},100%,60%,${alpha})`;
        ctx.lineWidth = 3;
        ctx.stroke();

    }

    // Kepala roket
    ctx.beginPath();
    ctx.arc(this.x, this.y, 4, 0, Math.PI * 2);

    ctx.fillStyle = this.color;
    ctx.shadowBlur = 20;
    ctx.shadowColor = this.color;

    ctx.fill();

    ctx.shadowBlur = 0;
    }

}

// =========================
// Particle
// =========================

class Particle{

    constructor(x,y,color){

        this.x=x;
        this.y=y;

        this.color=color;

        const angle=Math.random()*Math.PI*2;
        const speed=Math.random()*4+1;

        this.vx=Math.cos(angle)*speed;
        this.vy=Math.sin(angle)*speed;

        this.life=70;
        this.radius=Math.random()*2+1;

    }

    update(){

        this.x+=this.vx;
        this.y+=this.vy;
        this.vx *= 0.97;
        this.vy *= 0.97;

        this.vy+=0.05;

        this.life--;

    }

    draw(){

        ctx.beginPath();
        ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);

        ctx.fillStyle=this.color;

        ctx.shadowBlur=18;
        ctx.shadowColor=this.color;

        ctx.fill();

        ctx.shadowBlur=0;

    }

}

// =========================
// Explosion
// =========================

function explode(x,y,color){

    for(let i=0;i<120;i++){

        particles.push(new Particle(x,y,color));

    }

}

// =========================
// Animation
// =========================

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);
    fireworks = fireworks.filter(f=>{

        f.draw();

        return f.update();

    });

    particles = particles.filter(p=>{

        p.draw();
        p.update();

        return p.life>0;

    });

    requestAnimationFrame(animate);

}

animate();

// =========================
// Auto Launch
// =========================

setInterval(()=>{

    fireworks.push(new Firework());

},700);

window.addEventListener("DOMContentLoaded", () => {

    const cake = document.getElementById("BirthdayCake");

    cake.addEventListener("click", function () {
        window.location.href = "letter.html"; // ganti sesuai nama file tujuan
    });

});

const stars = document.getElementById("stars");

for (let i = 0; i < 150; i++) {
    const star = document.createElement("div");
    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    const size = Math.random() * 3 + 1;
    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.animationDuration = (Math.random() * 3 + 2) + "s";
    star.style.animationDelay = Math.random() * 5 + "s";

    stars.appendChild(star);
}