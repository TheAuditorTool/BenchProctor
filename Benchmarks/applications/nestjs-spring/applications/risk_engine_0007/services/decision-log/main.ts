import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";

import { RecordDecision } from "./decision_record";
import { AnnotateCase } from "./annotate_case";
import { VerifyBatch } from "./verify_batch";
import { ArchiveRecord } from "./archive_record";
import { PublishThreshold } from "./publish_threshold";
import { ExportManifest } from "./export_manifest";
import { ReconcileScreening } from "./reconcile_screening";
import { AuditReport } from "./audit_report";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [RecordDecision] })
class RecordDecisionModule {}

@Module({ controllers: [AnnotateCase] })
class AnnotateCaseModule {}

@Module({ controllers: [VerifyBatch] })
class VerifyBatchModule {}

@Module({ controllers: [ArchiveRecord] })
class ArchiveRecordModule {}

@Module({ controllers: [PublishThreshold] })
class PublishThresholdModule {}

@Module({ controllers: [ExportManifest] })
class ExportManifestModule {}

@Module({ controllers: [ReconcileScreening] })
class ReconcileScreeningModule {}

@Module({ controllers: [AuditReport] })
class AuditReportModule {}

@Module({
  imports: [
    RecordDecisionModule,
    AnnotateCaseModule,
    VerifyBatchModule,
    ArchiveRecordModule,
    PublishThresholdModule,
    ExportManifestModule,
    ReconcileScreeningModule,
    AuditReportModule,
    RouterModule.register([
      { path: "decision-log/recordDecision", module: RecordDecisionModule },
      { path: "decision-log/annotateCase", module: AnnotateCaseModule },
      { path: "decision-log/verifyBatch", module: VerifyBatchModule },
      { path: "decision-log/archiveRecord", module: ArchiveRecordModule },
      { path: "decision-log/publishThreshold", module: PublishThresholdModule },
      { path: "decision-log/exportManifest", module: ExportManifestModule },
      { path: "decision-log/reconcileScreening", module: ReconcileScreeningModule },
      { path: "decision-log/auditReport", module: AuditReportModule },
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
