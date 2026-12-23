/* Run before publishing:  node bump-version.js
   Changes the ?v=... on every CSS/JS link in the HTML pages, so returning
   visitors get the new files instead of old copies saved by their browser. */
const fs = require("fs");
const path = require("path");
const version = new Date().toISOString().replace(/\D/g, "").slice(0, 14);
["index.html", "project.html"].forEach(function (name) {
  const file = path.join(__dirname, name);
  fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace(/\?v=\d+/g, "?v=" + version));
});
console.log("Version is now " + version);
