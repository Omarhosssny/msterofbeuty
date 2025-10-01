// vite.ts
import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { createServer as createViteServer, createLogger } from "vite";
import { nanoid } from "nanoid";
import { fileURLToPath } from "url"; // لتحويل import.meta.url لمسار Windows صحيح

const viteLogger = createLogger();

// دالة تسجيل اللوجات
export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

// إعداد Vite في وضع التطوير
export async function setupVite(app: Express) {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "custom",
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      },
    },
  });

  // استخدم Vite middleware
  app.use(vite.middlewares);

  // Catch-all route لكل طلبات الـ frontend
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;

    try {
      // حساب __dirname بطريقة تدعم Windows و ESM
      const __dirname = path.dirname(fileURLToPath(import.meta.url));

      const clientTemplate = path.resolve(__dirname, "..", "client", "index.html");

      // قراءة index.html من القرص
      let template = await fs.promises.readFile(clientTemplate, "utf-8");

      // إضافة رقم عشوائي للـ script لتحديث HMR
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );

      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });

  log("Vite middleware is ready!");
}

// serve static files في الإنتاج
export function serveStatic(app: Express) {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const distPath = path.resolve(__dirname, "public");

  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }

  app.use(express.static(distPath));

  // fallthrough إلى index.html
  app.use("*", (_req, res) => {
    res.sendFile(path.resolve(distPath, "index.html"));
  });

  log("Serving static files from " + distPath);
}
