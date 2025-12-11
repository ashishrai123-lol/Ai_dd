// Placeholder full feature script with safe API handling
function login(){
 let u=document.getElementById("username").value;
 let k=document.getElementById("apiKey").value;
 if(!u||!k){alert("Enter username + API key");return;}
 localStorage.setItem("currentUser",u);
 localStorage.setItem("apikey_"+u,k);
 document.getElementById("loginPage").style.display="none";
 document.getElementById("chatPage").style.display="block";
}
function logout(){
 localStorage.removeItem("currentUser");
 location.reload();
}
async function sendMessage(){
 let u=localStorage.getItem("currentUser");
 let key=localStorage.getItem("openai apikey_"+u);
 let m=document.getElementById("msgInput").value;
 if(!m)return;
 let box=document.getElementById("chatBox");
 box.innerHTML += "<div><b>You:</b> "+m+"</div>";
 document.getElementById("msgInput").value="";
 let r=await fetch("https://api.openai.com/v1/chat/completions",{
  method:"POST",
  headers:{ "Content-Type":"application/json", "Authorization":"Bearer "+key },
  body:JSON.stringify({model:"gpt-3.5-turbo",messages:[{role:"user",content:m}]})
 });
 let d=await r.json();
 let reply=d.choices?.[0]?.message?.content||"Error";
 box.innerHTML += "<div><b>AI:</b> "+reply+"</div>";
 box.scrollTop=box.scrollHeight;
}
function startCamera(){
 navigator.mediaDevices.getUserMedia({video:true}).then(stream=>{
  document.getElementById("camera").srcObject=stream;
 });
}
function scanQR(){
 navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}}).then(stream=>{
  document.getElementById("qrVideo").srcObject=stream;
 });
}
function backup(){
 let u=localStorage.getItem("currentUser");
 let data=localStorage.getItem("history_"+u)||"[]";
 let blob=new Blob([data],{type:"application/json"});
 let a=document.createElement("a");
 a.href=URL.createObjectURL(blob);
 a.download="backup.json";
 a.click();
}
