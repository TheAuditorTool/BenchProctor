import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import multer from "multer";

import { VerifyMfa } from "./mfa_verify";
import { NormalizeCheckpoint } from "./normalize_checkpoint";
import { BuildRoster } from "./build_roster";
import { FormatProfile } from "./format_profile";
import { ResolveManifest } from "./resolve_manifest";
import { BuildIndex } from "./build_index";
import { ReconcileProfile } from "./reconcile_profile";
import { ExportThreshold } from "./export_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [VerifyMfa] })
class VerifyMfaModule {}

@Module({ controllers: [NormalizeCheckpoint] })
class NormalizeCheckpointModule {}

@Module({ controllers: [BuildRoster] })
class BuildRosterModule {}

@Module({ controllers: [FormatProfile] })
class FormatProfileModule {}

@Module({ controllers: [ResolveManifest] })
class ResolveManifestModule {}

@Module({ controllers: [BuildIndex] })
class BuildIndexModule {}

@Module({ controllers: [ReconcileProfile] })
class ReconcileProfileModule {}

@Module({ controllers: [ExportThreshold] })
class ExportThresholdModule {}

@Module({
  imports: [
    VerifyMfaModule,
    NormalizeCheckpointModule,
    BuildRosterModule,
    FormatProfileModule,
    ResolveManifestModule,
    BuildIndexModule,
    ReconcileProfileModule,
    ExportThresholdModule,
    RouterModule.register([
      { path: "mfa-service/verifyMfa", module: VerifyMfaModule },
      { path: "mfa-service/normalizeCheckpoint", module: NormalizeCheckpointModule },
      { path: "mfa-service/buildRoster", module: BuildRosterModule },
      { path: "mfa-service/formatProfile", module: FormatProfileModule },
      { path: "mfa-service/resolveManifest", module: ResolveManifestModule },
      { path: "mfa-service/buildIndex", module: BuildIndexModule },
      { path: "mfa-service/reconcileProfile", module: ReconcileProfileModule },
      { path: "mfa-service/exportThreshold", module: ExportThresholdModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(limiter);
  app.use(sameSite);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
