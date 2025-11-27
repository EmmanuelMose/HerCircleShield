console.log("HerCircle Shield content script running...");

const harassmentWords = [
  "idiot",
  "stupid",
  "bitch",
  "whore",
  "kill yourself",
  "trash",
  "ugly"
];

function scanPage() {
  const text = document.body.innerText.toLowerCase();

  for (const word of harassmentWords) {
    if (text.includes(word)) {
      console.log("Harassment detected:", word);

      chrome.runtime.sendMessage({
        type: "HARASSMENT_DETECTED",
        message: word
      });

      injectOverlay(word);
      break;
    }
  }
}

function injectOverlay(word) {
  const iframe = document.createElement("iframe");
  iframe.src = chrome.runtime.getURL("overlay.html");
  iframe.style.position = "fixed";
  iframe.style.top = "20px";
  iframe.style.right = "20px";
  iframe.style.width = "300px";
  iframe.style.height = "150px";
  iframe.style.zIndex = "9999999999";
  iframe.style.border = "none";
  iframe.style.borderRadius = "10px";
  iframe.style.boxShadow = "0 0 10px rgba(0,0,0,0.4)";

  document.body.appendChild(iframe);

  setTimeout(() => iframe.remove(), 8000);
}

setInterval(scanPage, 3000);
