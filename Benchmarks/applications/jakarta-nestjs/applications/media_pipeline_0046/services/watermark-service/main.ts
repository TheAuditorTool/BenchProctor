import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { ApplyWatermark } from "./watermark_apply";
import { PruneRecord } from "./prune_record";
import { PublishReport } from "./publish_report";
import { ReconcileRecord } from "./reconcile_record";
import { MergeReport } from "./merge_report";
import { MergeSummary } from "./merge_summary";
import { NormalizeSnapshot } from "./normalize_snapshot";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ApplyWatermark] })
class ApplyWatermarkModule {}

@Module({ controllers: [PruneRecord] })
class PruneRecordModule {}

@Module({ controllers: [PublishReport] })
class PublishReportModule {}

@Module({ controllers: [ReconcileRecord] })
class ReconcileRecordModule {}

@Module({ controllers: [MergeReport] })
class MergeReportModule {}

@Module({ controllers: [MergeSummary] })
class MergeSummaryModule {}

@Module({ controllers: [NormalizeSnapshot] })
class NormalizeSnapshotModule {}

@Module({
  imports: [
    ApplyWatermarkModule,
    PruneRecordModule,
    PublishReportModule,
    ReconcileRecordModule,
    MergeReportModule,
    MergeSummaryModule,
    NormalizeSnapshotModule,
    RouterModule.register([
      { path: "watermark-service/applyWatermark", module: ApplyWatermarkModule },
      { path: "watermark-service/pruneRecord", module: PruneRecordModule },
      { path: "watermark-service/publishReport", module: PublishReportModule },
      { path: "watermark-service/reconcileRecord", module: ReconcileRecordModule },
      { path: "watermark-service/mergeReport", module: MergeReportModule },
      { path: "watermark-service/mergeSummary", module: MergeSummaryModule },
      { path: "watermark-service/normalizeSnapshot", module: NormalizeSnapshotModule },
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
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
