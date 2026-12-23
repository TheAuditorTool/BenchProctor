import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";

import { SchedulePayout } from "./payout_schedule";
import { BuildDigest } from "./build_digest";
import { VerifyPayout } from "./verify_payout";
import { PruneRecord } from "./prune_record";
import { AuditSchedule } from "./audit_schedule";
import { AnnotateThreshold } from "./annotate_threshold";
import { ReconcileBatch } from "./reconcile_batch";
import { CompactRoster } from "./compact_roster";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [SchedulePayout] })
class SchedulePayoutModule {}

@Module({ controllers: [BuildDigest] })
class BuildDigestModule {}

@Module({ controllers: [VerifyPayout] })
class VerifyPayoutModule {}

@Module({ controllers: [PruneRecord] })
class PruneRecordModule {}

@Module({ controllers: [AuditSchedule] })
class AuditScheduleModule {}

@Module({ controllers: [AnnotateThreshold] })
class AnnotateThresholdModule {}

@Module({ controllers: [ReconcileBatch] })
class ReconcileBatchModule {}

@Module({ controllers: [CompactRoster] })
class CompactRosterModule {}

@Module({
  imports: [
    SchedulePayoutModule,
    BuildDigestModule,
    VerifyPayoutModule,
    PruneRecordModule,
    AuditScheduleModule,
    AnnotateThresholdModule,
    ReconcileBatchModule,
    CompactRosterModule,
    RouterModule.register([
      { path: "payout-service/schedulePayout", module: SchedulePayoutModule },
      { path: "payout-service/buildDigest", module: BuildDigestModule },
      { path: "payout-service/verifyPayout", module: VerifyPayoutModule },
      { path: "payout-service/pruneRecord", module: PruneRecordModule },
      { path: "payout-service/auditSchedule", module: AuditScheduleModule },
      { path: "payout-service/annotateThreshold", module: AnnotateThresholdModule },
      { path: "payout-service/reconcileBatch", module: ReconcileBatchModule },
      { path: "payout-service/compactRoster", module: CompactRosterModule },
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
