import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { ScoreRisk } from "./risk_score";
import { LoadRule } from "./load_rule";
import { ResolveSnapshot } from "./resolve_snapshot";
import { MergeDecision } from "./merge_decision";
import { MergeCase } from "./merge_case";
import { CompactDigest } from "./compact_digest";
import { CompactSchedule } from "./compact_schedule";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ScoreRisk] })
class ScoreRiskModule {}

@Module({ controllers: [LoadRule] })
class LoadRuleModule {}

@Module({ controllers: [ResolveSnapshot] })
class ResolveSnapshotModule {}

@Module({ controllers: [MergeDecision] })
class MergeDecisionModule {}

@Module({ controllers: [MergeCase] })
class MergeCaseModule {}

@Module({ controllers: [CompactDigest] })
class CompactDigestModule {}

@Module({ controllers: [CompactSchedule] })
class CompactScheduleModule {}

@Module({
  imports: [
    ScoreRiskModule,
    LoadRuleModule,
    ResolveSnapshotModule,
    MergeDecisionModule,
    MergeCaseModule,
    CompactDigestModule,
    CompactScheduleModule,
    RouterModule.register([
      { path: "risk-api/scoreRisk", module: ScoreRiskModule },
      { path: "risk-api/loadRule", module: LoadRuleModule },
      { path: "risk-api/resolveSnapshot", module: ResolveSnapshotModule },
      { path: "risk-api/mergeDecision", module: MergeDecisionModule },
      { path: "risk-api/mergeCase", module: MergeCaseModule },
      { path: "risk-api/compactDigest", module: CompactDigestModule },
      { path: "risk-api/compactSchedule", module: CompactScheduleModule },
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
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
