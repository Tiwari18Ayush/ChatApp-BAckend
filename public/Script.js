document.addEventListener('DOMContentLoaded',()=>{
let username = prompt("Enter your name:");
if (!username) username = "Guest";

let room = prompt("Enter room name:");
if (!room) room = "general";

const socket = io("http://localhost:4000");
socket.emit("joinRoom", { username, room });

const input = document.getElementById("input");
const sendBtn = document.getElementById("send");
const messages = document.getElementById("messages");
function createMessage(usernameText, text, isMine) {
    const msg = document.createElement("div");

    msg.textContent = usernameText + ": " + text;
    msg.classList.add("msg");

    if (isMine) {
        msg.classList.add("mine");   // right side
    } else {
        msg.classList.add("other");  // left side
    }

    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
}

// Fetch all historical messages
    socket.on("history", (messages) => {
  messages.forEach(msg => {
    const isMine = msg.username === username;
    createMessage(msg.username, msg.text, isMine);

  });
});
// 1. LISTEN for messages from others
socket.on("message", (data) => {
  const isMine = data.username === username;
  createMessage(data.username, data.text, isMine);
});


    // 2. SEND message logic
sendBtn.addEventListener("click", function () {
   const text = input.value;
   if(!text){
    return;
   }
   socket.emit("message", {
     username: username,
      text: text
   });
   input.value = "";
   messages.scrollTop = messages.scrollHeight;
  
});
})
