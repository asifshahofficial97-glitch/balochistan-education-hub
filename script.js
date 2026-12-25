// Balochistan Education Hub — client-side interactions
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const STORAGE_KEY = "beh_demo_notices_v1";
const defaultNotices = [
 {id:"sample-1",title:"Scholarship announcements and financial aid",category:"Scholarships",description:"Explore available scholarships and financial support. Always review the official eligibility criteria and deadline before applying.",date:"Featured update",link:""},
 {id:"sample-2",title:"University admission updates",category:"University Admissions",description:"Follow university admission notices, application schedules and merit-list announcements through official university websites.",date:"Student guidance",link:""},
 {id:"sample-3",title:"Nursing admissions and NCAT preparation",category:"Nursing Admissions",description:"Find general guidance about nursing admissions, entry tests and required documents. Confirm current details with the relevant institution.",date:"Admission guidance",link:""},
 {id:"sample-4",title:"Government job application guidance",category:"Government Jobs",description:"Understand job advertisements, eligibility conditions and common application documents before submitting an application.",date:"Career information",link:""},
 {id:"sample-5",title:"HEC Balochistan and FATA scholarships",category:"HEC Scholarships",description:"Check HEC scholarship announcements and verify application instructions, required documents and closing dates on the official HEC portal.",date:"Scholarship guidance",link:""},
 {id:"sample-6",title:"MDCAT, NCAT and test preparation",category:"Test Preparation",description:"Use a planned study routine, practice MCQs and review past papers. Check the relevant testing body's official syllabus and notices.",date:"Test preparation",link:""}
];
let activeFilter = "All";
let customNotices = loadCustom();
let language = "en";
function loadCustom(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]")}catch{return []}}
function allNotices(){return [...customNotices,...defaultNotices]}
function categoryFilter(category){if(["University Admissions","Nursing Admissions"].includes(category))return "Admissions";if(["Government Jobs"].includes(category))return "Jobs";if(["HEC Scholarships"].includes(category))return "Scholarships";return category}
function renderNotices(){
 const term = ($("#searchInput").value||"").trim().toLowerCase();
 const filtered=allNotices().filter(n=>{
  const categoryMatch=activeFilter==="All"||categoryFilter(n.category)===activeFilter||n.category===activeFilter;
  const textMatch=!term||`${n.title} ${n.category} ${n.description}`.toLowerCase().includes(term);
  return categoryMatch&&textMatch;
 });
 $("#noticeGrid").innerHTML=filtered.map(n=>`<article class="notice-card"><div class="notice-meta"><span class="notice-tag">${escapeHtml(n.category)}</span><span class="notice-date">${escapeHtml(n.date||"Hub update")}</span></div><h3>${escapeHtml(n.title)}</h3><p>${escapeHtml(n.description)}</p>${n.link?`<a class="notice-link" href="${safeUrl(n.link)}" target="_blank" rel="noopener">Official information ↗</a>`:`<span class="notice-link">Read details carefully →</span>`}</article>`).join("");
 $("#emptyState").hidden=filtered.length!==0;
}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function safeUrl(v){try{const u=new URL(v);return ["http:","https:"].includes(u.protocol)?escapeHtml(u.href):"#"}catch{return "#"}}
$("#year").textContent=new Date().getFullYear();
renderNotices();
$("#searchInput").addEventListener("input",renderNotices);
$("#clearSearch").addEventListener("click",()=>{$("#searchInput").value="";renderNotices()});
$$(".filter").forEach(b=>b.addEventListener("click",()=>{$$(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;renderNotices()}));
$$(".category-card").forEach(card=>card.addEventListener("click",()=>{const c=card.dataset.category;activeFilter=categoryFilter(c);$$(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderNotices()}));
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$$('#mainNav a').forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
$("#langToggle").addEventListener("click",()=>{
 language=language==="en"?"ur":"en";document.documentElement.lang=language;document.body.classList.toggle("urdu-mode",language==="ur");
 $$("[data-en][data-ur]").forEach(el=>el.textContent=el.dataset[language]);
 $("#langToggle").textContent=language==="en"?"اردو":"English";
 $("#searchInput").placeholder=language==="ur"?"اسکالرشپ، داخلے، نوکریاں تلاش کریں...":"Search scholarships, admissions, jobs...";
 $("#chatInput").placeholder=language==="ur"?"اپنا سوال لکھیں...":"Type your question...";
});
function addMessage(text,who){const el=document.createElement("div");el.className=`chat-bubble ${who}`;el.textContent=text;$("#chatMessages").appendChild(el);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight}
function demoAnswer(q){
 const s=q.toLowerCase();
 if(/document|دستاویز|کاغذات/.test(s))return "Common documents may include a CNIC or B-Form, domicile/local certificate, academic marksheets, photographs and income documents if requested. The exact list depends on the institution or scholarship. Follow the official advertisement.";
 if(/eligib|اہلیت|شرط/.test(s))return "Eligibility varies by opportunity. Check the required district/domicile, education level, marks, age limit and deadline in the official advertisement. If you share the notice text, I can help explain it.";
 if(/nurs|nc(at)?|نرس/.test(s))return "For nursing admissions, check the university's official prospectus for eligibility, entry-test requirements, seat allocation, fee details and deadlines. Do not rely on unofficial dates.";
 if(/job|نوکری|ملازمت/.test(s))return "For a job advertisement, review the post title, required qualification, age limit, domicile quota, application method, fee (if any) and closing date. Use only the official recruitment portal or department notice.";
 if(/mdcat|test|ٹیسٹ|امتحان/.test(s))return "Start with the official syllabus and test pattern. Make a weekly study plan, practise topic-wise MCQs and review mistakes. Confirm dates and syllabus with the official testing authority.";
 if(/scholar|اسکالر/.test(s))return "To apply for a scholarship: read the official announcement, check eligibility and deadline, prepare the requested documents, complete the official form carefully, submit it and save the confirmation. Share the announcement if you want help understanding it.";
 if(/admi|داخلہ|university|جامعہ/.test(s))return "For admission guidance, check the university prospectus, programme eligibility, application deadline, entry-test details, fee structure and merit-list schedule. Always verify information on the university's official website.";
 return "I can provide general guidance about scholarships, admissions, nursing, jobs, test preparation and application documents. Please mention the opportunity name or paste its advertisement. This is a demo assistant, so it does not verify live announcements.";
}
async function askAssistant(question){
 const q=question.trim();if(!q)return;addMessage(q,"user");$("#chatInput").value="";
 // Optional secure backend: set window.BEH_AI_ENDPOINT in config.js to your HTTPS server endpoint.
 const endpoint=window.BEH_AI_ENDPOINT;
 if(endpoint){
  try{const res=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:q,language})});if(!res.ok)throw new Error("Backend unavailable");const data=await res.json();addMessage(data.reply||"No response received.","bot");return}
  catch(e){addMessage("The live assistant is temporarily unavailable. Here is general demo guidance: "+demoAnswer(q),"bot");return}
 }
 addMessage(demoAnswer(q),"bot");
}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();askAssistant($("#chatInput").value)});
$$(".suggestions button").forEach(b=>b.addEventListener("click",()=>askAssistant(b.textContent)));
$("#resetChat").addEventListener("click",()=>{$("#chatMessages").innerHTML="";addMessage("Assalam-o-Alaikum! 👋 Ask me about scholarships, admissions, jobs or required documents.","bot")});
// Local demo CMS — not secure and not a live publishing system.
const modal=$("#adminModal");
$("#adminOpen").addEventListener("click",()=>modal.hidden=false);
$("#adminClose").addEventListener("click",()=>modal.hidden=true);
modal.addEventListener("click",e=>{if(e.target===modal)modal.hidden=true});
$("#adminForm").addEventListener("submit",e=>{
 e.preventDefault();
 if($("#adminPass").value!=="beh-demo"){alert("Incorrect demo passcode.");return}
 const title=$("#noticeTitle").value.trim(),description=$("#noticeDescription").value.trim(),link=$("#noticeLink").value.trim();
 if(link&&!/^https?:\/\//i.test(link)){alert("Please enter a valid http or https link.");return}
 customNotices.unshift({id:"custom-"+Date.now(),title,category:$("#noticeCategory").value,description,link,date:new Date().toLocaleDateString()});
 localStorage.setItem(STORAGE_KEY,JSON.stringify(customNotices));renderNotices();e.target.reset();alert("Saved in this browser only. It is not published to other visitors.");modal.hidden=true;
});
$("#exportNotices").addEventListener("click",()=>{
 const blob=new Blob([JSON.stringify(customNotices,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="beh-demo-notices.json";a.click();URL.revokeObjectURL(url);
});
$("#clearCustom").addEventListener("click",()=>{if(confirm("Delete all locally saved demo notices from this browser?")){customNotices=[];localStorage.removeItem(STORAGE_KEY);renderNotices()}});
