import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";
import { createServer } from "http";

const app = express();
const httpServer = createServer(app);

declare module "http" {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  }),
);

app.use(express.urlencoded({ extended: false }));

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      log(logLine);
    }
  });

  next();
});

/**
 * Fonction pour essayer de démarrer le serveur sur un port donné
 * Si le port est occupé, essaie le port suivant automatiquement
 */
async function startServer(initialPort: number, maxAttempts: number = 10): Promise<void> {
  let currentPort = initialPort;
  let attempts = 0;

  while (attempts < maxAttempts) {
    try {
      await new Promise<void>((resolve, reject) => {
        const server = httpServer.listen(
          {
            port: currentPort,
            host: "0.0.0.0",
            reusePort: true,
          },
          () => {
            log(`🚀 Serveur démarré avec succès sur le port ${currentPort}`);
            resolve();
          }
        );

        server.on("error", (err: any) => {
          if (err.code === "EADDRINUSE") {
            reject(new Error(`Port ${currentPort} est déjà utilisé`));
          } else {
            reject(err);
          }
        });
      });

      // Si on arrive ici, le serveur a démarré avec succès
      return;
    } catch (error: any) {
      if (error.message.includes("déjà utilisé")) {
        log(`⚠️  Port ${currentPort} occupé, essai du port ${currentPort + 1}...`);
        currentPort++;
        attempts++;
      } else {
        // Autre type d'erreur, on la propage
        throw error;
      }
    }
  }

  throw new Error(
    `Impossible de démarrer le serveur après ${maxAttempts} tentatives (ports ${initialPort}-${initialPort + maxAttempts - 1})`
  );
}

(async () => {
  await registerRoutes(httpServer, app);

  app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    console.error("Internal Server Error:", err);

    if (res.headersSent) {
      return next(err);
    }

    return res.status(status).json({ message });
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (process.env.NODE_ENV === "production") {
    serveStatic(app);
  } else {
    const { setupVite } = await import("./vite");
    await setupVite(httpServer, app);
  }

  // Démarrage du serveur avec gestion automatique des ports
  const initialPort = parseInt(process.env.PORT || "5000", 10);
  
  try {
    await startServer(initialPort);
  } catch (error) {
    console.error("❌ Erreur fatale lors du démarrage du serveur:", error);
    process.exit(1);
  }
})();