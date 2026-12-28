import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import multer from "multer";

import { EnqueueTranscode } from "./transcode_job";
import { ResolveCaption } from "./resolve_caption";
import { CompactRoster } from "./compact_roster";
import { ExportHeader } from "./export_header";
import { EnrichCaption } from "./enrich_caption";
import { RotateSnapshot } from "./rotate_snapshot";
import { ExportRendition } from "./export_rendition";
import { NormalizeAsset } from "./normalize_asset";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [EnqueueTranscode] })
class EnqueueTranscodeModule {}

@Module({ controllers: [ResolveCaption] })
class ResolveCaptionModule {}

@Module({ controllers: [CompactRoster] })
class CompactRosterModule {}

@Module({ controllers: [ExportHeader] })
class ExportHeaderModule {}

@Module({ controllers: [EnrichCaption] })
class EnrichCaptionModule {}

@Module({ controllers: [RotateSnapshot] })
class RotateSnapshotModule {}

@Module({ controllers: [ExportRendition] })
class ExportRenditionModule {}

@Module({ controllers: [NormalizeAsset] })
class NormalizeAssetModule {}

@Module({
  imports: [
    EnqueueTranscodeModule,
    ResolveCaptionModule,
    CompactRosterModule,
    ExportHeaderModule,
    EnrichCaptionModule,
    RotateSnapshotModule,
    ExportRenditionModule,
    NormalizeAssetModule,
    RouterModule.register([
      { path: "transcode-service/enqueueTranscode", module: EnqueueTranscodeModule },
      { path: "transcode-service/resolveCaption", module: ResolveCaptionModule },
      { path: "transcode-service/compactRoster", module: CompactRosterModule },
      { path: "transcode-service/exportHeader", module: ExportHeaderModule },
      { path: "transcode-service/enrichCaption", module: EnrichCaptionModule },
      { path: "transcode-service/rotateSnapshot", module: RotateSnapshotModule },
      { path: "transcode-service/exportRendition", module: ExportRenditionModule },
      { path: "transcode-service/normalizeAsset", module: NormalizeAssetModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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
