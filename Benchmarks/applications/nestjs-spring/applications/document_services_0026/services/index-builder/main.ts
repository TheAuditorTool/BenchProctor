import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";

import { IndexDocument } from "./search_index";
import { RotateSummary } from "./rotate_summary";
import { EnrichCheckpoint } from "./enrich_checkpoint";
import { SummarizeConversion } from "./summarize_conversion";
import { PruneProfile } from "./prune_profile";
import { AnnotateManifest } from "./annotate_manifest";
import { CollectConfig } from "./collect_config";
import { ArchiveRoster } from "./archive_roster";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [IndexDocument] })
class IndexDocumentModule {}

@Module({ controllers: [RotateSummary] })
class RotateSummaryModule {}

@Module({ controllers: [EnrichCheckpoint] })
class EnrichCheckpointModule {}

@Module({ controllers: [SummarizeConversion] })
class SummarizeConversionModule {}

@Module({ controllers: [PruneProfile] })
class PruneProfileModule {}

@Module({ controllers: [AnnotateManifest] })
class AnnotateManifestModule {}

@Module({ controllers: [CollectConfig] })
class CollectConfigModule {}

@Module({ controllers: [ArchiveRoster] })
class ArchiveRosterModule {}

@Module({
  imports: [
    IndexDocumentModule,
    RotateSummaryModule,
    EnrichCheckpointModule,
    SummarizeConversionModule,
    PruneProfileModule,
    AnnotateManifestModule,
    CollectConfigModule,
    ArchiveRosterModule,
    RouterModule.register([
      { path: "index-builder/indexDocument", module: IndexDocumentModule },
      { path: "index-builder/rotateSummary", module: RotateSummaryModule },
      { path: "index-builder/enrichCheckpoint", module: EnrichCheckpointModule },
      { path: "index-builder/summarizeConversion", module: SummarizeConversionModule },
      { path: "index-builder/pruneProfile", module: PruneProfileModule },
      { path: "index-builder/annotateManifest", module: AnnotateManifestModule },
      { path: "index-builder/collectConfig", module: CollectConfigModule },
      { path: "index-builder/archiveRoster", module: ArchiveRosterModule },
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
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
