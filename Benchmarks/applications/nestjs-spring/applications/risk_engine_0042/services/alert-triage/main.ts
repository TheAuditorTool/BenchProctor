import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";

import { TriageAlert } from "./alert_triage";
import { BuildProfile } from "./build_profile";
import { PublishRoster } from "./publish_roster";
import { RenderThreshold } from "./render_threshold";
import { PruneSchedule } from "./prune_schedule";
import { PruneDecision } from "./prune_decision";
import { AuditSnapshot } from "./audit_snapshot";
import { FetchSchedule } from "./fetch_schedule";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [TriageAlert] })
class TriageAlertModule {}

@Module({ controllers: [BuildProfile] })
class BuildProfileModule {}

@Module({ controllers: [PublishRoster] })
class PublishRosterModule {}

@Module({ controllers: [RenderThreshold] })
class RenderThresholdModule {}

@Module({ controllers: [PruneSchedule] })
class PruneScheduleModule {}

@Module({ controllers: [PruneDecision] })
class PruneDecisionModule {}

@Module({ controllers: [AuditSnapshot] })
class AuditSnapshotModule {}

@Module({ controllers: [FetchSchedule] })
class FetchScheduleModule {}

@Module({
  imports: [
    TriageAlertModule,
    BuildProfileModule,
    PublishRosterModule,
    RenderThresholdModule,
    PruneScheduleModule,
    PruneDecisionModule,
    AuditSnapshotModule,
    FetchScheduleModule,
    RouterModule.register([
      { path: "alert-triage/triageAlert", module: TriageAlertModule },
      { path: "alert-triage/buildProfile", module: BuildProfileModule },
      { path: "alert-triage/publishRoster", module: PublishRosterModule },
      { path: "alert-triage/renderThreshold", module: RenderThresholdModule },
      { path: "alert-triage/pruneSchedule", module: PruneScheduleModule },
      { path: "alert-triage/pruneDecision", module: PruneDecisionModule },
      { path: "alert-triage/auditSnapshot", module: AuditSnapshotModule },
      { path: "alert-triage/fetchSchedule", module: FetchScheduleModule },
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
