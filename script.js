// 1. Mobile Sidebar Toggle
const mobileToggle = document.getElementById("mobile-toggle");
const sidebar = document.getElementById("sidebar");

mobileToggle.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

// 2. Rubber-Band Letter Blast Effect on Headings
document.querySelectorAll(".blast-text").forEach((heading) => {
  const nodes = Array.from(heading.childNodes);
  heading.innerHTML = "";

  nodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      node.textContent.split("").forEach((char) => {
        if (char === " ") {
          heading.appendChild(document.createTextNode(" "));
        } else {
          const span = document.createElement("span");
          span.className = "blast-letter";
          span.textContent = char;
          heading.appendChild(span);
        }
      });
    } else {
      heading.appendChild(node);
    }
  });
});

// 3. Interactive 3D Rotating Skills Sphere (Zahra's Skills)
const skillsList = [
  "HTML5",
  "CSS3",
  "Responsive Design",
  "Bootstrap",
  "JavaScript",
  "WordPress",
  "Flexbox",
  "CSS Grid",
  "7+ Websites",
  "Code to Inspire",
  "Web Design",
  "DOM",
  "Git & GitHub"
];

const container = document.getElementById("tag-sphere-container");
const radius = 145;
let angleX = 0.012;
let angleY = 0.015;

const tagElements = skillsList.map((skill, index) => {
  const el = document.createElement("span");
  el.className = "sphere-tag";
  el.textContent = skill;
  container.appendChild(el);

  const phi = Math.acos(-1 + (2 * index + 1) / skillsList.length);
  const theta = Math.sqrt(skillsList.length * Math.PI) * phi;

  return {
    el,
    x: radius * Math.cos(theta) * Math.sin(phi),
    y: radius * Math.sin(theta) * Math.sin(phi),
    z: radius * Math.cos(phi)
  };
});

container.addEventListener("mousemove", (e) => {
  const rect = container.getBoundingClientRect();
  const mouseX = e.clientX - rect.left - rect.width / 2;
  const mouseY = e.clientY - rect.top - rect.height / 2;
  angleY = mouseX * 0.00018;
  angleX = -mouseY * 0.00018;
});

function animateSphere() {
  const cosX = Math.cos(angleX);
  const sinX = Math.sin(angleX);
  const cosY = Math.cos(angleY);
  const sinY = Math.sin(angleY);

  tagElements.forEach((tag) => {
    const y1 = tag.y * cosX - tag.z * sinX;
    const z1 = tag.z * cosX + tag.y * sinX;
    const x2 = tag.x * cosY - z1 * sinY;
    const z2 = z1 * cosY + tag.x * sinY;

    tag.x = x2;
    tag.y = y1;
    tag.z = z2;

    const scale = (z2 + radius * 2) / (radius * 2.5);
    const alpha = Math.max(0.25, (z2 + radius) / (2 * radius));

    tag.el.style.transform = `translate(-50%, -50%) translate3d(${tag.x}px, ${tag.y}px, 0) scale(${scale})`;
    tag.el.style.opacity = alpha.toFixed(2);
    tag.el.style.zIndex = Math.round(z2 + radius);
  });

  requestAnimationFrame(animateSphere);
}
animateSphere();

// 4. Interactive Cursor Trail Canvas
const canvas = document.getElementById("trail-canvas");
const ctx = canvas.getContext("2d");
let points = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

window.addEventListener("mousemove", (e) => {
  points.push({ x: e.clientX, y: e.clientY, age: 0 });
});

function drawTrail() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    p.age += 1;

    if (i > 0) {
      const prev = points[i - 1];
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = `rgba(8, 253, 216, ${1 - p.age / 28})`;
      ctx.lineWidth = Math.max(1, 4 - p.age / 7);
      ctx.stroke();
    }
  }

  points = points.filter((p) => p.age < 28);
  requestAnimationFrame(drawTrail);
}
drawTrail();

// 5. Contact Form Submission Feedback
document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for reaching out! Zahra will reply to your message soon.");
  this.reset();
});
