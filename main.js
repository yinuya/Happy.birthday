let moving_speed = 0;
let grassInterval = null;
let isMoving = false;

const grass = document.querySelector(".grass");
const rabbit = document.querySelector(".rabbit");
const overlay = document.querySelector(".overlay");
const gpopup = document.querySelector(".gpopup");
const vply = document.querySelector(".video");
// Add your button selectors
const nextBtn = document.querySelector(".next");
const previousBtn = document.querySelector(".previous");

const MOVE_DISTANCE = 500;
const MOVE_SPEED = 3;
const MOVE_DELAY = 1;

const START_POSITION = 0;
const END_POSITION = -2000;

// Update button states
function updateButtons() {
    previousBtn.disabled = isMoving || moving_speed >= START_POSITION;
    nextBtn.disabled = isMoving || moving_speed <= END_POSITION;
}

// Initialize
grass.style.left = moving_speed + "px";
updateButtons();


function move(direction) {
    
    if (isMoving) return;
    
    const target = Math.max(
        END_POSITION,
        Math.min(START_POSITION, moving_speed + direction * MOVE_DISTANCE)
    );
    
    if (target === moving_speed) {
        updateButtons();
        return;
    }
    
    isMoving = true;
    updateButtons();
    
    // Change running animation by direction
    if (direction < 0) {
        rabbit.src = "assets/rabbit/run.gif";
    } else {
        rabbit.src = "assets/rabbit/run2.gif";
    }
    
    grassInterval = setInterval(() => {
        
        moving_speed += direction * MOVE_SPEED;
        
        if (
            (direction < 0 && moving_speed <= target) ||
            (direction > 0 && moving_speed >= target)
        ) {
            moving_speed = target;
            
            clearInterval(grassInterval);
            grassInterval = null;
            
            grass.style.left = moving_speed + "px";
            
            rabbit.src = "assets/rabbit/idle.gif";
            
            isMoving = false;
            updateButtons();
            
            return;
        }
        
        grass.style.left = moving_speed + "px";
        
    }, MOVE_DELAY);
}


// Next: move left
function next() {
    move(-1);
}

// Previous: move right
function previous() {
    move(1);
}

// Open surprise
function surprise2() {
    gpopup.classList.remove("hide");
    overlay.classList.remove("hide");
}

function open_video() {
    vply.classList.remove("hide");
    overlay.classList.remove("hide");
}
// Close surprise
function close_all() {
    gpopup.classList.add("hide");
    overlay.classList.add("hide");
    vply.classList.add("hide");
}





const cake = document.getElementById("cake");
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

let particles = [];

cake.addEventListener("click", () => {
    const rect = cake.getBoundingClientRect();
    
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    for (let i = 0; i < 100; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;
        
        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 60,
            color: `hsl(${Math.random() * 360},100%,60%)`
        });
    }
    
    animate();
});

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.life--;
        
        ctx.globalAlpha = p.life / 60;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
    });
    
    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.life > 0);
    
    if (particles.length) requestAnimationFrame(animate);
}

function again() {
    grass.style.left = "0";
    moving_speed = 0;
    updateButtons();
}