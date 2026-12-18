import fs from "node:fs";

const file = new URL("../src/components/Hero.jsx", import.meta.url);
let s = fs.readFileSync(file, "utf8");

s = s.replace(/import \{ motion \} from "framer-motion";\n/, "");
s = s.replace(/motion\./g, "");
s = s.replace(/\s+initial=\{\{[\s\S]*?\}\}/g, "");
s = s.replace(/\s+animate=\{\{[\s\S]*?\}\}/g, "");
s = s.replace(/\s+transition=\{\{[\s\S]*?\}\}/g, "");

fs.writeFileSync(file, s);
console.log("Hero.jsx cleaned");