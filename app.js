const form = document.querySelector("#hashForm");
const inputText = document.querySelector("#inputText");
const outputHash = document.querySelector("#outputHash");
const statusMessage = document.querySelector("#statusMessage");
const clearBtn = document.querySelector("#clearBtn");
const copyBtn = document.querySelector("#copyBtn");
const lastUpdated = document.querySelector("#lastUpdated");

let currentHash = "";

function showLastUpdated() {
  const timestamp = window.BUILD_INFO?.lastUpdated;

  if (!timestamp) {
    lastUpdated.textContent = "Last updated: unavailable";
    return;
  }

  const updatedAt = new Date(timestamp);
  lastUpdated.textContent = `Last updated: ${updatedAt.toLocaleString([], {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })}`;
}
function formatHash(hash) {
  const midpoint = Math.ceil(hash.length / 2);
  return `${hash.slice(0, midpoint)}\n${hash.slice(midpoint)}`;
}

async function sha256Hex(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function generateHash() {
  const normalizedInput = inputText.value.replace(/ +$/, "");
  currentHash = await sha256Hex(normalizedInput);
  outputHash.textContent = formatHash(currentHash);
  outputHash.classList.remove("placeholder");
  copyBtn.hidden = false;
  statusMessage.textContent = "Hash generated successfully";
}

function clearAll() {
  inputText.value = "";
  outputHash.textContent = "Hash will appear here...";
  outputHash.classList.add("placeholder");
  statusMessage.textContent = "";
  copyBtn.hidden = true;
  currentHash = "";
  inputText.focus();
}

async function copyToClipboard() {
  if (!currentHash) return;

  try {
    await navigator.clipboard.writeText(currentHash);
    statusMessage.textContent = "Hash copied to clipboard";
    window.setTimeout(() => {
      statusMessage.textContent = "";
    }, 2000);
  } catch {
    statusMessage.textContent = "Could not copy hash";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  generateHash();
});

inputText.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    generateHash();
  }
});

clearBtn.addEventListener("click", clearAll);
copyBtn.addEventListener("click", copyToClipboard);

window.addEventListener("load", () => {
  showLastUpdated();
  inputText.focus();
});
