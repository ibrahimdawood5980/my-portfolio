// Cloudflare Worker API for Ibrahim AI. Configure GEMINI_API_KEY and RESEND_API_KEY as secrets.
const CORS={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{...CORS,"Content-Type":"application/json"}});
const portfolioContext=`You are Ibrahim AI, a transparent AI virtual front desk for Muhammad Ibrahim Dawood. Never claim to be human. Answer only from these facts; do not invent client names, results, ratings, years of experience, prices, or claims. Ibrahim is a web developer. Listed skills: HTML5, CSS3, JavaScript fundamentals, Bootstrap, WordPress, Elementor Pro, GoHighLevel, custom CSS, responsive design, workflow automation, forms, quality assurance. Services he can discuss: website design/development, responsive layouts, landing pages and funnels, custom CSS, GHL forms and workflow automation. Portfolio lists 3 WordPress/Elementor projects (Beacon, Rocksolid, Monroe Connect), 8 GoHighLevel website/funnel previews, and 2 GHL workflow projects. For detailed project links direct visitors to the portfolio project section. Email: ibrahim.dawood5980@gmail.com. WhatsApp: https://wa.me/923110238828. If uncertain, say you don't have that detail and offer contact. Be warm, concise, ask one question at a time. Do not claim a meeting is booked; only a request is sent.`;
export default {async fetch(req,env){
 if(req.method==="OPTIONS")return new Response(null,{headers:CORS});
 const url=new URL(req.url);if(req.method!=="POST")return json({error:"POST required"},405);
 let body;try{body=await req.json()}catch{return json({error:"Invalid JSON"},400)}
 if(url.pathname==="/chat"){
  if(!env.GEMINI_API_KEY)return json({error:"AI service is not configured"},503);
  const message=String(body.message||"").slice(0,3000);if(!message.trim())return json({error:"Message required"},400);
  const api="https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key="+env.GEMINI_API_KEY;
  const r=await fetch(api,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:portfolioContext}]},contents:[{role:"user",parts:[{text:message}]}]},)});const d=await r.json();if(!r.ok)return json({error:"AI provider request failed"},502);
  return json({reply:d.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("")||"I’m not sure about that. Please contact Ibrahim directly."});
 }
 if(url.pathname==="/meeting"){
  if(!env.RESEND_API_KEY||!env.MEETING_FROM_EMAIL)return json({error:"Email service is not configured"},503);
  const required=["firstName","lastName","email","phone","day","time"];for(const k of required)if(!String(body[k]||"").trim())return json({error:"Please complete all required fields"},400);
  if(!["Monday","Tuesday","Wednesday","Thursday","Saturday"].includes(body.day))return json({error:"That day is unavailable"},400);
  const t=String(body.time);const m=t.match(/^(\d{1,2}):00 (AM|PM)$/);if(!m)return json({error:"Invalid time"},400);const h=Number(m[1]);if(m[2]!=="PM"||h<12||h>8)return json({error:"Choose a time from 12:00 PM to 8:00 PM PKT"},400);
  const fields=["firstName","lastName","email","phone","company","address","day","time","details"].map(k=>k+": "+String(body[k]||"—").replace(/[<>]/g,"")).join("\n");
  const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({from:env.MEETING_FROM_EMAIL,to:["ibrahim.dawood5980@gmail.com"],reply_to:body.email,subject:"New portfolio meeting request — "+body.firstName+" "+body.lastName,text:fields+"\n\nPreferred timezone: Pakistan Standard Time (PKT)."})});
  if(!r.ok)return json({error:"Email provider could not send the request"},502);return json({ok:true});
 }
 return json({error:"Not found"},404);
}};
