/* Ibrahim AI Virtual Front Desk — portfolio-grounded assistant */
(() => {
 const API_BASE = window.IBRAHIM_AI_API || ""; // Set to your deployed Cloudflare Worker URL.
 const projects = [
  ["Beacon","WordPress / Elementor","https://beacon.themerex.net/?storefront=envato-elements#"],
  ["Rocksolid","WordPress / Elementor","https://rocksolid.oceanwp.org/"],
  ["Monroe Connect","WordPress / Elementor","https://monroeconnect.com/"],
  ...[
   "IOsC1UiClyD26H9IV0Mu","dqqTU55KYhQP9cSbCDjj","iKhYcuN13wwF3IZ0QnXr","HoY5Xqotxv7LNEApjGl7",
   "TaDoktyuvWUWbYgGxCXu","7yjDwOdchhX3oHAGkbNc","z0t35wyZMeCic28pxt7k","BDSdkJFs1vSdC7Z53iIG"
  ].map((id,i)=>["GoHighLevel Website / Funnel "+(i+1),"GHL Website & Funnel","https://go.tis.link/preview/"+id]),
  ["GHL Workflow Project 01","Form submission and conditional automation","https://app.convertdot.com/v2/location/rIHhzJuw6ZzM0JvHrXBa/automation/workflow/ac80736c-7e94-4765-86a6-65cfad5ec555"],
  ["GHL Workflow Project 02","Workflow conditions and automated actions","https://app.convertdot.com/v2/location/rIHhzJuw6ZzM0JvHrXBa/automation/workflow/a234041a-7e7b-4c97-9660-9311ca1e38fb"]
 ];
 const skills = "HTML5, CSS3, JavaScript fundamentals, Bootstrap, WordPress, Elementor Pro, GoHighLevel, custom CSS, responsive design, workflow automation, forms and quality assurance.";
 const style = document.createElement("link"); style.rel="stylesheet"; style.href="ibrahim-ai.css"; document.head.appendChild(style);
 const launcher=document.createElement("button"); launcher.id="ibrahim-ai-launcher"; launcher.innerHTML='<span class="iai-dot"></span> Chat with Ibrahim AI';
 launcher.setAttribute("aria-label","Open Ibrahim AI virtual front desk");
 const panel=document.createElement("section"); panel.id="ibrahim-ai-panel"; panel.setAttribute("aria-label","Ibrahim AI virtual front desk");
 panel.innerHTML='<div class="iai-head"><div class="iai-brand"><div class="iai-avatar">IA</div><div><strong>Ibrahim AI</strong><small>Virtual Front Desk · AI assistant</small></div></div><button class="iai-close" aria-label="Close chat">×</button></div><div class="iai-messages" aria-live="polite"></div><div class="iai-typing">Ibrahim AI is thinking…</div><div class="iai-quick"></div><form class="iai-compose"><input aria-label="Message" placeholder="Ask about Ibrahim, projects or services…" autocomplete="off"><button class="iai-send" aria-label="Send">➤</button></form>';
 document.body.append(launcher,panel);
 const messages=panel.querySelector(".iai-messages"), quick=panel.querySelector(".iai-quick"), input=panel.querySelector(".iai-compose input"), typing=panel.querySelector(".iai-typing");
 let greeted=false, projectIndex=0, stage=0;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function say(text,who="bot",html=false){const d=document.createElement("div");d.className="iai-msg "+(who==="user"?"iai-user":"iai-bot");d.innerHTML=html?text:esc(text);messages.append(d);messages.scrollTop=messages.scrollHeight;return d}
 function choices(items){quick.innerHTML="";items.forEach(([label,fn])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=fn;quick.append(b)})}
 function showProject(){if(projectIndex>=projects.length){say("That’s the current set of 13 portfolio links. Would you like to explore Ibrahim’s services and skills, or discuss a project?");choices([["Services & skills",showSkills],["Book a meeting",showContact],["Ask a question",()=>input.focus()]]);return}const p=projects[projectIndex++];say('<div class="iai-card"><strong>'+esc(p[0])+'</strong><small>'+esc(p[1])+'</small><br><a href="'+esc(p[2])+'" target="_blank" rel="noopener">Open project ↗</a></div>',"bot",true);choices([["Next project",showProject],["Services & skills",showSkills],["Book a meeting",showContact]])}
 function showIntro(){stage=1;say("Ibrahim is a web developer focused on building responsive websites and practical digital experiences. His journey includes front-end fundamentals, WordPress and Elementor Pro, GoHighLevel websites and funnels, forms, workflows and automation.");choices([["Show projects",()=>{projectIndex=0;showProject()}],["Services & skills",showSkills],["Ask me anything",()=>input.focus()]])}
 function showSkills(){stage=2;say("Ibrahim’s listed skills include "+skills+" He can help with website design and development, responsive layouts, landing pages and funnels, custom CSS, forms and GHL workflow automation.");choices([["See projects",()=>{projectIndex=0;showProject()}],["Book a meeting",showContact],["Ask a question",()=>input.focus()]])}
 function showContact(){stage=3;say("You can contact Ibrahim directly using either option below. Choose the channel that works best for you.");say('<div class="iai-card"><strong>Contact Ibrahim</strong><p>Email: <a href="mailto:ibrahim.dawood5980@gmail.com">ibrahim.dawood5980@gmail.com</a></p><p>WhatsApp: <a href="https://wa.me/923110238828" target="_blank" rel="noopener">+92 311 0238828</a></p></div>',"bot",true);choices([["Email Ibrahim",()=>window.location.href="mailto:ibrahim.dawood5980@gmail.com"],["WhatsApp Ibrahim",()=>window.open("https://wa.me/923110238828","_blank","noopener")],["Back to services",showSkills]])}
 async function ask(q){say(q,"user");input.value="";choices([]);if(API_BASE){typing.style.display="block";try{const r=await fetch(API_BASE.replace(/\/$/,"")+"/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:q,history:[]})});const data=await r.json();if(!r.ok)throw new Error(data.error||"Request failed");say(data.reply||"I’m not sure about that detail. You can contact Ibrahim directly on WhatsApp: https://wa.me/923110238828");}catch(e){say("I can’t reach the AI service right now. Please try again later, or message Ibrahim directly on WhatsApp: https://wa.me/923110238828");}finally{typing.style.display="none";}return}
 const s=q.toLowerCase();let reply;
 if(/project|work|portfolio|website.*link/.test(s)){reply="I can show Ibrahim’s real portfolio projects one at a time.";say(reply);projectIndex=0;showProject();return}
 if(/skill|service|what.*do|offer/.test(s)){showSkills();return}
 if(/who|about|introduc|experience|ibrahim/.test(s)){showIntro();return}
 if(/meet|book|appointment|call|schedule/.test(s)){showContact();return}
 if(/\b(picture|photo|photograph|image|pic)\b/.test(s) && /\b(ibrahim|his|him)\b/.test(s)){say('Here is Ibrahim’s portfolio photo:<div class="iai-card"><img src="bilal.webp" alt="Muhammad Ibrahim" style="display:block;width:100%;max-width:220px;max-height:240px;object-fit:cover;border-radius:12px;margin:8px auto 0"></div>',"bot",true);choices([["About Ibrahim",showIntro],["View projects",()=>{projectIndex=0;showProject()}]]);return}
 if(/\b(number|phone|mobile|cell|contact number|telephone|whatsapp number)\b/.test(s)){say("Ibrahim’s contact number is +92 311 0238828. You can call or WhatsApp him using this link: https://wa.me/923110238828");choices([["Request a meeting",showContact],["Ask another question",()=>input.focus()]]);return}
 if(/\b(whatsapp|contact|email|reach|call|phone)\b/.test(s)){say("You can email Ibrahim at ibrahim.dawood5980@gmail.com or call/WhatsApp him at +92 311 0238828.");choices([["Open WhatsApp",()=>window.open("https://wa.me/923110238828","_blank","noopener")],["Request a meeting",showContact]]);return}
 reply="I can help with Ibrahim’s background, skills, services, 13 listed project links, or a meeting request. What would you like to know?";say(reply);choices([["Introduction",showIntro],["View projects",()=>{projectIndex=0;showProject()}],["Services & skills",showSkills],["Book a meeting",showContact]]);
 }
 launcher.onclick=()=>{panel.classList.add("iai-open");launcher.style.display="none";if(!greeted){greeted=true;say("Hello and welcome! 👋 I’m Ibrahim AI, the virtual front desk for Muhammad Ibrahim’s portfolio. I’m an AI assistant, here to guide you through his work, skills and services, answer questions, and help you request a meeting. What brings you here today?");choices([["Meet Ibrahim",showIntro],["Explore projects",()=>{projectIndex=0;showProject()}],["Services & skills",showSkills],["Book a meeting",showContact]])}};
 panel.querySelector(".iai-close").onclick=()=>{panel.classList.remove("iai-open");launcher.style.display="flex"};
 panel.querySelector(".iai-compose").addEventListener("submit",e=>{e.preventDefault();const q=input.value.trim();if(q)ask(q)});

})();
