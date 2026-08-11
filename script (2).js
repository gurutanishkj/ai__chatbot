// bot.js - handles the chat window, user input, and canned replies

let msgBox = document.getElementById("msgBox");
let sendForm = document.getElementById("sendForm");
let txtInput = document.getElementById("txtInput");

// adds a chat bubble to the screen for either "me" or "bot"
function showMsg(msgText, who) {
  let wrapper = document.createElement("div");
  wrapper.className = "message " + who;

  let bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = msgText;

  wrapper.appendChild(bubble);
  msgBox.appendChild(wrapper);
  msgBox.scrollTop = msgBox.scrollHeight;

  return wrapper;
}

// little "typing..." placeholder while the bot "thinks"
function showTyping() {
  let wrapper = document.createElement("div");
  wrapper.className = "message bot typing";

  let bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = "Typing...";

  wrapper.appendChild(bubble);
  msgBox.appendChild(wrapper);
  msgBox.scrollTop = msgBox.scrollHeight;

  return wrapper;
}

sendForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let userText = txtInput.value.trim();
  if (userText === "") {
    return;
  }

  showMsg(userText, "user");
  txtInput.value = "";

  let typingBubble = showTyping();

  // little delay so it doesn't feel instant
  setTimeout(function () {
    typingBubble.remove();
    let reply = botResponse(userText);
    showMsg(reply, "bot");
  }, 500);
});

// basic keyword matching for now, can be swapped for something smarter later
function botResponse(userText) {
  let msg = userText.toLowerCase();

  if (msg.includes("hello") || msg.includes("hi")) {
    return "Hey there! What's up?";
  }

  if (msg.includes("how are you")) {
    return "Doing good, thanks for asking! How about you?";
  }

  if (msg.includes("help")) {
    return "Not much to me yet - just edit botResponse() in script.js to add more replies.";
  }

  if (msg.includes("bye")) {
    return "See ya! Take care.";
  }

  return 'You said: "' + userText + '"';
}
