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
    '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="v1" x2="1" y2="1"><stop stop-color="#168dff"/><stop offset="1" stop-color="#13d7ee"/></linearGradient></defs><g fill="none" stroke="#258cff" stroke-opacity=".28"><path d="M35 245H685M60 55V260M660 55V260" stroke-dasharray="4 9"/></g><rect x="55" y="35" width="350" height="230" rx="14" fill="#08172c" stroke="url(#v1)" stroke-width="2"/><path d="M55 72H405" stroke="#28527c"/><circle cx="78" cy="54" r="5" fill="#ff6b83"/><circle cx="96" cy="54" r="5" fill="#ffd166"/><circle cx="114" cy="54" r="5" fill="#45dfa0"/><text x="140" y="59" font-size="12" fill="#9ab8d9" font-family="Arial">index.html</text><g font-family="monospace" font-size="14"><text x="78" y="105" fill="#5bcaff">01</text><text x="112" y="105" fill="#e4f3ff">&lt;header&gt;</text><text x="78" y="137" fill="#5bcaff">02</text><text x="132" y="137" fill="#a8c7e8"> &lt;h1&gt;Hello&lt;/h1&gt;</text><text x="78" y="169" fill="#5bcaff">03</text><text x="112" y="169" fill="#e4f3ff">&lt;section&gt;</text><text x="78" y="201" fill="#5bcaff">04</text><text x="132" y="201" fill="#a8c7e8"> &lt;p&gt;My website&lt;/p&gt;</text><text x="78" y="233" fill="#5bcaff">05</text><text x="112" y="233" fill="#e4f3ff">&lt;/section&gt;</text></g><path d="M420 150H458" stroke="#3cc8ff" stroke-width="3" stroke-dasharray="5 5"/><path d="M449 141L460 150L449 159" fill="none" stroke="#3cc8ff" stroke-width="3"/><rect x="470" y="48" width="190" height="205" rx="13" fill="#102b4e" stroke="#34baff" stroke-width="2"/><rect x="484" y="64" width="162" height="26" rx="5" fill="#174777"/><text x="565" y="82" text-anchor="middle" font-size="11" fill="#c7eaff" font-family="Arial">LIVE WEBSITE</text><rect x="485" y="101" width="160" height="63" rx="5" fill="#1762a4"/><text x="565" y="127" text-anchor="middle" font-size="15" font-weight="bold" fill="#fff" font-family="Arial">BUILD YOUR</text><text x="565" y="146" text-anchor="middle" font-size="15" font-weight="bold" fill="#fff" font-family="Arial">IDEA</text><rect x="499" y="176" width="132" height="7" rx="3" fill="#74caff"/><rect x="499" y="192" width="96" height="6" rx="3" fill="#4c83b8"/><rect x="499" y="211" width="70" height="22" rx="11" fill="url(#v1)"/><text x="534" y="226" text-anchor="middle" font-size="9" fill="#06172c" font-weight="bold" font-family="Arial">BUTTON</text></svg>',
    '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="v2" x2="1"><stop stop-color="#087cff"/><stop offset="1" stop-color="#12d5f5"/></linearGradient></defs><text x="360" y="34" text-anchor="middle" fill="#9edcff" font-size="13" letter-spacing="3" font-family="Arial">RESPONSIVE WEB DESIGN</text><ellipse cx="360" cy="165" rx="285" ry="108" fill="none" stroke="#168dff" stroke-opacity=".35" stroke-dasharray="7 8"/><rect x="90" y="82" width="285" height="165" rx="12" fill="#0a1b33" stroke="url(#v2)" stroke-width="3"/><rect x="105" y="98" width="255" height="22" rx="4" fill="#164777"/><rect x="105" y="132" width="115" height="98" rx="5" fill="#145b99"/><rect x="231" y="132" width="129" height="43" rx="5" fill="#1b477d"/><rect x="231" y="185" width="129" height="45" rx="5" fill="#10365f"/><text x="232" y="113" fill="#d9f3ff" font-size="11" font-family="Arial">DESKTOP LAYOUT</text><rect x="422" y="64" width="112" height="190" rx="16" fill="#0a1b33" stroke="#2bbcff" stroke-width="3"/><rect x="433" y="83" width="90" height="151" rx="7" fill="#123d69"/><rect x="444" y="96" width="68" height="25" rx="3" fill="#2389d5"/><rect x="444" y="130" width="68" height="42" rx="3" fill="#1a568c"/><rect x="444" y="180" width="68" height="40" rx="3" fill="#17416e"/><circle cx="478" cy="243" r="4" fill="#5bcaff"/><rect x="566" y="103" width="78" height="143" rx="13" fill="#0a1b33" stroke="#2bbcff" stroke-width="3"/><rect x="575" y="119" width="60" height="110" rx="5" fill="#123d69"/><rect x="583" y="130" width="44" height="24" rx="3" fill="#2389d5"/><rect x="583" y="162" width="44" height="54" rx="3" fill="#17416e"/><text x="478" y="282" text-anchor="middle" fill="#8fcfff" font-size="11" font-family="Arial">TABLET</text><text x="605" y="282" text-anchor="middle" fill="#8fcfff" font-size="11" font-family="Arial">MOBILE</text></svg>',
    '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="v3" x2="1" y2="1"><stop stop-color="#087cff"/><stop offset="1" stop-color="#13c8ef"/></linearGradient></defs><text x="360" y="30" text-anchor="middle" fill="#9edcff" font-size="13" letter-spacing="3" font-family="Arial">WORDPRESS • ELEMENTOR PRO</text><rect x="45" y="48" width="630" height="215" rx="13" fill="#09182d" stroke="#267fca" stroke-width="2"/><rect x="45" y="48" width="130" height="215" rx="12" fill="#102c4c"/><text x="110" y="75" text-anchor="middle" fill="#e5f5ff" font-size="12" font-weight="bold" font-family="Arial">WIDGETS</text><g fill="#1b4d7b"><rect x="60" y="90" width="100" height="28" rx="5"/><rect x="60" y="126" width="100" height="28" rx="5"/><rect x="60" y="162" width="100" height="28" rx="5"/><rect x="60" y="198" width="100" height="28" rx="5"/></g><g fill="#bdeaff" font-size="11" font-family="Arial"><text x="110" y="108" text-anchor="middle">Heading</text><text x="110" y="144" text-anchor="middle">Image</text><text x="110" y="180" text-anchor="middle">Button</text><text x="110" y="216" text-anchor="middle">Columns</text></g><rect x="190" y="64" width="466" height="183" rx="7" fill="#102b4b" stroke="#2caaff" stroke-width="2"/><rect x="207" y="79" width="432" height="26" rx="4" fill="#164a78"/><text x="423" y="97" text-anchor="middle" fill="#e4f5ff" font-size="12" font-family="Arial">YOUR BRAND WEBSITE</text><rect x="207" y="117" width="432" height="66" rx="5" fill="url(#v3)" opacity=".75"/><text x="423" y="145" text-anchor="middle" fill="#fff" font-size="20" font-weight="bold" font-family="Arial">DESIGN YOUR FUTURE</text><text x="423" y="165" text-anchor="middle" fill="#e4f5ff" font-size="10" font-family="Arial">A CUSTOM PAGE BUILT WITH ELEMENTOR</text><rect x="207" y="194" width="205" height="39" rx="4" fill="#16416d"/><rect x="423" y="194" width="216" height="39" rx="4" fill="#16416d"/><path d="M178 110L190 110M178 146L190 146M178 182L190 182M178 218L190 218" stroke="#38c5ff" stroke-width="2" stroke-dasharray="3 3"/></svg>',
    '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="v4" x2="1"><stop stop-color="#087cff"/><stop offset="1" stop-color="#12d5f5"/></linearGradient></defs><text x="360" y="29" text-anchor="middle" fill="#9edcff" font-size="13" letter-spacing="3" font-family="Arial">GOHIGHLEVEL • WEBSITE & FUNNEL</text><rect x="45" y="48" width="630" height="213" rx="13" fill="#09182d" stroke="#267fca" stroke-width="2"/><rect x="45" y="48" width="630" height="30" rx="10" fill="#12365c"/><circle cx="65" cy="63" r="4" fill="#ff728a"/><circle cx="80" cy="63" r="4" fill="#ffd166"/><circle cx="95" cy="63" r="4" fill="#4ae0a5"/><text x="360" y="67" text-anchor="middle" fill="#c9eaff" font-size="11" font-family="Arial">LANDING PAGE BUILDER</text><rect x="64" y="94" width="174" height="147" rx="7" fill="#102f53"/><text x="151" y="115" text-anchor="middle" fill="#c8eaff" font-size="11" font-family="Arial">PAGE ELEMENTS</text><g fill="#1d5687"><rect x="79" y="128" width="144" height="20" rx="4"/><rect x="79" y="155" width="144" height="20" rx="4"/><rect x="79" y="182" width="144" height="20" rx="4"/><rect x="79" y="209" width="144" height="20" rx="4"/></g><g fill="#d8efff" font-size="10" font-family="Arial"><text x="151" y="142" text-anchor="middle">Hero section</text><text x="151" y="169" text-anchor="middle">Services</text><text x="151" y="196" text-anchor="middle">Lead form</text><text x="151" y="223" text-anchor="middle">CTA button</text></g><rect x="256" y="94" width="398" height="147" rx="7" fill="#102a49" stroke="#1b85d6"/><rect x="271" y="109" width="368" height="52" rx="5" fill="url(#v4)" opacity=".8"/><text x="455" y="132" text-anchor="middle" fill="#fff" font-size="17" font-weight="bold" font-family="Arial">GROW YOUR BUSINESS</text><text x="455" y="148" text-anchor="middle" fill="#e6f7ff" font-size="9" font-family="Arial">A HIGH-CONVERTING LANDING PAGE</text><rect x="271" y="171" width="224" height="55" rx="5" fill="#174b7c"/><rect x="505" y="171" width="134" height="55" rx="5" fill="#174b7c"/><rect x="518" y="185" width="108" height="25" rx="12" fill="#078aff"/><text x="572" y="202" text-anchor="middle" fill="#fff" font-size="10" font-family="Arial">BOOK A CALL</text></svg>',
    '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="v5" x2="1"><stop stop-color="#087cff"/><stop offset="1" stop-color="#12d5f5"/></linearGradient></defs><text x="360" y="28" text-anchor="middle" fill="#9edcff" font-size="13" letter-spacing="3" font-family="Arial">CRM AUTOMATION WORKFLOW</text><g fill="none" stroke="url(#v5)" stroke-width="3" stroke-linecap="round"><path d="M360 82V111M360 159V188M260 135H302M418 135H460M260 135V214H302M460 135V214H418"/></g><rect x="278" y="40" width="164" height="42" rx="10" fill="#123f70" stroke="#2abaff" stroke-width="2"/><text x="360" y="66" text-anchor="middle" fill="#e4f6ff" font-size="13" font-family="Arial">NEW LEAD</text><path d="M360 111L390 135L360 159L330 135Z" fill="#154d82" stroke="#42caff" stroke-width="2"/><text x="360" y="139" text-anchor="middle" fill="#fff" font-size="9" font-family="Arial">IF / ELSE</text><rect x="90" y="112" width="170" height="47" rx="9" fill="#10345a" stroke="#168dff" stroke-width="2"/><text x="175" y="141" text-anchor="middle" fill="#dff4ff" font-size="12" font-family="Arial">MATCH FOUND</text><rect x="460" y="112" width="170" height="47" rx="9" fill="#10345a" stroke="#168dff" stroke-width="2"/><text x="545" y="141" text-anchor="middle" fill="#dff4ff" font-size="12" font-family="Arial">NO MATCH</text><rect x="278" y="188" width="164" height="48" rx="9" fill="#124979" stroke="#28c2f2" stroke-width="2"/><text x="360" y="217" text-anchor="middle" fill="#fff" font-size="12" font-family="Arial">SEND EMAIL</text><rect x="90" y="214" width="170" height="43" rx="9" fill="#0e3458" stroke="#168dff"/><text x="175" y="240" text-anchor="middle" fill="#dff4ff" font-size="11" font-family="Arial">UPDATE CONTACT</text><rect x="460" y="214" width="170" height="43" rx="9" fill="#0e3458" stroke="#168dff"/><text x="545" y="240" text-anchor="middle" fill="#dff4ff" font-size="11" font-family="Arial">NOTIFY TEAM</text><circle cx="360" cy="135" r="58" fill="none" stroke="#28baff" stroke-opacity=".22" stroke-dasharray="5 8"/></svg>',
    '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="v6" x2="1"><stop stop-color="#087cff"/><stop offset="1" stop-color="#12d5f5"/></linearGradient></defs><text x="360" y="29" text-anchor="middle" fill="#9edcff" font-size="13" letter-spacing="3" font-family="Arial">QUALITY ASSURANCE • TEST & REVIEW</text><rect x="62" y="54" width="250" height="190" rx="12" fill="#0b1b32" stroke="#218fe2" stroke-width="2"/><text x="187" y="81" text-anchor="middle" fill="#d9f2ff" font-size="13" font-family="Arial">TEST CHECKLIST</text><g fill="#0c78d5"><circle cx="94" cy="112" r="11"/><circle cx="94" cy="151" r="11"/><circle cx="94" cy="190" r="11"/></g><g stroke="#fff" stroke-width="2.5" fill="none"><path d="M89 112l4 4 7 -9M89 151l4 4 7 -9M89 190l4 4 7 -9"/></g><g fill="#a9c9e9"><rect x="116" y="107" width="162" height="8" rx="4"/><rect x="116" y="146" width="140" height="8" rx="4"/><rect x="116" y="185" width="170" height="8" rx="4"/></g><path d="M329 148H377" stroke="#35c6ff" stroke-width="3" stroke-dasharray="5 5"/><path d="M367 138L379 148L367 158" fill="none" stroke="#35c6ff" stroke-width="3"/><rect x="397" y="65" width="260" height="165" rx="12" fill="#0b1b32" stroke="url(#v6)" stroke-width="2"/><rect x="414" y="82" width="226" height="18" rx="4" fill="#174b7c"/><rect x="414" y="111" width="105" height="100" rx="6" fill="#123d68"/><rect x="530" y="111" width="110" height="44" rx="6" fill="#1b5588"/><rect x="530" y="166" width="110" height="45" rx="6" fill="#143e6a"/><text x="583" y="138" text-anchor="middle" fill="#dff4ff" font-size="10" font-family="Arial">MOBILE</text><text x="467" y="166" text-anchor="middle" fill="#dff4ff" font-size="10" font-family="Arial">DESKTOP</text><circle cx="609" cy="62" r="20" fill="#0c3862" stroke="#39c8ff" stroke-width="2"/><path d="M600 62l6 6 12 -14" fill="none" stroke="#8be6ff" stroke-width="3" stroke-linecap="round"/></svg>'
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
    if (window.updateJourney3D) { window.updateJourney3D(active); } else { visual.innerHTML = visuals[active]; }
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


