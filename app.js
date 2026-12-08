// Đổi URL này thành URL backend Vercel sau khi triển khai API.
const API_URL = "https://YOUR-VERCEL-PROJECT.vercel.app/api/chat";
const STORAGE_KEY = "anhdepzai_ai_chats_v1";
const $ = (s) => document.querySelector(s);
const messagesEl = $("#messages"), input = $("#messageInput"), welcome = $("#welcome");
let chats = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let currentId = chats[0]?.id || null;
let busy = false;

function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(chats)); renderHistory(); }
function current(){ return chats.find(c=>c.id===currentId); }
function newChat(){ const c={id:crypto.randomUUID(),title:"Cuộc trò chuyện mới",messages:[]}; chats.unshift(c);currentId=c.id;save();renderMessages(); }
function renderHistory(){ $("#history").innerHTML="";chats.forEach(c=>{const b=document.createElement("button");b.className="history-item"+(c.id===currentId?" active":"");b.textContent="▤ "+c.title;b.onclick=()=>{currentId=c.id;renderHistory();renderMessages()};$("#history").append(b)}); }
function renderMessages(){messagesEl.innerHTML="";const c=current();welcome.style.display=c&&c.messages.length?"none":"block";if(!c)return;c.messages.forEach(m=>addBubble(m.role,m.content,false));}
function addBubble(role,text,scroll=true){const row=document.createElement("div");row.className="message "+(role==="user"?"user":"assistant");const av=document.createElement("div");av.className="avatar";av.textContent=role==="user"?"B":"A";const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=text;row.append(av,bubble);messagesEl.append(row);if(scroll)$("#chatArea").scrollTop=$("#chatArea").scrollHeight;return bubble;}
function setBusy(v){busy=v;$("#sendBtn").disabled=v;input.disabled=v;}
async function send(text){text=text.trim();if(!text||busy)return;if(!current())newChat();const c=current();c.messages.push({role:"user",content:text});if(c.messages.length===1)c.title=text.slice(0,32);save();welcome.style.display="none";addBubble("user",text);input.value="";input.style.height="auto";const typing=addBubble("assistant","Đang suy nghĩ…");setBusy(true);
 try{if(API_URL.includes("YOUR-VERCEL-PROJECT"))throw new Error("Bạn chưa cấu hình API_URL. Hãy làm theo README để triển khai backend Vercel.");const response=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:c.messages.slice(-30)})});const data=await response.json();if(!response.ok)throw new Error(data.error||"Không thể kết nối AI.");const answer=data.reply||"AI chưa trả về nội dung.";typing.textContent=answer;c.messages.push({role:"assistant",content:answer});save();}
 catch(e){typing.textContent="Lỗi: "+e.message;}
 finally{setBusy(false);input.focus();$("#chatArea").scrollTop=$("#chatArea").scrollHeight;}
}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();send(input.value)});
input.addEventListener("input",()=>{input.style.height="auto";input.style.height=Math.min(input.scrollHeight,140)+"px"});
input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send(input.value)}});
$("#newChat").onclick=newChat;$("#themeBtn").onclick=()=>document.body.classList.toggle("light");$("#menuBtn").onclick=()=>$("#sidebar").classList.toggle("open");
document.querySelectorAll(".suggestion").forEach(b=>b.onclick=()=>send(b.dataset.prompt));
if(!chats.length)newChat();else{renderHistory();renderMessages();}
