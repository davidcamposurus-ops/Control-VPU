const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of ["index.html"]) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || "";
const adminEmail = process.env.ADMIN_EMAIL || "";

const config = [
  "window.VPU_CONFIG = Object.freeze(",
  JSON.stringify({
    supabaseUrl,
    supabaseAnonKey,
    adminEmail
  }, null, 2),
  ");",
  ""
].join("\n");

fs.writeFileSync(path.join(output, "config.js"), config, "utf8");
console.log("Build concluido em dist/");