/* PREMIUM GOHIGHLEVEL 3D COVERFLOW */
(() => {
  const root=document.querySelector("[data-ghl-carousel]");
  if(!root) return;
  const track=root.querySelector("[data-ghl-track]");
  const slides=[...track.querySelectorAll("[data-ghl-slide]")];
  const dotsRoot=root.querySelector("[data-ghl-dots]");
  const count=root.querySelector("[data-ghl-count]");
  const progress=root.querySelector("[data-ghl-progress]");
  const prev=root.querySelector("[data-ghl-prev]");
  const next=root.querySelector("[data-ghl-next]");
  let active=0;
  const loaded=new Set();
  slides.forEach((slide,index)=>{
    const dot=document.createElement("button");
    dot.type="button";dot.className="ghl-dot";
    dot.setAttribute("aria-label","Show GHL project "+(index+1));
    dot.addEventListener("click",()=>show(index));
    dotsRoot.append(dot);
    slide.addEventListener("click",event=>{
      if(!slide.classList.contains("is-active") && !event.target.closest("a")) show(index);
    });
  });
  const dots=[...dotsRoot.children];
  function loadPreview(index){
    if(loaded.has(index)) return;
    const slide=slides[index],viewport=slide.querySelector("[data-ghl-viewport]");
    const frame=document.createElement("iframe");
    frame.src=slide.dataset.url;
    frame.title="Live GoHighLevel project "+(index+1);
    frame.loading="lazy";
    frame.referrerPolicy="strict-origin-when-cross-origin";
    frame.setAttribute("allow","fullscreen");
    viewport.replaceChildren(frame);
    loaded.add(index);
  }
  function show(index){
    active=(index+slides.length)%slides.length;
    slides.forEach((slide,i)=>{
      const delta=(i-active+slides.length)%slides.length;
      slide.classList.remove("is-active","is-prev","is-next","is-hidden-left","is-hidden-right");
      if(delta===0){slide.classList.add("is-active");slide.setAttribute("aria-hidden","false");}
      else if(delta===1){slide.classList.add("is-next");slide.setAttribute("aria-hidden","true");}
      else if(delta===slides.length-1){slide.classList.add("is-prev");slide.setAttribute("aria-hidden","true");}
      else {slide.classList.add(delta<slides.length/2?"is-hidden-right":"is-hidden-left");slide.setAttribute("aria-hidden","true");}
    });
    loadPreview(active);
    dots.forEach((dot,i)=>{dot.classList.toggle("is-active",i===active);dot.setAttribute("aria-current",i===active?"true":"false");});
    count.innerHTML=String(active+1).padStart(2,"0")+" <i>/</i> "+String(slides.length).padStart(2,"0");
    progress.style.width=((active+1)/slides.length*100)+"%";
  }
  prev.addEventListener("click",()=>show(active-1));
  next.addEventListener("click",()=>show(active+1));
  root.addEventListener("keydown",event=>{
    if(event.key==="ArrowLeft"){event.preventDefault();show(active-1);}
    if(event.key==="ArrowRight"){event.preventDefault();show(active+1);}
  });
  let touchX=0;
  track.addEventListener("touchstart",event=>{touchX=event.changedTouches[0].clientX;},{passive:true});
  track.addEventListener("touchend",event=>{const dx=event.changedTouches[0].clientX-touchX;if(Math.abs(dx)>55)show(active+(dx<0?1:-1));},{passive:true});
  show(0);
})();
