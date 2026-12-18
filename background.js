chrome.downloads.onDeterminingFilename.addListener((item, suggest) => {
  const name = item.filename || "";
  const match = name.match(/snippet_[^/\\]+\.([a-zA-Z0-9]+)$/);
  if (!match) {
    suggest();
    return;
  }

  const ext = match[1].toLowerCase();
  const allowed = ["js", "cpp", "html", "css", "py", "sh", "txt"];
  const folder = allowed.includes(ext) ? ext : "other";
  const cleanFile = name.split(/[/\\]/).pop();

  suggest({
    filename: `snippets/${folder}/${cleanFile}`,
    conflictAction: "uniquify"
  });
});
