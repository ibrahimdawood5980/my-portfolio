const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });
}

/* ===== INTERACTIVE NETWORK PARTICLES ===== */

const canvas = document.createElement("canvas");
canvas.id = "mouse-particles";
document.body.prepend(canvas);

const ctx = canvas.getContext("2d");

let particles = [];
let width = 0;
let height = 0;
let mouse = { x: null, y: null };

const maxDistance = 145;
const mouseDistance = 190;

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(
        110,
        Math.max(45, Math.floor((width * height) / 14000))
    );

    particles = [];

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.65,
            vy: (Math.random() - 0.5) * 0.65,
            radius: Math.random() * 1.7 + 0.8
        });
    }
}

window.addEventListener("resize", resizeCanvas);

window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

window.addEventListener("mouseout", (e) => {
    if (!e.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
    }
});

function animateParticles() {
    ctx.clearRect(0, 0, width, height);

    // Move particles
    particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Mouse interaction
        if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouseDistance && distance > 0) {
                const force = (mouseDistance - distance) / mouseDistance;
                p.x -= (dx / distance) * force * 0.45;
                p.y -= (dy / distance) * force * 0.45;
            }
        }
    });

    // Connect particles with each other
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const p1 = particles[i];
            const p2 = particles[j];

            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < maxDistance) {
                const opacity = 1 - distance / maxDistance;

                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = `rgba(100, 180, 255, ${opacity * 0.38})`;
                ctx.lineWidth = 0.7;
                ctx.stroke();
            }
        }
    }

    // Connect mouse to nearby particles
    if (mouse.x !== null && mouse.y !== null) {
        particles.forEach((p) => {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouseDistance) {
                const opacity = 1 - distance / mouseDistance;

                ctx.beginPath();
                ctx.moveTo(mouse.x, mouse.y);
                ctx.lineTo(p.x, p.y);
                ctx.strokeStyle = `rgba(70, 170, 255, ${opacity * 0.65})`;
                ctx.lineWidth = 0.9;
                ctx.stroke();
            }
        });
    }

    // Draw glowing particles
    particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(170, 215, 255, 0.9)";
        ctx.shadowBlur = 9;
        ctx.shadowColor = "#168cff";
        ctx.fill();
    });

    ctx.shadowBlur = 0;

    requestAnimationFrame(animateParticles);
}

resizeCanvas();
animateParticles();


