import { readFileSync, writeFileSync, readdirSync } from "node:fs";

// Produce a portable preview from Vite's output without changing the deploy build.
const assets = readdirSync("dist/assets");
const asset = ext => "dist/assets/" + assets.find(file => file.endsWith(ext));
const read = file => readFileSync(file, "utf8");
const inline = (file, type) =>
  "data:" + type + ";base64," + readFileSync(file).toString("base64");

const script = read(asset(".js"))
  .replaceAll("/workspace.jpg", inline("public/workspace.jpg", "image/jpeg"))
  .replaceAll("/avatar.svg", inline("public/avatar.svg", "image/svg+xml"))
  .replaceAll(asset(".jsx").slice(4), inline(asset(".jsx"), "text/plain"))
  .replaceAll("</script", "<\\/script");

const preview = read("index.html")
  .replace("</head>", () => "<style>" + read(asset(".css")) + "</style></head>")
  .replace(/<script.*<\/script>/, () => '<script type="module">' + script + "</script>");
writeFileSync("Osamah-Portfolio.html", preview);
