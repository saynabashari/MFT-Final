import { defineConfig } from "vite";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import { readFileSync, renameSync, writeFileSync } from "node:fs";

function setupSignup(server) {
  server.middlewares.use("/api/users", async (req, res) => {
    if (req.method !== "POST") return res.writeHead(405).end();
    if (!req.headers["content-type"]?.startsWith("application/json")) {
      return res.writeHead(415).end();
    }

    try {
      let body = "";
      req.setEncoding("utf8");
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 8192) return res.writeHead(413).end();
      }

      const data = JSON.parse(body);
      const username =
        typeof data?.username === "string" ? data.username.trim() : "";
      const email =
        typeof data?.email === "string" ? data.email.trim().toLowerCase() : "";
      const password = typeof data?.password === "string" ? data.password : "";
      if (
        username.length < 3 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        password.length < 6 ||
        !/\d/.test(password)
      ) {
        return res.writeHead(400).end();
      }

      const database = JSON.parse(readFileSync("users.json", "utf8"));
      const exists = database.users.some(
        (user) =>
          user.email.toLowerCase() === email ||
          user.username.toLowerCase() === username.toLowerCase(),
      );
      if (exists) return res.writeHead(409).end();

      const salt = randomBytes(16).toString("hex");
      const hash = scryptSync(password, salt, 64).toString("hex");
      database.users.push({
        id: randomUUID(),
        username,
        email,
        password: `scrypt:${salt}:${hash}`,
      });
      writeFileSync("users.json.tmp", JSON.stringify(database, null, 2) + "\n");
      renameSync("users.json.tmp", "users.json");
      res.writeHead(201).end();
    } catch (error) {
      res.writeHead(error instanceof SyntaxError ? 400 : 500).end();
    }
  });
}

export default defineConfig({
  server: {
    fs: {
      deny: [
        ".env",
        ".env.*",
        "*.{crt,pem,key,p12,pfx,cer,der}",
        ".npmrc",
        ".yarnrc.yml",
        "**/.git/**",
        "users.json*",
      ],
    },
  },
  build: {
    rolldownOptions: { input: ["index.html", "login.html"] },
  },
  plugins: [
    {
      name: "signup",
      configureServer: setupSignup,
      configurePreviewServer: setupSignup,
    },
  ],
});
