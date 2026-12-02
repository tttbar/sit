// Copies the web app into www/, which is Capacitor's webDir.
// index.html stays at the repo root so it can still be opened directly in a browser.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const out = path.join(root, "www");

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.copyFileSync(path.join(root, "index.html"), path.join(out, "index.html"));
console.log("Copied index.html -> www/");
