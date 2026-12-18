
function getExtension(codeEl, preEl) {
  const classes = `${codeEl.className || ""} ${preEl.className || ""}`.toLowerCase();

  if (classes.includes("javascript") || classes.includes("lang-js") || classes.includes("language-js")) return "js";
  if (classes.includes("cpp") || classes.includes("c++")) return "cpp";
  if (classes.includes("html")) return "html";
  if (classes.includes("css")) return "css";
  if (classes.includes("python") || classes.includes("lang-py")) return "py";
  if (classes.includes("bash") || classes.includes("shell") || classes.includes("sh")) return "sh";

  const text = codeEl.innerText;
  if (text.includes("#include") && text.includes("int main")) return "cpp";
  if (text.includes("<!DOCTYPE html") || text.includes("</html>")) return "html";
  if (text.includes("console.log(") || text.includes("function ") || text.includes("const ")) return "js";

  return "txt";
}

function attachButtonToPre(pre) {
  if (pre.dataset.sandboxAttached) return;
  const code = pre.querySelector("code") || pre;
  if (!code.innerText.trim()) return;

  pre.dataset.sandboxAttached = "true";

  const currentPos = window.getComputedStyle(pre).position;
  if (currentPos === "static") {
    pre.style.position = "relative";
  }

  const btn = document.createElement("button");
  btn.textContent = "Save";
  btn.className = "sandbox-save-btn";
  btn.type = "button";

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const ext = getExtension(code, pre);
    const filename = `snippet_${Date.now()}.${ext}`;
    const blob = new Blob([code.innerText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);



    btn.textContent = `Saved .${ext}`;
    btn.classList.add("saved");
    setTimeout(() => {
      btn.textContent = "Save";
      btn.classList.remove("saved");
    }, 1500);
  });

  pre.appendChild(btn);
}

function scanCodeBlocks() {
  document.querySelectorAll("pre").forEach(attachButtonToPre);
}

scanCodeBlocks();

const observer = new MutationObserver(() => {
  scanCodeBlocks();
});

observer.observe(document.body, { childList: true, subtree: true });