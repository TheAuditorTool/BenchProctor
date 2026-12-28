import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";

import { RecordDecision } from "./decision_record";
import { PruneDigest } from "./prune_digest";
import { ExportCase } from "./export_case";
import { ValidateDecision } from "./validate_decision";
import { FetchSchedule } from "./fetch_schedule";
import { ReconcileSnapshot } from "./reconcile_snapshot";
import { AuditSummary } from "./audit_summary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [RecordDecision] })
class RecordDecisionModule {}

@Module({ controllers: [PruneDigest] })
class PruneDigestModule {}

@Module({ controllers: [ExportCase] })
class ExportCaseModule {}

@Module({ controllers: [ValidateDecision] })
class ValidateDecisionModule {}

@Module({ controllers: [FetchSchedule] })
class FetchScheduleModule {}

@Module({ controllers: [ReconcileSnapshot] })
class ReconcileSnapshotModule {}

@Module({ controllers: [AuditSummary] })
class AuditSummaryModule {}

@Module({
  imports: [
    RecordDecisionModule,
    PruneDigestModule,
    ExportCaseModule,
    ValidateDecisionModule,
    FetchScheduleModule,
    ReconcileSnapshotModule,
    AuditSummaryModule,
    RouterModule.register([
      { path: "decision-log/recordDecision", module: RecordDecisionModule },
      { path: "decision-log/pruneDigest", module: PruneDigestModule },
      { path: "decision-log/exportCase", module: ExportCaseModule },
      { path: "decision-log/validateDecision", module: ValidateDecisionModule },
      { path: "decision-log/fetchSchedule", module: FetchScheduleModule },
      { path: "decision-log/reconcileSnapshot", module: ReconcileSnapshotModule },
      { path: "decision-log/auditSummary", module: AuditSummaryModule },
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
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
