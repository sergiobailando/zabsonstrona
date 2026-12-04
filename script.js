
/* LOGOWANIE */

const form = document.getElementById("login-form");
const password = document.getElementById("password");
const error = document.getElementById("error");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const input = password.value.trim().toLowerCase();

  if (input === "kapibobek") {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("main").style.display = "block";

    createStars();
    startFlyingImages();

  } else {
    error.style.display = "block";
    password.value = "";
    password.focus();
  }
});

password.addEventListener("input", function() {
  error.style.display = "none";
});


/* GWIAZDY */

function createStars() {
  const main = document.getElementById("main");

  const isMobile = window.innerWidth < 600;
  const amount = isMobile ? 12 : 25;

  for (let i = 0; i < amount; i++) {
    const star = document.createElement("div");

    star.className = "star";
    star.textContent = "✡";
    star.style.left = Math.random() * 100 + "%";
    star.style.fontSize = (isMobile ? 20 : 30) +
      Math.random() * (isMobile ? 25 : 50) + "px";
    star.style.animationDuration = (6 + Math.random() * 10) + "s";
    star.style.animationDelay = (Math.random() * 8) + "s";

    main.appendChild(star);
  }
}


/* SYSTEM LATAJĄCYCH ZDJĘĆ DVD */

let animationFrame = null;
let flyingObjects = [];

function startFlyingImages() {

  const images = document.querySelectorAll(".flying-image");

  // Indywidualne rozmiary zdjęć
  // Możesz je zmieniać według własnego uznania

  const settings = [
    {
      size: 105,
      speedX: 2.2,
      speedY: 1.8
    },
    {
      size: 155,
      speedX: -2.7,
      speedY: 2.1
    },
    {
      size: 125,
      speedX: 2.5,
      speedY: -2.4
    }
  ];

  const mobile = window.innerWidth < 600;

  flyingObjects = [];

  images.forEach((img, index) => {

    const config = settings[index];

    const size = mobile
      ? config.size * 0.75
      : config.size;

    img.style.setProperty("--image-size", size + "px");

    flyingObjects.push({
      element: img,
      x: Math.random() * Math.max(0, window.innerWidth - size),
      y: Math.random() * Math.max(0, window.innerHeight - size),
      vx: config.speedX * (mobile ? 0.8 : 1),
      vy: config.speedY * (mobile ? 0.8 : 1),
      size: size
    });

  });

  if (animationFrame) {
    cancelAnimationFrame(animationFrame);
  }

  animateImages();
}


/* ANIMACJA I ODBIJANIE OD KRAWĘDZI */

function animateImages() {

  const width = window.innerWidth;
  const height = window.innerHeight;

  flyingObjects.forEach(obj => {

    const maxX = Math.max(0, width - obj.size);
    const maxY = Math.max(0, height - obj.size);

    obj.x += obj.vx;
    obj.y += obj.vy;

    // ODBICIE POZIOME

    if (obj.x <= 0) {
      obj.x = 0;
      obj.vx = Math.abs(obj.vx);
    }

    if (obj.x >= maxX) {
      obj.x = maxX;
      obj.vx = -Math.abs(obj.vx);
    }

    // ODBICIE PIONOWE

    if (obj.y <= 0) {
      obj.y = 0;
      obj.vy = Math.abs(obj.vy);
    }

    if (obj.y >= maxY) {
      obj.y = maxY;
      obj.vy = -Math.abs(obj.vy);
    }

    obj.element.style.transform =
      `translate3d(${obj.x}px, ${obj.y}px, 0)`;

  });

  animationFrame = requestAnimationFrame(animateImages);
}


/* DOPASOWANIE PO OBRÓCENIU TELEFONU */

window.addEventListener("resize", function() {

  if (document.getElementById("main").style.display === "block") {

    flyingObjects.forEach(obj => {

      const maxX = Math.max(0, window.innerWidth - obj.size);
      const maxY = Math.max(0, window.innerHeight - obj.size);

      obj.x = Math.min(obj.x, maxX);
      obj.y = Math.min(obj.y, maxY);

    });

  }

});