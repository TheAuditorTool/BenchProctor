import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { IndexMetadata } from "./metadata_index";
import { CollectStream } from "./collect_stream";
import { FormatStream } from "./format_stream";
import { FormatSchedule } from "./format_schedule";
import { SummarizeAsset } from "./summarize_asset";
import { SummarizeIndex } from "./summarize_index";
import { ReconcileRoster } from "./reconcile_roster";
import { ArchiveCaption } from "./archive_caption";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [IndexMetadata] })
class IndexMetadataModule {}

@Module({ controllers: [CollectStream] })
class CollectStreamModule {}

@Module({ controllers: [FormatStream] })
class FormatStreamModule {}

@Module({ controllers: [FormatSchedule] })
class FormatScheduleModule {}

@Module({ controllers: [SummarizeAsset] })
class SummarizeAssetModule {}

@Module({ controllers: [SummarizeIndex] })
class SummarizeIndexModule {}

@Module({ controllers: [ReconcileRoster] })
class ReconcileRosterModule {}

@Module({ controllers: [ArchiveCaption] })
class ArchiveCaptionModule {}

@Module({
  imports: [
    IndexMetadataModule,
    CollectStreamModule,
    FormatStreamModule,
    FormatScheduleModule,
    SummarizeAssetModule,
    SummarizeIndexModule,
    ReconcileRosterModule,
    ArchiveCaptionModule,
    RouterModule.register([
      { path: "metadata-index/indexMetadata", module: IndexMetadataModule },
      { path: "metadata-index/collectStream", module: CollectStreamModule },
      { path: "metadata-index/formatStream", module: FormatStreamModule },
      { path: "metadata-index/formatSchedule", module: FormatScheduleModule },
      { path: "metadata-index/summarizeAsset", module: SummarizeAssetModule },
      { path: "metadata-index/summarizeIndex", module: SummarizeIndexModule },
      { path: "metadata-index/reconcileRoster", module: ReconcileRosterModule },
      { path: "metadata-index/archiveCaption", module: ArchiveCaptionModule },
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
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
