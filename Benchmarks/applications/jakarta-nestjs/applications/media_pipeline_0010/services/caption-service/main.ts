import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";

import { ExtractCaption } from "./caption_extract";
import { EnrichPolicy } from "./enrich_policy";
import { ResolveSnapshot } from "./resolve_snapshot";
import { RotateLedger } from "./rotate_ledger";
import { ExportThreshold } from "./export_threshold";
import { VerifyAsset } from "./verify_asset";
import { PruneConfig } from "./prune_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ExtractCaption] })
class ExtractCaptionModule {}

@Module({ controllers: [EnrichPolicy] })
class EnrichPolicyModule {}

@Module({ controllers: [ResolveSnapshot] })
class ResolveSnapshotModule {}

@Module({ controllers: [RotateLedger] })
class RotateLedgerModule {}

@Module({ controllers: [ExportThreshold] })
class ExportThresholdModule {}

@Module({ controllers: [VerifyAsset] })
class VerifyAssetModule {}

@Module({ controllers: [PruneConfig] })
class PruneConfigModule {}

@Module({
  imports: [
    ExtractCaptionModule,
    EnrichPolicyModule,
    ResolveSnapshotModule,
    RotateLedgerModule,
    ExportThresholdModule,
    VerifyAssetModule,
    PruneConfigModule,
    RouterModule.register([
      { path: "caption-service/extractCaption", module: ExtractCaptionModule },
      { path: "caption-service/enrichPolicy", module: EnrichPolicyModule },
      { path: "caption-service/resolveSnapshot", module: ResolveSnapshotModule },
      { path: "caption-service/rotateLedger", module: RotateLedgerModule },
      { path: "caption-service/exportThreshold", module: ExportThresholdModule },
      { path: "caption-service/verifyAsset", module: VerifyAssetModule },
      { path: "caption-service/pruneConfig", module: PruneConfigModule },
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
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