/* MY DEVELOPMENT JOURNEY TABS */
(() => {
  const root = document.querySelector("[data-journey-tabs]");
  if (!root) return;
  const stages = [
    ["HTML & CSS Fundamentals","Started my web development journey with VS Code, learning to build basic websites and page layouts.",["HTML structure and CSS styling","Basic website layouts","Element positioning and design","Demo Website 01 — Reyes"],"View Demo Website","https://template.hasthemes.com/reyes/reyes/index-agency.html"],
    ["Bootstrap & JavaScript","Moved on to responsive website development with Bootstrap and the fundamentals of JavaScript.",["Bootstrap framework and grid system","Responsive, mobile-friendly layouts","Pre-built components","JavaScript basics"],"Core front-end learning",""],
    ["WordPress & Elementor Pro","Explored WordPress website development and page-building tools through practical projects.",["WordPress website development","Elementor and Elementor Pro","Plugin integration and setup","Headers, footers and responsive pages"],"View 3 Projects","#wordpress-projects"],
    ["GoHighLevel Website Development","Focused on website design, responsive layouts and advanced visual customization in GHL.",["Websites and landing pages","Advanced CSS and visual effects","Hover effects, transitions and animations","Desktop, tablet and mobile layouts"],"View 11 Projects","#ghl-projects"],
    ["GHL Forms & Automation","Configured forms and automated workflows using contact checks, selected options and conditional logic.",["Forms and workflow configuration","Conditional and If/Else logic","Email and notification actions","Workflow testing and publishing"],"View 2 Workflows","#workflow-projects"],
    ["Testing & Quality Assurance","Tested websites, forms and workflows to confirm that layouts and functionality work as expected.",["Responsive layout checks","CSS effects and element functionality","Form submission testing","Workflow checks and adjustments"],"Test • Review • Improve",""]
  ];
  const visuals = [
    '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg"><ellipse cx="360" cy="150" rx="285" ry="108" fill="none" stroke="#087cff" stroke-opacity=".35" stroke-width="2"/><rect x="88" y="36" width="285" height="224" rx="14" fill="#0b1930" stroke="#168dff" stroke-width="3"/><path d="M88 70H373" stroke="#24517e" stroke-width="2"/><circle cx="110" cy="53" r="6" fill="#ff647c"/><circle cx="130" cy="53" r="6" fill="#ffd166"/><circle cx="150" cy="53" r="6" fill="#42d99b"/><g font-family="monospace" font-size="15" fill="#c7ddf8"><text x="112" y="105" fill="#62cfff">01</text><text x="145" y="105">&lt;!DOCTYPE html&gt;</text><text x="112" y="137" fill="#62cfff">02</text><text x="145" y="137">&lt;html lang="en"&gt;</text><text x="112" y="169" fill="#62cfff">03</text><text x="145" y="169">&lt;head&gt; ... &lt;/head&gt;</text><text x="112" y="201" fill="#62cfff">04</text><text x="145" y="201">&lt;body&gt; ... &lt;/body&gt;</text><text x="112" y="233" fill="#62cfff">05</text><text x="145" y="233">&lt;/html&gt;</text></g><rect x="414" y="58" width="222" height="184" rx="14" fill="#0d203c" stroke="#168dff" stroke-width="3"/><rect x="435" y="110" width="180" height="75" rx="8" fill="#123d70"/><path d="M450 165L489 126L521 151L548 132L600 177H450Z" fill="#168dff"/></svg>',
    '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg"><ellipse cx="360" cy="150" rx="280" ry="112" fill="none" stroke="#087cff" stroke-opacity=".3"/><rect x="95" y="42" width="530" height="216" rx="17" fill="#0b1930" stroke="#168dff" stroke-width="3"/><rect x="118" y="65" width="484" height="37" rx="7" fill="#12345c"/><text x="139" y="90" font-family="Arial" font-size="17" fill="#65caff">RESPONSIVE GRID SYSTEM</text><rect x="120" y="121" width="145" height="110" rx="10" fill="#174f91"/><rect x="280" y="121" width="145" height="110" rx="10" fill="#12618a"/><rect x="440" y="121" width="145" height="110" rx="10" fill="#243d88"/></svg>',
    '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg"><ellipse cx="360" cy="150" rx="280" ry="112" fill="none" stroke="#087cff" stroke-opacity=".3"/><rect x="125" y="30" width="470" height="240" rx="15" fill="#0b1930" stroke="#168dff" stroke-width="3"/><path d="M125 72H595" stroke="#24517e" stroke-width="2"/><rect x="153" y="94" width="414" height="70" rx="8" fill="#123f70"/><text x="180" y="136" font-family="Arial" font-weight="bold" font-size="25" fill="#d8f2ff">WORDPRESS</text><rect x="153" y="181" width="195" height="65" rx="7" fill="#124d82"/><rect x="365" y="181" width="202" height="65" rx="7" fill="#164c91"/></svg>',
    '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg"><ellipse cx="360" cy="150" rx="280" ry="112" fill="none" stroke="#087cff" stroke-opacity=".3"/><rect x="100" y="35" width="520" height="230" rx="15" fill="#0b1930" stroke="#168dff" stroke-width="3"/><rect x="100" y="35" width="520" height="39" rx="12" fill="#12345c"/><rect x="128" y="95" width="215" height="145" rx="8" fill="#123e70"/><rect x="365" y="100" width="218" height="16" rx="7" fill="#37bfff"/><rect x="365" y="132" width="176" height="9" rx="4" fill="#7194ba"/><rect x="365" y="153" width="196" height="9" rx="4" fill="#7194ba"/></svg>',
    '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg"><ellipse cx="360" cy="150" rx="280" ry="112" fill="none" stroke="#087cff" stroke-opacity=".3"/><g stroke="#3bbcff" stroke-width="3" fill="none"><path d="M360 90V122M360 178V208M250 150H310M410 150H470"/></g><rect x="275" y="35" width="170" height="55" rx="12" fill="#123e70" stroke="#168dff" stroke-width="2"/><text x="360" y="68" text-anchor="middle" font-family="Arial" font-size="17" fill="#e5f6ff">FORM SUBMIT</text><rect x="270" y="122" width="180" height="56" rx="12" fill="#143e82" stroke="#168dff" stroke-width="2"/><text x="360" y="155" text-anchor="middle" font-family="Arial" font-size="17" fill="#e5f6ff">IF / ELSE</text><rect x="275" y="208" width="170" height="55" rx="12" fill="#123e70" stroke="#168dff" stroke-width="2"/><text x="360" y="241" text-anchor="middle" font-family="Arial" font-size="17" fill="#e5f6ff">NOTIFICATION</text></svg>',
    '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg"><ellipse cx="360" cy="150" rx="280" ry="112" fill="none" stroke="#087cff" stroke-opacity=".3"/><rect x="205" y="28" width="310" height="244" rx="16" fill="#0b1930" stroke="#168dff" stroke-width="3"/><text x="360" y="65" text-anchor="middle" font-family="Arial" font-size="20" fill="#cceeff">QUALITY CHECKLIST</text><g fill="#0d78d5"><circle cx="252" cy="105" r="13"/><circle cx="252" cy="151" r="13"/><circle cx="252" cy="197" r="13"/></g><g stroke="#fff" stroke-width="3" fill="none"><path d="M246 105l5 5 9 -12M246 151l5 5 9 -12M246 197l5 5 9 -12"/></g><g fill="#b9d4ef"><rect x="281" y="100" width="185" height="9" rx="4"/><rect x="281" y="146" width="160" height="9" rx="4"/><rect x="281" y="192" width="195" height="9" rx="4"/></g></svg>'
  ];
  const tabs = [...root.querySelectorAll("[data-journey-tab]")];
  const title = root.querySelector("[data-journey-title]");
  const description = root.querySelector("[data-journey-description]");
  const points = root.querySelector("[data-journey-points]");
  const visual = root.querySelector("[data-journey-visual]");
  const link = root.querySelector("[data-journey-link]");
  const count = root.querySelector("[data-journey-count]");
  const prev = root.querySelector("[data-journey-prev]");
  const next = root.querySelector("[data-journey-next]");
  let active = 0;
  function selectStage(index) {
    active = Math.max(0, Math.min(5, index));
    const stage = stages[active];
    tabs.forEach((tab,i) => {
      const selected = i === active;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    title.textContent = stage[0];
    description.textContent = stage[1];
    points.replaceChildren(...stage[2].map(text => { const li=document.createElement("li"); li.textContent=text; return li; }));
    visual.innerHTML = visuals[active];
    root.querySelector("#journey-panel").setAttribute("aria-labelledby", tabs[active].id);
    link.textContent = stage[3];
    link.href = stage[4] || "#journey";
    link.hidden = !stage[4];
    count.textContent = String(active+1).padStart(2,"0")+" / 06";
    prev.disabled = active===0;
    next.disabled = active===5;
  }
  tabs.forEach((tab,index) => {
    tab.addEventListener("click",()=>selectStage(index));
    tab.addEventListener("keydown",event=>{
      if(["ArrowDown","ArrowRight","ArrowUp","ArrowLeft","Home","End"].includes(event.key)){
        event.preventDefault();
        const target=event.key==="Home"?0:event.key==="End"?5:(index+(["ArrowDown","ArrowRight"].includes(event.key)?1:5))%6;
        selectStage(target); tabs[target].focus();
      }
    });
  });
  prev.addEventListener("click",()=>selectStage(active-1));
  next.addEventListener("click",()=>selectStage(active+1));
  selectStage(0);
})();
